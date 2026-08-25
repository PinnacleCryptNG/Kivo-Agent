import React from 'react';
import { Connection } from '../../types';
import { ToolBadge } from '../common/ToolBadge';
import {
  Link2,
  Shield,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Lock,
  Unlock,
  KeyRound,
  ExternalLink,
} from 'lucide-react';

interface ConnectionsViewProps {
  connections: Connection[];
  onTogglePermission: (connectionId: string, permissionKey: string) => Promise<void>;
}

export const ConnectionsView: React.FC<ConnectionsViewProps> = ({
  connections,
  onTogglePermission,
}) => {
  return (
    <div id="connections-view-container" className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#0F172A] text-white">
            Connected Tools
          </span>
          <span className="text-xs text-[#0F172A]/60 font-semibold">
            Integrations & Safety Guardrails
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0F172A] tracking-tight mt-1">
          Connected Tools & Safe Permissions
        </h1>
        <p className="text-sm sm:text-base text-[#0F172A]/75 leading-relaxed font-normal">
          KIVO connects to your everyday tools to get work done, but strict safety rules prevent unauthorized posting, spending, or deletions.
        </p>
      </div>

      {/* Grid of Connected Platforms */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {connections.map((conn) => (
          <div
            key={conn.id}
            id={`connection-card-${conn.id}`}
            className="bg-[#FFFFFF] border border-[#E7E0D5] hover:border-[#E8B923]/70 rounded-3xl p-6 sm:p-7 shadow-xs space-y-5 flex flex-col justify-between transition-all"
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <ToolBadge tool={conn.provider} size="lg" />
                  <div>
                    <h3 className="font-heading font-bold text-[#0F172A] text-base sm:text-lg">
                      {conn.name}
                    </h3>
                    <div className="text-xs text-[#0F172A]/60 font-mono">
                      {conn.account}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-[#2A9D8F]/15 text-[#2A9D8F] border border-[#2A9D8F]/30">
                  <span className="w-2 h-2 rounded-full bg-[#2A9D8F]" />
                  {conn.status}
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-2 p-3 bg-[#F8F5F0] rounded-2xl border border-[#E7E0D5] text-center text-xs">
                <div>
                  <div className="font-heading font-extrabold text-lg text-[#0F172A]">
                    {conn.stats.itemsIndexed}
                  </div>
                  <div className="text-[11px] text-[#0F172A]/60 font-semibold">Items Scanned</div>
                </div>
                <div>
                  <div className="font-bold text-[#0F172A] text-xs truncate px-1 mt-1">
                    {conn.stats.activeChannelsOrRepos}
                  </div>
                  <div className="text-[11px] text-[#0F172A]/60 font-semibold">Channels/Repos</div>
                </div>
                <div>
                  <div className="font-heading font-extrabold text-lg text-[#0F172A]">
                    {conn.stats.pendingActions}
                  </div>
                  <div className="text-[11px] text-[#0F172A]/60 font-semibold">Pending Tasks</div>
                </div>
              </div>

              {/* Permission Controls */}
              <div className="space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#0F172A]/60 flex items-center justify-between">
                  <span>What KIVO can do:</span>
                  <span className="text-[11px] text-[#0F172A]/50">
                    Synced {conn.lastSyncedAt}
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#F8F5F0] border border-[#E7E0D5]">
                    <span className="font-semibold text-[#0F172A]">
                      Read Issues & Messages
                    </span>
                    <span className="font-bold text-[#2A9D8F] flex items-center gap-1">
                      <CheckCircle2 size={14} /> Allowed
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#F8F5F0] border border-[#E7E0D5]">
                    <span className="font-semibold text-[#0F172A]">
                      Draft Internal Updates
                    </span>
                    <span className="font-bold text-[#2A9D8F] flex items-center gap-1">
                      <CheckCircle2 size={14} /> Allowed
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#F8F5F0] border border-[#E7E0D5]">
                    <div>
                      <div className="font-semibold text-[#0F172A]">
                        Publish Publicly Without Your OK
                      </div>
                      <div className="text-[11px] text-[#0F172A]/60">
                        Always asks for your sign-off
                      </div>
                    </div>
                    <button
                      id={`toggle-publish-${conn.id}`}
                      onClick={() =>
                        onTogglePermission(conn.id, 'publishWithoutApproval')
                      }
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer active:scale-95 ${
                        conn.permissions.publishWithoutApproval
                          ? 'bg-[#E8B923]/20 text-[#0F172A] border border-[#E8B923]'
                          : 'bg-[#C45C26]/15 text-[#C45C26] border border-[#C45C26]/30'
                      }`}
                    >
                      {conn.permissions.publishWithoutApproval
                        ? 'Permitted'
                        : 'Blocked (Safe)'}
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#F8F5F0] border border-[#E7E0D5]">
                    <span className="font-semibold text-[#0F172A]">
                      Direct Wallet / Money Transactions
                    </span>
                    <span className="font-bold text-[#C45C26] flex items-center gap-1">
                      <Lock size={13} /> Strictly Blocked
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-3.5 border-t border-[#E7E0D5] flex items-center justify-between text-xs text-[#0F172A]/60">
              <span className="flex items-center gap-1.5 font-medium">
                <KeyRound size={14} className="text-[#2A9D8F]" /> Secure Token
              </span>
              <span className="font-bold text-[#0F172A]">
                Connected ✓
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
