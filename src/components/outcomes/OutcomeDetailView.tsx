import React, { useState } from 'react';
import { Outcome, WorkStep, EvidenceReceipt } from '../../types';
import { WorkPlanStepCard } from './WorkPlanStepCard';
import { OutcomeGraph } from './OutcomeGraph';
import {
  CheckCircle2,
  AlertTriangle,
  Clock,
  Play,
  RotateCcw,
  Sparkles,
  Layers,
  FileCheck,
  ShieldAlert,
  ArrowRight,
  TrendingUp,
  Share2,
  Award,
  ArrowLeft,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface OutcomeDetailViewProps {
  outcome: Outcome;
  onExecuteStep: (stepId: string) => Promise<void>;
  onRunAutonomous: (outcomeId: string) => Promise<void>;
  onInspectEvidence: (evidence: EvidenceReceipt) => void;
  onOpenWhy: (step: WorkStep) => void;
  onTriggerApproval: (approvalId: string) => void;
  onResetScenario?: () => Promise<void>;
  isRunningAutonomous?: boolean;
  onBack?: () => void;
}

export const OutcomeDetailView: React.FC<OutcomeDetailViewProps> = ({
  outcome,
  onExecuteStep,
  onRunAutonomous,
  onInspectEvidence,
  onOpenWhy,
  onTriggerApproval,
  onResetScenario,
  isRunningAutonomous = false,
  onBack,
}) => {
  const [activeTab, setActiveTab] = useState<'plan' | 'graph' | 'readiness'>('plan');

  const isCompleted = outcome.progress === 100 || outcome.status === 'completed';

  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  return (
    <div id="outcome-detail-container" className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      {/* Back button if available */}
      {onBack && (
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs font-bold text-[#1A2332]/70 hover:text-[#1A2332] px-3 py-1.5 rounded-xl bg-[#F5EDE3] hover:bg-[#E8E0D5] transition-colors cursor-pointer w-fit"
        >
          <ArrowLeft size={14} />
          <span>Back to Goals</span>
        </button>
      )}

      {/* Header Card */}
      <div className="bg-[#FFFFFF] border border-[#E8E0D5] rounded-3xl p-6 sm:p-7 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 flex-1">
            <div className="flex items-center flex-wrap gap-2">
              <span
                className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${
                  isCompleted
                    ? 'bg-[#3A9B6E]/15 text-[#1D7E4E]'
                    : outcome.status === 'waiting_approval'
                    ? 'bg-[#B33A3A]/15 text-[#B33A3A]'
                    : 'bg-[#2BB673]/20 text-[#1D7E4E]'
                }`}
              >
                {isCompleted ? 'Completed ✓' : outcome.status.replace('_', ' ')}
              </span>
              <span className="text-xs text-[#1A2332]/60 font-semibold">
                Due: {outcome.deadline || 'Friday, 16:00 UTC'}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-heading text-[#1A2332] tracking-tight">
              {outcome.title}
            </h1>
            <p className="text-sm sm:text-base text-[#1A2332]/75 max-w-3xl leading-relaxed">
              {outcome.description}
            </p>
          </div>

          {/* Progress Gauge & Action */}
          <div className="flex items-center gap-5 p-5 bg-[#F5EDE3] rounded-2xl border border-[#E8E0D5] shrink-0">
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-heading text-[#1A2332]">
                {outcome.progress}%
              </div>
              <div className="text-[11px] font-bold text-[#1A2332]/60 uppercase tracking-wider">
                Ready
              </div>
            </div>

            <div className="h-12 w-px bg-[#E8E0D5]" />

            <div className="space-y-2">
              {!isCompleted ? (
                <button
                  id="run-autonomous-btn"
                  onClick={() => onRunAutonomous(outcome.id)}
                  disabled={isRunningAutonomous}
                  className="flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold bg-[#2BB673] hover:bg-[#249E63] text-[#1A2332] rounded-xl shadow-sm transition-all disabled:opacity-50 cursor-pointer active:scale-95"
                >
                  <Play size={15} />
                  <span>{isRunningAutonomous ? 'KIVO Working...' : 'Run Auto Tasks'}</span>
                </button>
              ) : (
                <button
                  id="celebrate-btn"
                  onClick={triggerConfetti}
                  className="flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold bg-[#3A9B6E] text-white rounded-xl shadow-sm transition-all cursor-pointer"
                >
                  <Award size={16} />
                  <span>100% Done & Verified!</span>
                </button>
              )}

              {onResetScenario && isCompleted && (
                <button
                  id="reset-scenario-inline-btn"
                  onClick={onResetScenario}
                  className="w-full text-center text-xs text-[#1A2332]/60 hover:text-[#1A2332] underline font-semibold cursor-pointer"
                >
                  Reset Demo
                </button>
              )}
            </div>
          </div>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center gap-2 mt-6 pt-4 border-t border-[#E8E0D5] text-xs sm:text-sm font-semibold">
          <button
            id="tab-plan-btn"
            onClick={() => setActiveTab('plan')}
            className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
              activeTab === 'plan'
                ? 'bg-[#1A2332] text-white shadow-sm'
                : 'text-[#1A2332]/70 hover:bg-[#F5EDE3]'
            }`}
          >
            Step-by-Step Plan ({outcome.steps.length})
          </button>
          <button
            id="tab-graph-btn"
            onClick={() => setActiveTab('graph')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'graph'
                ? 'bg-[#1A2332] text-white shadow-sm'
                : 'text-[#1A2332]/70 hover:bg-[#F5EDE3]'
            }`}
          >
            <Layers size={14} />
            <span>Visual Graph</span>
          </button>
          <button
            id="tab-readiness-btn"
            onClick={() => setActiveTab('readiness')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'readiness'
                ? 'bg-[#1A2332] text-white shadow-sm'
                : 'text-[#1A2332]/70 hover:bg-[#F5EDE3]'
            }`}
          >
            <TrendingUp size={14} />
            <span>Readiness Breakdown</span>
          </button>
        </div>
      </div>

      {/* Tab: Step-by-Step Plan */}
      {activeTab === 'plan' && (
        <div className="space-y-3">
          {outcome.steps.map((step, idx) => (
            <WorkPlanStepCard
              key={step.id}
              step={step}
              index={idx}
              onExecuteStep={onExecuteStep}
              onInspectEvidence={onInspectEvidence}
              onOpenWhy={onOpenWhy}
              onTriggerApproval={onTriggerApproval}
            />
          ))}
        </div>
      )}

      {/* Tab: Visual Graph */}
      {activeTab === 'graph' && (
        <div className="bg-[#FFFFFF] border border-[#E8E0D5] rounded-3xl p-6 shadow-sm">
          <OutcomeGraph steps={outcome.steps} onSelectStep={(s) => onOpenWhy(s)} />
        </div>
      )}

      {/* Tab: Readiness Breakdown */}
      {activeTab === 'readiness' && outcome.readinessSummary && (
        <div className="bg-[#FFFFFF] border border-[#E8E0D5] rounded-3xl p-6 shadow-sm space-y-6">
          <h3 className="font-heading text-xl text-[#1A2332]">
            What is Ready vs What Needs Work
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-[#F5EDE3] border border-[#E8E0D5] space-y-2">
              <div className="flex items-center gap-2 font-bold text-xs uppercase text-[#1D7E4E]">
                <CheckCircle2 size={16} />
                <span>Ready ({outcome.readinessSummary.readyCount})</span>
              </div>
              <ul className="text-xs space-y-1 text-[#1A2332]/80">
                {outcome.readinessSummary.readyItems.map((item, i) => (
                  <li key={i}>✓ {item}</li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-[#F5EDE3] border border-[#E8E0D5] space-y-2">
              <div className="flex items-center gap-2 font-bold text-xs uppercase text-[#B48308]">
                <AlertTriangle size={16} />
                <span>In Progress ({outcome.readinessSummary.needsWorkCount})</span>
              </div>
              <ul className="text-xs space-y-1 text-[#1A2332]/80">
                {outcome.readinessSummary.needsWorkItems.map((item, i) => (
                  <li key={i}>• {item}</li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-[#F5EDE3] border border-[#E8E0D5] space-y-2">
              <div className="flex items-center gap-2 font-bold text-xs uppercase text-[#B33A3A]">
                <ShieldAlert size={16} />
                <span>Waiting on You ({outcome.readinessSummary.waitingCount})</span>
              </div>
              <ul className="text-xs space-y-1 text-[#1A2332]/80">
                {outcome.readinessSummary.waitingItems.map((item, i) => (
                  <li key={i}>! {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
