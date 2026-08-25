import React, { useState } from 'react';
import { ApprovalRequest } from '../../types';
import { ToolBadge } from '../common/ToolBadge';
import {
  ShieldAlert,
  CheckCircle2,
  XCircle,
  Edit3,
  ShieldCheck,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ApprovalsViewProps {
  approvals: ApprovalRequest[];
  onDecideApproval: (
    approvalId: string,
    decision: 'approved' | 'rejected' | 'edited',
    editedContent?: string
  ) => Promise<void>;
}

export const ApprovalsView: React.FC<ApprovalsViewProps> = ({
  approvals,
  onDecideApproval,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState<string>('');

  const pendingApprovals = approvals.filter((a) => a.status === 'pending');
  const resolvedApprovals = approvals.filter((a) => a.status !== 'pending');

  const startEdit = (appr: ApprovalRequest) => {
    setEditingId(appr.id);
    setEditContent(appr.actionPayload?.content || '');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditContent('');
  };

  const handleSaveAndApprove = async (id: string) => {
    await onDecideApproval(id, 'edited', editContent);
    setEditingId(null);
    confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
  };

  const handleQuickApprove = async (id: string) => {
    await onDecideApproval(id, 'approved');
    confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
  };

  return (
    <div id="approvals-view-container" className="space-y-6 animate-fade-in max-w-4xl mx-auto">
      {/* Header */}
      <div>
        {pendingApprovals.length > 0 && (
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#C45C26]/15 text-[#C45C26]">
              Human OK Required
            </span>
          </div>
        )}
        <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0F172A] tracking-tight mt-1">
          Things Waiting for Your OK
        </h1>
        <p className="text-sm sm:text-base text-[#0F172A]/75 mt-1.5 leading-relaxed">
          KIVO does safe work by itself. It stops and asks you before posting or changing important things.
        </p>
      </div>

      {/* Pending List */}
      <div className="space-y-4">
        {pendingApprovals.length > 0 ? (
          pendingApprovals.map((appr) => {
            const isEditing = editingId === appr.id;

            return (
              <div
                key={appr.id}
                id={`approval-card-${appr.id}`}
                className="bg-[#FFFFFF] border-2 border-[#C45C26]/30 rounded-3xl p-6 sm:p-7 shadow-xs space-y-5"
              >
                {/* Top status */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <div className="w-11 h-11 rounded-2xl bg-[#C45C26]/15 text-[#C45C26] flex items-center justify-center shrink-0">
                      <ShieldAlert size={24} />
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-[#C45C26] mb-0.5">
                        KIVO wants to
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-[#0F172A] leading-snug">
                        {appr.title}
                      </h3>
                      <div className="text-xs text-[#0F172A]/60 mt-1">
                        Goal: <span className="font-semibold text-[#0F172A]">{appr.outcomeTitle}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    <ToolBadge tool={appr.tool} size="md" />
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#C45C26]/15 text-[#C45C26] uppercase">
                      Risk: {appr.riskLevel}
                    </span>
                  </div>
                </div>

                {/* Message / Payload Preview */}
                <div className="space-y-2">
                  <div className="text-xs font-bold text-[#0F172A]/60 flex items-center justify-between">
                    <span>What KIVO will post or do:</span>
                    <span className="text-[11px] font-mono text-[#0F172A]/50">
                      Target: {appr.actionPayload?.target || 'External Gateway'}
                    </span>
                  </div>

                  {isEditing ? (
                    <div className="space-y-3">
                      <textarea
                        value={editContent}
                        onChange={(e) => setEditContent(e.target.value)}
                        rows={4}
                        className="w-full p-4 bg-[#F8F5F0] border-2 border-[#E8B923] rounded-2xl text-sm font-medium text-[#0F172A] focus:outline-none leading-relaxed"
                      />
                      <div className="flex items-center justify-end gap-2.5">
                        <button
                          onClick={cancelEdit}
                          className="px-4 py-2 text-xs font-bold text-[#0F172A]/70 hover:bg-[#F8F5F0] rounded-xl cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => handleSaveAndApprove(appr.id)}
                          className="px-5 py-2.5 text-xs font-bold bg-[#E8B923] hover:bg-[#D4A618] text-[#0F172A] rounded-xl shadow-xs active:scale-95 cursor-pointer"
                        >
                          Save Changes & Approve
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="p-5 bg-[#F8F5F0] border border-[#E7E0D5] rounded-2xl text-sm sm:text-base text-[#0F172A] whitespace-pre-wrap leading-relaxed">
                      {appr.actionPayload?.content}
                    </div>
                  )}
                </div>

                {/* Why KIVO wants this */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                  <div className="p-4 bg-[#F8F5F0] rounded-xl border border-[#E7E0D5]">
                    <span className="font-bold text-[#0F172A]/60 text-[11px] block mb-1">
                      Why KIVO asks:
                    </span>
                    <p className="text-[#0F172A] leading-relaxed font-medium">
                      {appr.why}
                    </p>
                  </div>

                  <div className="p-4 bg-[#F8F5F0] rounded-xl border border-[#E7E0D5]">
                    <span className="font-bold text-[#0F172A]/60 text-[11px] block mb-1">
                      Originating plan:
                    </span>
                    <p className="text-[#0F172A] leading-relaxed font-medium">
                      {appr.source}
                    </p>
                  </div>
                </div>

                {/* Bottom Decision Actions */}
                <div className="pt-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 border-t border-[#E7E0D5]">
                  <div className="text-xs text-[#0F172A]/60 font-medium">
                    Reviewing: <span className="font-bold text-[#0F172A]">1 public message</span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    {!isEditing && (
                      <button
                        id={`edit-approval-btn-${appr.id}`}
                        onClick={() => startEdit(appr)}
                        className="flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold bg-[#F8F5F0] hover:bg-[#E7E0D5] text-[#0F172A] rounded-xl border border-[#E7E0D5] transition-colors cursor-pointer"
                      >
                        <Edit3 size={14} />
                        <span>Edit</span>
                      </button>
                    )}

                    <button
                      id={`reject-approval-btn-${appr.id}`}
                      onClick={() => onDecideApproval(appr.id, 'rejected')}
                      className="flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold bg-[#C45C26]/10 hover:bg-[#C45C26]/20 text-[#C45C26] border border-[#C45C26]/30 rounded-xl transition-colors cursor-pointer"
                    >
                      <XCircle size={14} />
                      <span>No</span>
                    </button>

                    <button
                      id={`confirm-approval-btn-${appr.id}`}
                      onClick={() => handleQuickApprove(appr.id)}
                      className="flex items-center gap-2 px-6 py-2.5 text-xs sm:text-sm font-bold bg-[#E8B923] hover:bg-[#D4A618] text-[#0F172A] rounded-xl transition-all shadow-xs active:scale-95 cursor-pointer"
                    >
                      <CheckCircle2 size={16} />
                      <span>Yes – Post It</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="p-12 sm:p-14 bg-[#FFFFFF] rounded-3xl border border-[#E7E0D5] text-center space-y-4 shadow-xs">
            <div className="w-16 h-16 rounded-3xl bg-[#F8F5F0] border border-[#E7E0D5] text-[#0F172A] flex items-center justify-center mx-auto shadow-2xs">
              <ShieldCheck size={36} className="text-[#2A9D8F]" />
            </div>
            <div className="space-y-1 max-w-md mx-auto">
              <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-[#0F172A]">
                Nothing needs your OK right now.
              </h3>
              <p className="text-sm text-[#0F172A]/70 leading-relaxed font-normal">
                You’re all clear. KIVO is only executing safe, pre-approved work.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* History of Resolved Approvals */}
      {resolvedApprovals.length > 0 && (
        <div className="pt-6 border-t border-[#E7E0D5] space-y-3.5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F172A]/60">
            Past Decisions
          </h3>
          <div className="space-y-2.5">
            {resolvedApprovals.map((appr) => (
              <div
                key={appr.id}
                className="p-4 bg-[#FFFFFF] rounded-2xl border border-[#E7E0D5] flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-3">
                  {appr.status === 'approved' || appr.status === 'edited' ? (
                    <CheckCircle2 size={18} className="text-[#2A9D8F] shrink-0" />
                  ) : (
                    <XCircle size={18} className="text-[#C45C26] shrink-0" />
                  )}
                  <div>
                    <div className="font-bold text-[#0F172A] text-sm">
                      {appr.title}
                    </div>
                    <div className="text-[11px] text-[#0F172A]/60 mt-0.5">
                      Decision by {appr.resolvedBy || 'Maya Lin'} at {appr.resolvedAt}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <ToolBadge tool={appr.tool} size="sm" />
                  <span
                    className={`font-bold uppercase tracking-wider text-[10px] px-2.5 py-0.5 rounded-full ${
                      appr.status === 'approved' || appr.status === 'edited'
                        ? 'bg-[#2A9D8F]/15 text-[#2A9D8F]'
                        : 'bg-[#C45C26]/15 text-[#C45C26]'
                    }`}
                  >
                    {appr.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
