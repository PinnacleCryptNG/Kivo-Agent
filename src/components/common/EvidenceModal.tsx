import React from 'react';
import { EvidenceReceipt } from '../../types';
import { ToolBadge } from './ToolBadge';
import {
  X,
  ShieldCheck,
  CheckCircle2,
  Copy,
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
        className="bg-[#FFFFFF] border border-[#E7E0D5] rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-[#E7E0D5] bg-[#F8F5F0]">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-[#2A9D8F]/15 text-[#2A9D8F] flex items-center justify-center font-bold">
              <ShieldCheck size={22} className="text-[#2A9D8F]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-heading font-extrabold text-xl text-[#0F172A]">
                  Proof & Receipt
                </h3>
                <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-[#E7E0D5] text-[#0F172A]">
                  {evidence.id}
                </span>
              </div>
              <p className="text-xs text-[#0F172A]/70">
                Verified check that this action really completed
              </p>
            </div>
          </div>
          <button
            id="close-evidence-modal-btn"
            onClick={onClose}
            className="p-2 text-[#0F172A]/50 hover:text-[#0F172A] rounded-xl hover:bg-[#E7E0D5] transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-5 text-sm">
          {/* Summary Card */}
          <div className="p-5 bg-[#F8F5F0] border border-[#E7E0D5] rounded-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-bold text-[#2A9D8F] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                  <CheckCircle2 size={15} className="text-[#2A9D8F]" /> Status:{' '}
                  {evidence.verificationProof.status}
                </div>
                <p className="text-[#0F172A] font-bold text-base leading-relaxed">
                  {evidence.summary}
                </p>
              </div>
              <ToolBadge tool={evidence.tool} size="md" />
            </div>
          </div>

          {/* Verification Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="p-4 bg-[#F8F5F0] rounded-2xl border border-[#E7E0D5]">
              <div className="text-xs text-[#0F172A]/60 font-semibold flex items-center gap-1.5 mb-1">
                <Clock size={13} /> Time Completed
              </div>
              <div className="font-bold text-[#0F172A]">
                {evidence.timestamp} ({evidence.verificationProof.checkedAt})
              </div>
            </div>

            <div className="p-4 bg-[#F8F5F0] rounded-2xl border border-[#E7E0D5]">
              <div className="text-xs text-[#0F172A]/60 font-semibold flex items-center gap-1.5 mb-1">
                <Fingerprint size={13} /> Item Checked
              </div>
              <div className="font-mono text-xs text-[#0F172A] truncate font-bold">
                {evidence.referenceId}
              </div>
            </div>
          </div>

          {/* Verification Methodology */}
          <div className="p-4.5 bg-[#F8F5F0] border border-[#E7E0D5] rounded-2xl">
            <h4 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider mb-2">
              How KIVO checked it
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[#0F172A]/70 font-medium">Check Method:</span>
                <span className="font-bold text-[#0F172A]">
                  {evidence.verificationProof.method}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#0F172A]/70 font-medium">Result Details:</span>
                <span className="font-bold text-[#2A9D8F]">
                  {evidence.verificationProof.details}
                </span>
              </div>
            </div>
          </div>

          {/* Raw System Payload */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider flex items-center gap-1.5">
                <Terminal size={14} /> Full Technical Receipt
              </h4>
              <button
                id="copy-evidence-json-btn"
                onClick={handleCopyJson}
                className="text-xs flex items-center gap-1 text-[#0F172A]/70 hover:text-[#0F172A] font-bold cursor-pointer"
              >
                <Copy size={13} />
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <pre className="p-4 bg-[#F8F5F0] text-[#0F172A] rounded-2xl font-mono text-xs overflow-x-auto border border-[#E7E0D5] leading-relaxed">
              {JSON.stringify(evidence.rawPayload, null, 2)}
            </pre>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 sm:px-8 py-4 border-t border-[#E7E0D5] bg-[#F8F5F0] flex items-center justify-between">
          <span className="text-xs text-[#0F172A]/60 font-semibold flex items-center gap-1.5">
            <ShieldCheck size={15} className="text-[#2A9D8F]" /> Proof logged immutably
          </span>
          <button
            id="close-evidence-btn"
            onClick={onClose}
            className="px-5 py-2.5 text-xs font-bold bg-[#0F172A] hover:bg-[#1E293B] text-white rounded-xl transition-colors cursor-pointer active:scale-95 shadow-xs"
          >
            Close Receipt
          </button>
        </div>
      </div>
    </div>
  );
};
