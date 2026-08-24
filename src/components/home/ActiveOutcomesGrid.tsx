import React from 'react';
import { Outcome } from '../../types';
import {
  ArrowRight,
  Clock,
  ShieldAlert,
  Plus,
} from 'lucide-react';

interface ActiveOutcomesGridProps {
  outcomes: Outcome[];
  onSelectOutcome: (outcomeId: string) => void;
  onOpenNewOutcomeModal: () => void;
}

export const ActiveOutcomesGrid: React.FC<ActiveOutcomesGridProps> = ({
  outcomes,
  onSelectOutcome,
  onOpenNewOutcomeModal,
}) => {
  return (
    <div id="active-outcomes-section" className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-heading font-extrabold text-[#0F172A] tracking-tight">
            Active Goals
          </h2>
          <p className="text-sm text-[#0F172A]/70">
            Goals KIVO is currently planning, running, and coordinating across your tools.
          </p>
        </div>
        <button
          id="create-outcome-btn-grid"
          onClick={onOpenNewOutcomeModal}
          className="h-11 flex items-center gap-2 px-5 text-sm font-bold bg-[#C9A227] hover:bg-[#B8921F] text-[#0F172A] rounded-xl transition-all self-start sm:self-auto shadow-xs active:scale-95 cursor-pointer whitespace-nowrap"
        >
          <Plus size={18} />
          <span>New Goal</span>
        </button>
      </div>

      {/* Grid of Outcome Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {outcomes.map((outcome) => {
          const hasWaiting = outcome.steps?.some((s) => s.status === 'waiting_approval');

          return (
            <div
              key={outcome.id}
              id={`outcome-card-${outcome.id}`}
              onClick={() => onSelectOutcome(outcome.id)}
              className="bg-[#FFFFFF] hover:bg-[#F8F5F0]/60 border border-[#E7E0D5] hover:border-[#C9A227] rounded-3xl p-6 transition-all duration-200 cursor-pointer shadow-xs hover:shadow-md flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-3.5">
                {/* Status Badges */}
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                      outcome.priority === 'urgent' || outcome.priority === 'high'
                        ? 'bg-[#C45C26]/15 text-[#C45C26]'
                        : 'bg-[#F8F5F0] text-[#0F172A]/70 border border-[#E7E0D5]'
                    }`}
                  >
                    {outcome.priority === 'urgent'
                      ? 'Urgent'
                      : outcome.priority === 'high'
                      ? 'High'
                      : 'Normal'}
                  </span>

                  {hasWaiting && (
                    <span className="flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#C45C26]/15 text-[#C45C26]">
                      <ShieldAlert size={12} />
                      Needs Your OK
                    </span>
                  )}
                </div>

                {/* Title & Description */}
                <div>
                  <h3 className="font-heading font-bold text-base sm:text-lg text-[#0F172A] group-hover:text-[#C9A227] transition-colors leading-snug line-clamp-2">
                    {outcome.title}
                  </h3>
                  <p className="text-xs text-[#0F172A]/70 mt-1.5 line-clamp-2 leading-relaxed font-normal">
                    {outcome.description}
                  </p>
                </div>
              </div>

              {/* Progress & Metadata */}
              <div className="space-y-3.5 pt-4 border-t border-[#E7E0D5]">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#0F172A]/70">Progress</span>
                    <span className="text-[#0F172A] font-bold">{outcome.progress}%</span>
                  </div>
                  <div className="w-full bg-[#F8F5F0] rounded-full h-2 overflow-hidden border border-[#E7E0D5]/50">
                    <div
                      className="h-full rounded-full transition-all bg-[#0F172A]"
                      style={{ width: `${outcome.progress}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-[#0F172A]/60 pt-1">
                  <div className="flex items-center gap-1.5">
                    <Clock size={13} />
                    <span>Due {outcome.deadline || 'This Week'}</span>
                  </div>

                  <div className="flex items-center gap-1 font-bold text-[#0F172A] group-hover:translate-x-0.5 transition-transform">
                    <span>See Plan</span>
                    <ArrowRight size={13} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
