import React from 'react';
import {
  Sun,
  ShieldAlert,
  CheckCircle2,
  Clock,
  ArrowRight,
  TrendingUp,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { DailyBrief } from '../../types';

interface DailyBriefCardProps {
  brief: DailyBrief;
  onOpenApproval: () => void;
  onSelectOutcome: (outcomeId: string) => void;
}

export const DailyBriefCard: React.FC<DailyBriefCardProps> = ({
  brief,
  onOpenApproval,
  onSelectOutcome,
}) => {
  return (
    <div
      id="daily-brief-card"
      className="bg-[#FFFFFF] border border-[#E8E0D5] rounded-3xl p-6 sm:p-7 shadow-sm space-y-5"
    >
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E8E0D5]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#E8B923]/20 text-[#1A2332] flex items-center justify-center font-bold shrink-0">
            <Sun size={22} className="text-[#E8B923]" />
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#1A2332]/60">
              Morning Update
            </div>
            <h3 className="text-xl font-heading text-[#1A2332]">
              What's Happening Today
            </h3>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-[#1A2332]/60 bg-[#F5EDE3] px-3 py-1.5 rounded-full self-start sm:self-auto border border-[#E8E0D5]">
          <Clock size={13} />
          <span>Updated just now</span>
        </div>
      </div>

      {/* Main Executive Summary in friendly words */}
      <div className="p-4 rounded-2xl bg-[#FDF9F3] border border-[#E8E0D5] text-[#1A2332] text-sm sm:text-base leading-relaxed">
        <p className="font-medium">
          {brief.executiveSummary ||
            'KIVO looked at your tools and found that 82% of the Staking Launch is ready. One public announcement is paused waiting for your OK.'}
        </p>
      </div>

      {/* 3 Status Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {/* Ready Column */}
        <div className="p-4 rounded-2xl bg-[#F5EDE3] border border-[#E8E0D5] space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#1D7E4E]">
              <CheckCircle2 size={16} className="text-[#3A9B6E]" />
              <span>Ready ({brief.readinessScore.readyCount})</span>
            </div>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-[#3A9B6E]/15 text-[#1D7E4E]">
              Good
            </span>
          </div>
          <ul className="space-y-1.5 text-xs text-[#1A2332]/80">
            {brief.readinessScore.readyItems?.map((item, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <span className="text-[#3A9B6E] font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Needs Work Column */}
        <div className="p-4 rounded-2xl bg-[#F5EDE3] border border-[#E8E0D5] space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#B48308]">
              <AlertCircle size={16} className="text-[#E8B923]" />
              <span>In Progress ({brief.readinessScore.needsWorkCount})</span>
            </div>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-[#E8B923]/20 text-[#916705]">
              Active
            </span>
          </div>
          <ul className="space-y-1.5 text-xs text-[#1A2332]/80">
            {brief.readinessScore.needsWorkItems?.map((item, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <span className="text-[#E8B923] font-bold">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Needs OK / Waiting Column */}
        <div className="p-4 rounded-2xl bg-[#F5EDE3] border border-[#E8E0D5] space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#B33A3A]">
              <ShieldAlert size={16} className="text-[#B33A3A]" />
              <span>Waiting on You ({brief.readinessScore.waitingCount})</span>
            </div>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-[#B33A3A]/15 text-[#B33A3A]">
              Action
            </span>
          </div>
          <ul className="space-y-1.5 text-xs text-[#1A2332]/80">
            {brief.readinessScore.waitingItems?.map((item, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <span className="text-[#B33A3A] font-bold">!</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Action Banner for approvals */}
      {brief.pendingApprovalCount > 0 && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-[#B33A3A]/10 border border-[#B33A3A]/25">
          <div className="flex items-center gap-3">
            <ShieldAlert size={20} className="text-[#B33A3A] shrink-0" />
            <div className="text-sm font-semibold text-[#1A2332]">
              {brief.pendingApprovalCount} important item is paused waiting for your sign-off.
            </div>
          </div>
          <button
            onClick={onOpenApproval}
            className="flex items-center justify-center gap-2 px-4 py-2 text-xs font-bold bg-[#B33A3A] hover:bg-[#962E2E] text-white rounded-xl transition-all shrink-0 cursor-pointer"
          >
            <span>Review & OK</span>
            <ArrowRight size={14} />
          </button>
        </div>
      )}
    </div>
  );
};
