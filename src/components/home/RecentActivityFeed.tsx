import React from 'react';
import { AgentRunLog } from '../../types';
import { ToolBadge } from '../common/ToolBadge';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  ShieldAlert,
  Layers,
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
          <h2 className="text-xl sm:text-2xl font-heading text-[#1A2332] tracking-tight">
            What KIVO Did
          </h2>
          <p className="text-sm text-[#1A2332]/70">
            Every action KIVO takes is written down with the time and what happened.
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
              className="bg-[#FFFFFF] border border-[#E8E0D5] rounded-2xl p-4 sm:p-5 shadow-sm hover:border-[#2BB673]/60 transition-all flex flex-col sm:flex-row sm:items-start justify-between gap-4"
            >
              <div className="flex items-start gap-3.5 flex-1">
                {/* Time & Status indicator */}
                <div className="flex flex-col items-center shrink-0 w-16 pt-0.5">
                  <span className="font-heading text-sm text-[#1A2332]">
                    {log.timestamp}
                  </span>
                  <div className="mt-1">
                    {isApproval ? (
                      <div className="w-6 h-6 rounded-full bg-[#B33A3A]/15 text-[#B33A3A] flex items-center justify-center">
                        <ShieldAlert size={14} />
                      </div>
                    ) : (
                      <div className="w-6 h-6 rounded-full bg-[#3A9B6E]/15 text-[#3A9B6E] flex items-center justify-center">
                        <CheckCircle2 size={14} />
                      </div>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center flex-wrap gap-2">
                    <h4 className="font-bold text-sm sm:text-base text-[#1A2332] leading-snug">
                      {log.stepTitle}
                    </h4>
                    <ToolBadge tool={log.tool} size="sm" />
                    {isApproval && (
                      <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#B33A3A]/15 text-[#B33A3A]">
                        Paused for OK
                      </span>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-[#1A2332]/75 leading-relaxed">
                    {log.details}
                  </p>
                </div>
              </div>

              {/* Evidence / Proof Button if available */}
              {log.evidenceId && (
                <div className="shrink-0 self-start sm:self-center">
                  <button
                    id={`open-evidence-btn-${log.evidenceId}`}
                    onClick={() => onOpenEvidence(log.evidenceId!)}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-[#F5EDE3] hover:bg-[#E8E0D5] text-[#1A2332] rounded-xl border border-[#E8E0D5] transition-colors cursor-pointer"
                  >
                    <FileCheck size={13} className="text-[#2BB673]" />
                    <span>Proof & Details</span>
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
