import React from 'react';
import {
  Sun,
  ShieldAlert,
  CheckCircle2,
  Clock,
  ArrowRight,
  AlertCircle,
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
}) => {
  return (
    <div
      id="daily-brief-card"
      className="bg-[#FFFFFF] border border-[#E7E0D5] rounded-3xl p-6 sm:p-8 shadow-xs space-y-6"
    >
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[#E7E0D5]">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-[#E8B923]/15 text-[#0F172A] flex items-center justify-center font-bold shrink-0">
            <Sun size={22} className="text-[#E8B923]" />
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#0F172A]/50">
              Daily Brief
            </div>
            <h3 className="text-xl font-heading font-extrabold text-[#0F172A]">
              What's Happening Today
            </h3>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-[#0F172A]/60 bg-[#F8F5F0] px-3.5 py-1.5 rounded-full self-start sm:self-auto border border-[#E7E0D5]">
          <Clock size={13} />
          <span>Updated just now</span>
        </div>
      </div>

      {/* Main Executive Summary */}
      <div className="p-4.5 rounded-2xl bg-[#F8F5F0] border border-[#E7E0D5] text-[#0F172A] text-sm sm:text-base leading-relaxed">
        <p className="font-medium">
          {brief.executiveSummary ||
            'KIVO synced with connected workspace tools. Key launch preparation tasks are complete, and one public announcement is held pending your review.'}
        </p>
      </div>

      {/* 3 Status Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Ready Column */}
        <div className="p-4.5 rounded-2xl bg-[#F8F5F0] border border-[#E7E0D5] space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#2A9D8F]">
              <CheckCircle2 size={16} className="text-[#2A9D8F]" />
              <span>Ready ({brief.readinessScore?.readyCount ?? 0})</span>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#2A9D8F]/15 text-[#2A9D8F]">
              Done
            </span>
          </div>
          <ul className="space-y-1.5 text-xs text-[#0F172A]/80">
            {brief.readinessScore?.readyItems?.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-[#2A9D8F] font-bold shrink-0">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Needs Work Column */}
        <div className="p-4.5 rounded-2xl bg-[#F8F5F0] border border-[#E7E0D5] space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#0F172A]">
              <AlertCircle size={16} className="text-[#E8B923]" />
              <span>In Progress ({brief.readinessScore?.needsWorkCount ?? 0})</span>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#E8B923]/20 text-[#0F172A]">
              Active
            </span>
          </div>
          <ul className="space-y-1.5 text-xs text-[#0F172A]/80">
            {brief.readinessScore?.needsWorkItems?.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-[#E8B923] font-bold shrink-0">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Needs OK / Waiting Column */}
        <div className="p-4.5 rounded-2xl bg-[#F8F5F0] border border-[#E7E0D5] space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#C45C26]">
              <ShieldAlert size={16} className="text-[#C45C26]" />
              <span>Waiting on You ({brief.readinessScore?.waitingCount ?? 0})</span>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#C45C26]/15 text-[#C45C26]">
              Action
            </span>
          </div>
          <ul className="space-y-1.5 text-xs text-[#0F172A]/80">
            {brief.readinessScore?.waitingItems?.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-[#C45C26] font-bold shrink-0">!</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Action Banner for approvals */}
      {brief.pendingApprovalCount > 0 && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4.5 rounded-2xl bg-[#C45C26]/10 border border-[#C45C26]/20">
          <div className="flex items-center gap-3">
            <ShieldAlert size={20} className="text-[#C45C26] shrink-0" />
            <div className="text-sm font-semibold text-[#0F172A]">
              {brief.pendingApprovalCount} important item is paused waiting for your sign-off.
            </div>
          </div>
          <button
            onClick={onOpenApproval}
            className="flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold bg-[#C45C26] hover:bg-[#B34F1D] text-white rounded-xl transition-all shadow-xs active:scale-95 shrink-0 cursor-pointer"
          >
            <span>Review & OK</span>
            <ArrowRight size={14} />
          </button>
        </div>
      )}
    </div>
  );
};
