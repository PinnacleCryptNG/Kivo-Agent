import React from 'react';
import { Outcome } from '../../types';
import {
  Compass,
  ArrowRight,
  CheckCircle2,
  Clock,
  ShieldAlert,
  Users,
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
    <div id="active-outcomes-section" className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-heading text-[#1A2332] tracking-tight">
            Active Goals
          </h2>
          <p className="text-sm text-[#1A2332]/70">
            Goals KIVO is currently planning, running, and coordinating across your tools.
          </p>
        </div>
        <button
          id="create-outcome-btn-grid"
          onClick={onOpenNewOutcomeModal}
          className="flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold bg-[#2BB673] hover:bg-[#249E63] text-[#1A2332] rounded-xl transition-all self-start sm:self-auto shadow-sm active:scale-95 cursor-pointer"
        >
          <Plus size={16} />
          <span>New Goal</span>
        </button>
      </div>

      {/* Grid of Outcome Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {outcomes.map((outcome) => {
          const completedSteps = outcome.steps?.filter((s) => s.status === 'completed').length || 0;
          const totalSteps = outcome.steps?.length || 0;
          const hasWaiting = outcome.steps?.some((s) => s.status === 'waiting_approval');

          return (
            <div
              key={outcome.id}
              id={`outcome-card-${outcome.id}`}
              onClick={() => onSelectOutcome(outcome.id)}
              className="bg-[#FFFFFF] hover:bg-[#F5EDE3]/50 border border-[#E8E0D5] hover:border-[#2BB673] rounded-3xl p-5 sm:p-6 transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-3">
                {/* Status Badges */}
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                      outcome.priority === 'urgent' || outcome.priority === 'high'
                        ? 'bg-[#B33A3A]/15 text-[#B33A3A]'
                        : 'bg-[#F5EDE3] text-[#1A2332]/70'
                    }`}
                  >
                    {outcome.priority === 'urgent'
                      ? 'Launch Critical'
                      : outcome.priority === 'high'
                      ? 'High Priority'
                      : 'Normal'}
                  </span>

                  {hasWaiting && (
                    <span className="flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#B33A3A]/15 text-[#B33A3A]">
                      <ShieldAlert size={12} />
                      Needs OK
                    </span>
                  )}
                </div>

                {/* Title & Description */}
                <div>
                  <h3 className="font-bold text-base sm:text-lg text-[#1A2332] group-hover:text-[#1D7E4E] transition-colors leading-snug line-clamp-2">
                    {outcome.title}
                  </h3>
                  <p className="text-xs text-[#1A2332]/70 mt-1 line-clamp-2 leading-relaxed">
                    {outcome.description}
                  </p>
                </div>
              </div>

              {/* Progress & Metadata */}
              <div className="space-y-3 pt-3 border-t border-[#E8E0D5]">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#1A2332]/70">Progress</span>
                    <span className="text-[#1A2332] font-bold">{outcome.progress}%</span>
                  </div>
                  <div className="w-full bg-[#F5EDE3] rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        outcome.progress >= 100 ? 'bg-[#2BB673]' : 'bg-[#E8B923]'
                      }`}
                      style={{ width: `${outcome.progress}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-[#1A2332]/60 pt-1">
                  <div className="flex items-center gap-1.5">
                    <Clock size={13} />
                    <span>Due {outcome.deadline || 'This Week'}</span>
                  </div>

                  <div className="flex items-center gap-1 font-bold text-[#1A2332] group-hover:translate-x-0.5 transition-transform">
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
