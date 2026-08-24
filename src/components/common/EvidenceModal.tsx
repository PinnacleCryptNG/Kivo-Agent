import React from 'react';
import { EvidenceReceipt } from '../../types';
import { ToolBadge } from './ToolBadge';
import {
  X,
  ShieldCheck,
  CheckCircle2,
  Copy,
  ExternalLink,
  Terminal,
  Clock,
  Fingerprint,
} from 'lucide-react';

interface EvidenceModalProps {
  evidence: EvidenceReceipt | null;
  onClose: () => void;
}

export const EvidenceModal: React.FC<EvidenceModalProps> = ({
  evidence,
  onClose,
}) => {
  const [copied, setCopied] = React.useState(false);

  if (!evidence) return null;

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(evidence, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      id="evidence-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        id="evidence-modal-container"
        className="bg-[#FFFFFF] border border-[#E8E0D5] rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 sm:px-7 py-5 border-b border-[#E8E0D5] bg-[#F5EDE3]/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#3A9B6E]/15 text-[#1D7E4E] flex items-center justify-center font-bold">
              <ShieldCheck size={22} className="text-[#3A9B6E]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-heading text-xl text-[#1A2332]">
                  Proof & Receipt
                </h3>
                <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-[#E8E0D5] text-[#1A2332]">
                  {evidence.id}
                </span>
              </div>
              <p className="text-xs text-[#1A2332]/70">
                Verified check that this action really completed
              </p>
            </div>
          </div>
          <button
            id="close-evidence-modal-btn"
            onClick={onClose}
            className="p-2 text-[#1A2332]/50 hover:text-[#1A2332] rounded-xl hover:bg-[#E8E0D5] transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-7 overflow-y-auto space-y-5 text-sm">
          {/* Summary Card */}
          <div className="p-4 sm:p-5 bg-[#FDF9F3] border border-[#E8E0D5] rounded-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-bold text-[#1D7E4E] uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#3A9B6E]" /> Status:{' '}
                  {evidence.verificationProof.status}
                </div>
                <p className="text-[#1A2332] font-semibold text-base leading-relaxed">
                  {evidence.summary}
                </p>
              </div>
              <ToolBadge tool={evidence.tool} size="md" />
            </div>
          </div>

          {/* Verification Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="p-4 bg-[#F5EDE3] rounded-2xl border border-[#E8E0D5]">
              <div className="text-xs text-[#1A2332]/60 font-semibold flex items-center gap-1.5 mb-1">
                <Clock size={13} /> Time Completed
              </div>
              <div className="font-bold text-[#1A2332]">
                {evidence.timestamp} ({evidence.verificationProof.checkedAt})
              </div>
            </div>

            <div className="p-4 bg-[#F5EDE3] rounded-2xl border border-[#E8E0D5]">
              <div className="text-xs text-[#1A2332]/60 font-semibold flex items-center gap-1.5 mb-1">
                <Fingerprint size={13} /> Item Checked
              </div>
              <div className="font-mono text-xs text-[#1A2332] truncate font-bold">
                {evidence.referenceId}
              </div>
            </div>
          </div>

          {/* Verification Methodology */}
          <div className="p-4 bg-[#F5EDE3] border border-[#E8E0D5] rounded-2xl">
            <h4 className="text-xs font-bold text-[#1A2332] uppercase tracking-wider mb-2">
              How KIVO checked it
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[#1A2332]/70 font-medium">Check Method:</span>
                <span className="font-bold text-[#1A2332]">
                  {evidence.verificationProof.method}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#1A2332]/70 font-medium">Result Details:</span>
                <span className="font-bold text-[#1D7E4E]">
                  {evidence.verificationProof.details}
                </span>
              </div>
            </div>
          </div>

          {/* Raw System Payload in warm styled block */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs font-bold text-[#1A2332] uppercase tracking-wider flex items-center gap-1.5">
                <Terminal size={14} /> Full Technical Receipt
              </h4>
              <button
                id="copy-evidence-json-btn"
                onClick={handleCopyJson}
                className="text-xs flex items-center gap-1 text-[#1A2332]/70 hover:text-[#1A2332] font-bold cursor-pointer"
              >
                <Copy size={13} />
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <pre className="p-4 bg-[#FDF9F3] text-[#1A2332] rounded-2xl font-mono text-xs overflow-x-auto border border-[#E8E0D5] leading-relaxed">
              {JSON.stringify(evidence.rawPayload, null, 2)}
            </pre>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 sm:px-7 py-4 border-t border-[#E8E0D5] bg-[#F5EDE3]/60 flex items-center justify-between">
          <span className="text-xs text-[#1A2332]/60 font-semibold flex items-center gap-1">
            <ShieldCheck size={14} className="text-[#3A9B6E]" /> Proof saved automatically
          </span>
          <button
            id="close-evidence-btn"
            onClick={onClose}
            className="px-5 py-2 text-xs font-bold bg-[#1A2332] hover:bg-[#2C384A] text-white rounded-xl transition-colors cursor-pointer"
          >
            Close Receipt
          </button>
        </div>
      </div>
    </div>
  );
};
