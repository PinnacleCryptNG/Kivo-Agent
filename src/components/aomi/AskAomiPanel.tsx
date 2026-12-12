import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AomiFrame } from '@aomi-labs/widget/frame';
import {
  AomiWalletKitProvider,
  SvmWalletBindingGate,
  createWidgetX402Client,
  useAomiWalletKit,
} from '@aomi-labs/widget/host-composition';
import { useAomiRuntime } from '@aomi-labs/react';
import type { AomiClientOptions } from '@aomi-labs/client';
import '@aomi-labs/widget/styles.css';
import { base } from 'viem/chains';
import {
  ArrowLeftRight,
  Fuel,
  MessageSquare,
  Send,
  Wallet,
  X,
} from 'lucide-react';

const DEFAULT_BASE_URL = 'https://aomi.chat';
const DEFAULT_AGENT = 'aomi/main';
const AGENT_ID = /^[a-z0-9][a-z0-9._-]*\/[a-z0-9][a-z0-9._-]*$/;

const STARTERS = [
  {
    id: 'gas',
    label: 'Base gas & status',
    icon: Fuel,
    prompt:
      'Check Base (chain id 8453) right now: network status and the current gas price. Keep it short. Do not send a transaction.',
  },
  {
    id: 'balance',
    label: 'Wallet balance',
    icon: Wallet,
    prompt:
      'Check the ETH and USDC balance of vitalik.eth on Base. Read only — do not build, sign, or broadcast a transaction.',
  },
  {
    id: 'simulate',
    label: 'Simulate USDC send',
    icon: Send,
    prompt:
      'Simulate sending 1 USDC on Base from 0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045 to 0x000000000000000000000000000000000000dEaD. Show the simulation only. Do not broadcast it and do not ask me to sign.',
  },
  {
    id: 'swap',
    label: 'Prepare a swap',
    icon: ArrowLeftRight,
    prompt:
      'Prepare a swap of 0.01 ETH for USDC on Base at the best rate, and simulate it. Stop before signing or broadcasting.',
  },
  {
    id: 'quote',
    label: 'Quote USDC to ETH',
    icon: MessageSquare,
    prompt:
      'Quote the best price to swap 10 USDC for ETH on Base. Do not submit an order or request a signature.',
  },
] as const;

type StarterId = (typeof STARTERS)[number]['id'];

type SendApi = {
  send: (text: string) => Promise<void>;
  running: boolean;
};

function readEnv(name: keyof ImportMetaEnv): string | undefined {
  const value = import.meta.env[name]?.trim();
  return value ? value : undefined;
}

function resolveAomiTarget():
  | { baseUrl: string; agent: string; apiKey?: string }
  | { error: string } {
  const baseUrl = (readEnv('VITE_AOMI_BASE_URL') ?? DEFAULT_BASE_URL).replace(/\/+$/, '');
  const agent = readEnv('VITE_AOMI_AGENT') ?? DEFAULT_AGENT;
  const apiKey = readEnv('VITE_AOMI_API_KEY');
  if (!/^https?:\/\/[^/]/.test(baseUrl) || !URL.canParse(baseUrl)) {
    return { error: 'VITE_AOMI_BASE_URL must be an absolute http(s) URL.' };
  }
  if (!AGENT_ID.test(agent)) {
    return { error: 'VITE_AOMI_AGENT must look like publisher/name.' };
  }
  return { baseUrl, agent, apiKey };
}

function PromptBridge({ onBind }: { onBind: (api: SendApi) => void }) {
  const { sendMessage, isRunning } = useAomiRuntime();
  const onBindRef = useRef(onBind);
  onBindRef.current = onBind;

  useEffect(() => {
    onBindRef.current({ send: sendMessage, running: isRunning });
  }, [sendMessage, isRunning]);

  return null;
}

function KivoAomiChat({
  baseUrl,
  agent,
  clientOptions,
  onBind,
}: {
  baseUrl: string;
  agent: string;
  clientOptions?: Omit<AomiClientOptions, 'baseUrl' | 'getAccountBearer'>;
  onBind: (api: SendApi) => void;
}) {
  const walletKit = useAomiWalletKit();
  const agentTarget = useMemo(() => ({ agent }), [agent]);
  const paymentClient = useMemo(
    () => createWidgetX402Client(walletKit),
    [walletKit]
  );
  const runtimeClientOptions = useMemo(
    () => ({
      ...clientOptions,
      ...(paymentClient ? { x402: paymentClient } : {}),
      ...(walletKit.getAccountBearer
        ? { getAccountBearer: walletKit.getAccountBearer }
        : {}),
    }),
    [clientOptions, paymentClient, walletKit.getAccountBearer]
  );

  return (
    <AomiFrame.Root
      backendUrl={baseUrl}
      agent={agent}
      agentTarget={agentTarget}
      accountSessionAvailable={Boolean(walletKit.accountUser)}
      clientOptions={runtimeClientOptions}
      apiKeyPersistence="memory"
      persistThread={false}
      showSidebar={false}
      walletPosition="footer"
      walletFamilies={['evm', 'solana']}
      width="100%"
      height="100%"
      className="light kivo-aomi-frame"
    >
      <SvmWalletBindingGate />
      <AomiFrame.Composer
        withControl
        welcomeTitle="What should happen on Base?"
        controlBarProps={{
          hideApiKey: true,
          hideSecrets: true,
          hideWallet: true,
          hideNetwork: true,
        }}
      />
      <PromptBridge onBind={onBind} />
    </AomiFrame.Root>
  );
}

interface AskAomiPanelProps {
  open: boolean;
  onClose: () => void;
}

