import React from 'react';
import {
  RotateCcw,
  CheckCircle2,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface FlagshipDemoStepperProps {
  currentStepIndex: number; // 1 to 4
  onSelectStep: (step: number) => void;
  onResetScenario: () => Promise<void>;
  onTriggerApprove: () => Promise<void>;
  onRunAutonomous: () => Promise<void>;
  launchProgress: number;
}

export const FlagshipDemoStepper: React.FC<FlagshipDemoStepperProps> = ({
  onSelectStep,
  onResetScenario,
  onTriggerApprove,
  launchProgress,
}) => {
  const isGoalCompleted = launchProgress >= 100;

  const steps = [
    {
      step: 1,
      title: '1. Understand',
      desc: 'Listens to your goal and finds what is unclear or blocking progress.',
      status: 'completed',
    },
    {
      step: 2,
      title: '2. Plan',
      desc: 'Sorts what KIVO can do by itself and what needs your OK.',
      status: 'completed',
    },
    {
      step: 3,
      title: '3. KIVO Works',
      desc: 'Does the safe work across your tools.',
      status: 'completed',
    },
    {
      step: 4,
      title: '4. Needs Your OK',
      desc: 'Stops and asks you before posting or changing important things.',
      status: isGoalCompleted ? 'completed' : 'active',
    },
  ];

  const handleFireConfetti = () => {
    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.6 },
    });
  };

  return (
    <div
      id="flagship-demo-stepper"
      className="w-full bg-[#FFFFFF] text-[#0F172A] rounded-3xl p-6 sm:p-8 border border-[#E7E0D5] shadow-sm mb-6"
    >
      {/* Top Banner Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E7E0D5]">
        <div className="flex items-start sm:items-center gap-4">
          <div className="w-11 h-11 rounded-2xl bg-[#0F172A] text-[#C9A227] flex items-center justify-center font-bold shrink-0 shadow-xs">
            <Zap size={22} className="text-[#C9A227]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full border border-[#E7E0D5] text-[#0F172A]/50">
                Workflow
              </span>
              <span className="text-xs font-semibold text-[#0F172A]/60">
                Nova Protocol Launch
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-heading font-extrabold text-[#0F172A] tracking-tight mt-0.5">
              Watch KIVO turn your goal into finished work.
            </h2>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 self-start md:self-auto">
          <button
            id="reset-demo-scenario-btn"
            onClick={onResetScenario}
            className="flex items-center gap-1.5 text-xs font-semibold text-[#0F172A]/50 hover:text-[#0F172A] transition-colors cursor-pointer"
            title="Reset to starting state"
          >
            <RotateCcw size={13} />
            <span>Reset Demo</span>
          </button>

          {!isGoalCompleted ? (
            <button
              id="quick-approve-launch-btn"
              onClick={async () => {
                await onTriggerApprove();
                handleFireConfetti();
              }}
              className="flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-sm font-bold bg-[#C9A227] hover:bg-[#B8921F] text-[#0F172A] rounded-xl transition-all shadow-xs active:scale-95 cursor-pointer text-center"
            >
              <ShieldCheck size={18} className="shrink-0" />
              <span>Approve & Finish Goal</span>
            </button>
          ) : (
            <button
              id="confetti-outcome-btn"
              onClick={handleFireConfetti}
              className="flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-sm font-bold bg-[#0F172A] text-white rounded-xl transition-all shadow-xs cursor-pointer text-center active:scale-95"
            >
              <CheckCircle2 size={18} className="shrink-0 text-[#2A9D8F]" />
              <span>Goal Verified & Finished!</span>
            </button>
          )}
        </div>
      </div>

      {/* 4 Clean Step Cards with breathing room */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6">
        {steps.map((s) => {
          const isDone = s.status === 'completed';
          const isActive = s.status === 'active';

          return (
            <div
              key={s.step}
              onClick={() => onSelectStep(s.step)}
              className={`p-5 rounded-2xl transition-all cursor-pointer border flex flex-col justify-between min-h-[125px] h-full ${
                isActive
                  ? 'bg-[#FFFFFF] border-[#C9A227] ring-2 ring-[#C9A227]/25 shadow-md'
                  : isDone
                  ? 'bg-[#F8F5F0]/70 border-[#E7E0D5] opacity-75 hover:opacity-100 hover:bg-[#FFFFFF]'
                  : 'bg-[#F8F5F0]/40 border-[#E7E0D5] opacity-50'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold tracking-tight text-[#0F172A]">
                  {s.title}
                </span>
                {isDone ? (
                  <CheckCircle2 size={18} className="text-[#2A9D8F] shrink-0" />
                ) : isActive ? (
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C9A227] animate-ping shrink-0" />
                ) : (
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E7E0D5] shrink-0" />
                )}
              </div>
              <p className="text-xs text-[#0F172A]/75 leading-relaxed font-normal">
                {s.desc}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
