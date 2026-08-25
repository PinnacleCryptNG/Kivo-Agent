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
      {/* Back button */}
      {onBack && (
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-xs font-bold text-[#0F172A]/70 hover:text-[#0F172A] px-3.5 py-2 rounded-xl bg-[#FFFFFF] hover:bg-[#F8F5F0] border border-[#E7E0D5] transition-colors cursor-pointer w-fit shadow-2xs active:scale-95"
        >
          <ArrowLeft size={14} />
          <span>Back to Goals</span>
        </button>
      )}

      {/* Header Card */}
      <div className="bg-[#FFFFFF] border border-[#E7E0D5] rounded-3xl p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 flex-1">
            <div className="flex items-center flex-wrap gap-2">
              <span
                className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${
                  isCompleted
                    ? 'bg-[#2A9D8F]/15 text-[#2A9D8F]'
                    : outcome.status === 'waiting_approval'
                    ? 'bg-[#C45C26]/15 text-[#C45C26]'
                    : 'bg-[#0F172A] text-white'
                }`}
              >
                {isCompleted ? 'Completed ✓' : outcome.status.replace('_', ' ')}
              </span>
              <span className="text-xs text-[#0F172A]/60 font-semibold flex items-center gap-1">
                <Clock size={13} />
                <span>Due {outcome.deadline || 'Friday, 16:00 UTC'}</span>
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0F172A] tracking-tight">
              {outcome.title}
            </h1>
            <p className="text-sm sm:text-base text-[#0F172A]/75 max-w-3xl leading-relaxed font-normal">
              {outcome.description}
            </p>
          </div>

          {/* Progress Gauge & Action */}
          <div className="flex items-center gap-5 p-5 bg-[#F8F5F0] rounded-2xl border border-[#E7E0D5] shrink-0">
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-heading font-extrabold text-[#0F172A]">
                {outcome.progress}%
              </div>
              <div className="text-[11px] font-bold text-[#0F172A]/60 uppercase tracking-wider">
                Progress
              </div>
            </div>

            <div className="h-12 w-px bg-[#E7E0D5]" />

            <div className="space-y-2">
              {!isCompleted ? (
                <button
                  id="run-autonomous-btn"
                  onClick={() => onRunAutonomous(outcome.id)}
                  disabled={isRunningAutonomous}
                  className="flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold bg-[#E8B923] hover:bg-[#D4A618] text-[#0F172A] rounded-xl shadow-xs transition-all disabled:opacity-50 cursor-pointer active:scale-95"
                >
                  <Play size={15} />
                  <span>{isRunningAutonomous ? 'KIVO Working...' : 'Run Auto Tasks'}</span>
                </button>
              ) : (
                <button
                  id="celebrate-btn"
                  onClick={triggerConfetti}
                  className="flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold bg-[#2A9D8F] text-white rounded-xl shadow-xs transition-all cursor-pointer active:scale-95"
                >
                  <Award size={16} />
                  <span>100% Done & Verified!</span>
                </button>
              )}

              {onResetScenario && isCompleted && (
                <button
                  id="reset-scenario-inline-btn"
                  onClick={onResetScenario}
                  className="w-full text-center text-xs text-[#0F172A]/60 hover:text-[#0F172A] underline font-semibold cursor-pointer"
                >
                  Reset Demo
                </button>
              )}
            </div>
          </div>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center gap-2 mt-6 pt-5 border-t border-[#E7E0D5] text-xs sm:text-sm font-semibold">
          <button
            id="tab-plan-btn"
            onClick={() => setActiveTab('plan')}
            className={`px-4 py-2.5 rounded-xl transition-all cursor-pointer ${
              activeTab === 'plan'
                ? 'bg-[#0F172A] text-white shadow-xs'
                : 'text-[#0F172A]/70 hover:bg-[#F8F5F0]'
            }`}
          >
            Step-by-Step Plan ({outcome.steps.length})
          </button>
          <button
            id="tab-graph-btn"
            onClick={() => setActiveTab('graph')}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'graph'
                ? 'bg-[#0F172A] text-white shadow-xs'
                : 'text-[#0F172A]/70 hover:bg-[#F8F5F0]'
            }`}
          >
            <Layers size={15} />
            <span>Visual Graph</span>
          </button>
          <button
            id="tab-readiness-btn"
            onClick={() => setActiveTab('readiness')}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'readiness'
                ? 'bg-[#0F172A] text-white shadow-xs'
                : 'text-[#0F172A]/70 hover:bg-[#F8F5F0]'
            }`}
          >
            <TrendingUp size={15} />
            <span>Readiness Breakdown</span>
          </button>
        </div>
      </div>

      {/* Tab: Step-by-Step Plan */}
      {activeTab === 'plan' && (
        <div className="space-y-3.5">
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
        <div className="bg-[#FFFFFF] border border-[#E7E0D5] rounded-3xl p-6 shadow-xs">
          <OutcomeGraph steps={outcome.steps} onSelectStep={(s) => onOpenWhy(s)} />
        </div>
      )}

      {/* Tab: Readiness Breakdown */}
      {activeTab === 'readiness' && outcome.readinessSummary && (
        <div className="bg-[#FFFFFF] border border-[#E7E0D5] rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
          <h3 className="font-heading font-extrabold text-xl text-[#0F172A]">
            What is Ready vs What Needs Work
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4.5 rounded-2xl bg-[#F8F5F0] border border-[#E7E0D5] space-y-2.5">
              <div className="flex items-center gap-2 font-bold text-xs uppercase text-[#2A9D8F]">
                <CheckCircle2 size={16} />
                <span>Ready ({outcome.readinessSummary.readyCount})</span>
              </div>
              <ul className="text-xs space-y-1.5 text-[#0F172A]/80">
                {outcome.readinessSummary.readyItems.map((item, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-[#2A9D8F] font-bold shrink-0">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4.5 rounded-2xl bg-[#F8F5F0] border border-[#E7E0D5] space-y-2.5">
              <div className="flex items-center gap-2 font-bold text-xs uppercase text-[#0F172A]">
                <AlertTriangle size={16} className="text-[#E8B923]" />
                <span>In Progress ({outcome.readinessSummary.needsWorkCount})</span>
              </div>
              <ul className="text-xs space-y-1.5 text-[#0F172A]/80">
                {outcome.readinessSummary.needsWorkItems.map((item, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-[#E8B923] font-bold shrink-0">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4.5 rounded-2xl bg-[#F8F5F0] border border-[#E7E0D5] space-y-2.5">
              <div className="flex items-center gap-2 font-bold text-xs uppercase text-[#C45C26]">
                <ShieldAlert size={16} />
                <span>Waiting on You ({outcome.readinessSummary.waitingCount})</span>
              </div>
              <ul className="text-xs space-y-1.5 text-[#0F172A]/80">
                {outcome.readinessSummary.waitingItems.map((item, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-[#C45C26] font-bold shrink-0">!</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