export const AskAomiPanel: React.FC<AskAomiPanelProps> = ({ open, onClose }) => {
  const target = useMemo(() => resolveAomiTarget(), []);
  const clientOptions = useMemo(
    () => ('apiKey' in target && target.apiKey ? { apiKey: target.apiKey } : undefined),
    [target]
  );
  const sendRef = useRef<(text: string) => Promise<void>>(async () => {
    throw new Error('Aomi is still opening.');
  });
  const [ready, setReady] = useState(false);
  const [running, setRunning] = useState(false);
  const [pendingId, setPendingId] = useState<StarterId | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onBind = useCallback((api: SendApi) => {
    sendRef.current = api.send;
    setRunning(api.running);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia('(min-width: 1024px)');
    const apply = () => {
      document.body.style.overflow = desktop.matches ? '' : 'hidden';
    };
    apply();
    desktop.addEventListener('change', apply);
    return () => {
      desktop.removeEventListener('change', apply);
      document.body.style.overflow = '';
    };
  }, [open]);

  const handleStarter = async (id: StarterId, prompt: string) => {
    if (!ready || running || pendingId) return;
    setPendingId(id);
    setError(null);
    try {
      await sendRef.current(prompt);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Aomi could not send that prompt.';
      setError(message);
    } finally {
      setPendingId(null);
    }
  };

  const status = error ? 'error' : pendingId || running ? 'running' : ready ? 'ready' : 'opening';

  return (
    <aside
      id="ask-aomi-panel"
      data-testid="ask-aomi-panel"
      data-aomi-status={status}
      aria-labelledby="ask-aomi-title"
      aria-hidden={!open}
      inert={!open ? true : undefined}
      className={`bg-white border-[#E7E0D5] min-h-0 min-w-0 overflow-hidden ${
        open
          ? 'fixed inset-0 z-[60] flex flex-col lg:sticky lg:inset-auto lg:top-20 lg:z-auto lg:flex lg:h-[calc(100dvh-5rem)] lg:w-[440px] lg:shrink-0 lg:border-l'
          : 'hidden'
      }`}
    >
      <div className="px-4 sm:px-5 pt-4 sm:pt-5 pb-3 border-b border-[#E7E0D5]">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0F172A]/50">
              On-chain execution
            </p>
            <h2 id="ask-aomi-title" className="font-heading font-extrabold text-xl tracking-tight text-[#0F172A]">
              Ask Aomi
            </h2>
          </div>
          <button
            id="ask-aomi-close"
            type="button"
            onClick={onClose}
            className="h-10 w-10 shrink-0 rounded-xl border border-[#E7E0D5] text-[#0F172A]/70 hover:text-[#0F172A] hover:border-[#E8B923] hover:bg-[#F8F5F0] transition-colors flex items-center justify-center cursor-pointer"
            aria-label="Close Ask Aomi"
          >
            <X size={16} />
          </button>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-[#0F172A]/70">
          Public guest chat on Base. No API key and no wallet to start. A wallet is requested only when a transaction needs your signature.
        </p>
        <div className="mt-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#0F172A]/55">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E7E0D5] bg-[#F8F5F0] px-2.5 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2A9D8F]" />
            Base · 8453
          </span>
          <span className="rounded-full border border-[#E7E0D5] bg-[#F8F5F0] px-2.5 py-1">
            Guest
          </span>
        </div>
      </div>

      <div className="px-4 sm:px-5 py-3 flex flex-wrap gap-2">
        {STARTERS.map((starter) => {
          const Icon = starter.icon;
          const active = pendingId === starter.id;
          const disabled = !ready || running || Boolean(pendingId);
          return (
            <button
              key={starter.id}
              id={`aomi-starter-${starter.id}`}
              type="button"
              title={starter.prompt}
              disabled={disabled}
              onClick={() => handleStarter(starter.id, starter.prompt)}
              className={`h-9 max-w-full px-3 inline-flex items-center gap-1.5 rounded-full border text-xs font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed ${
                active
                  ? 'bg-[#0F172A] text-white border-[#0F172A]'
                  : 'bg-white text-[#0F172A] border-[#E7E0D5] hover:border-[#E8B923] hover:bg-[#F8F5F0] disabled:hover:border-[#E7E0D5] disabled:hover:bg-white disabled:opacity-50'
              }`}
            >
              <Icon size={13} className={active ? 'text-[#E8B923]' : 'text-[#0F172A]/55'} />
              <span className="truncate">{starter.label}</span>
            </button>
          );
        })}
      </div>

      {error && (
        <p className="px-4 sm:px-5 pb-2 text-xs leading-relaxed text-[#C45C26]" role="alert">
          {error}
        </p>
      )}
      {!error && (pendingId || running) && (
        <p className="px-4 sm:px-5 pb-2 text-xs font-semibold text-[#0F172A]/60" role="status">
          Aomi is replying…
        </p>
      )}

      <div className="relative min-h-0 flex-1 border-t border-[#E7E0D5]">
        {'error' in target ? (
          <p className="p-5 text-sm text-[#C45C26]">{target.error}</p>
        ) : (
          <div className="kivo-aomi-host absolute inset-0">
            <AomiWalletKitProvider
              agent={target.agent}
              auth={false}
              wallets={{
                evm: {
                  chains: [base],
                  appName: 'KIVO',
                },
              }}
              execution={{ aa: 'off', sponsorship: { mode: 'disabled' } }}
              account={{
                mode: 'aomi-backend',
                baseUrl: target.baseUrl,
                widgetAuth: { mode: 'wallet' },
              }}
            >
              <KivoAomiChat
                baseUrl={target.baseUrl}
                agent={target.agent}
                clientOptions={clientOptions}
                onBind={onBind}
              />
            </AomiWalletKitProvider>
          </div>
        )}
      </div>
    </aside>
  );
};
