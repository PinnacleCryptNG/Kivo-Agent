import React from 'react';
import { AgentRunLog } from '../../types';
import { ToolBadge } from '../common/ToolBadge';
import {
  CheckCircle2,
  ShieldAlert,
  FileCheck,
} from 'lucide-react';

interface RecentActivityFeedProps {
  logs: AgentRunLog[];
  onOpenEvidence: (evidenceId: string) => void;
}

export const RecentActivityFeed: React.FC<RecentActivityFeedProps> = ({
  logs,
  onOpenEvidence,
}) => {
  return (
    <div id="recent-activity-container" className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl sm:text-2xl font-heading font-extrabold text-[#0F172A] tracking-tight">
            What KIVO Did
          </h2>
          <p className="text-sm text-[#0F172A]/70">
            Every action taken by KIVO records why it was done, when it completed, and verified proof that it succeeded.
          </p>
        </div>
      </div>

      {/* Feed list */}
      <div className="space-y-3">
        {logs.map((log) => {
          const isApproval = log.status === 'approval_needed';

          return (
            <div
              key={log.id}
              id={`activity-log-${log.id}`}
              className="bg-[#FFFFFF] border border-[#E7E0D5] rounded-2xl p-4 sm:p-5 shadow-xs hover:border-[#C9A227]/60 transition-all flex flex-col sm:flex-row sm:items-start justify-between gap-4"
            >
              <div className="flex items-start gap-3.5 flex-1">
                {/* Time & Status indicator */}
                <div className="flex flex-col items-center shrink-0 w-16 pt-0.5">
                  <span className="text-xs font-bold text-[#0F172A]/70">
                    {log.timestamp}
                  </span>
                  <div className="mt-1">
                    {isApproval ? (
                      <div className="w-6 h-6 rounded-full bg-[#C45C26]/15 text-[#C45C26] flex items-center justify-center">
                        <ShieldAlert size={14} />
                      </div>
                    ) : (
                      <div className="w-6 h-6 rounded-full bg-[#2A9D8F]/15 text-[#2A9D8F] flex items-center justify-center">
                        <CheckCircle2 size={14} />
                      </div>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center flex-wrap gap-2">
                    <h4 className="font-bold text-sm sm:text-base text-[#0F172A] leading-snug">
                      {log.stepTitle}
                    </h4>
                    <ToolBadge tool={log.tool} size="sm" />
                    {isApproval && (
                      <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#C45C26]/15 text-[#C45C26]">
                        Waiting for OK
                      </span>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-[#0F172A]/75 leading-relaxed font-normal">
                    {log.details}
                  </p>
                </div>
              </div>

              {/* Evidence / Proof Button */}
              {log.evidenceId && (
                <div className="shrink-0 self-start sm:self-center">
                  <button
                    id={`open-evidence-btn-${log.evidenceId}`}
                    onClick={() => onOpenEvidence(log.evidenceId!)}
                    className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold bg-[#F8F5F0] hover:bg-[#E7E0D5] text-[#0F172A] rounded-xl border border-[#E7E0D5] transition-colors cursor-pointer active:scale-95 shadow-2xs"
                  >
                    <FileCheck size={14} className="text-[#C9A227]" />
                    <span>Proof Receipt</span>
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
