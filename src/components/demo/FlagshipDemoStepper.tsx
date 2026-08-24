import React from 'react';
import {
  RotateCcw,
  CheckCircle2,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface FlagshipDemoStepperProps {
  currentStepIndex: number; // 1 to 5
  onSelectStep: (step: number) => void;
  onResetScenario: () => Promise<void>;
  onTriggerApprove: () => Promise<void>;
  onRunAutonomous: () => Promise<void>;
  launchProgress: number;
}

export const FlagshipDemoStepper: React.FC<FlagshipDemoStepperProps> = ({
  currentStepIndex,
  onSelectStep,
  onResetScenario,
  onTriggerApprove,
  onRunAutonomous,
  launchProgress,
}) => {
  const steps = [
    {
      step: 1,
      num: '1',
      title: '1. Understand',
      desc: 'Finds problems that are blocking progress.',
      status: 'completed',
    },
    {
      step: 2,
      num: '2',
      title: '2. Plan',
      desc: 'Decides what is safe to do by itself and what needs a human.',
      status: 'completed',
    },
    {
      step: 3,
      num: '3',
      title: '3. KIVO Works',
      desc: 'Does the safe work by itself across your tools.',
      status: 'completed',
    },
    {
      step: 4,
      num: '4',
      title: '4. Needs Your OK',
      desc: 'Stops and asks you before posting or changing important things.',
      status: launchProgress >= 100 ? 'completed' : 'active',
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
      className="w-full bg-[#F5EDE3] text-[#1A2332] rounded-3xl p-5 sm:p-7 border border-[#E8E0D5] shadow-xs mb-6"
    >
      {/* Top Banner Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#E8E0D5]">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="w-10 h-10 rounded-2xl bg-[#2BB673] text-[#1A2332] flex items-center justify-center font-bold shrink-0 shadow-xs">
            <Zap size={20} className="text-[#1A2332]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border border-[#2BB673]/30 text-[#1D7E4E]">
                Demo
              </span>
              <span className="text-xs font-semibold text-[#1A2332]/60">
                Nova Protocol Launch
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-heading text-[#1A2332] tracking-tight mt-0.5">
              Watch KIVO turn your goal into finished work.
            </h2>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
          <button
            id="reset-demo-scenario-btn"
            onClick={onResetScenario}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#1A2332]/60 hover:text-[#1A2332] transition-colors cursor-pointer"
            title="Reset Demo to starting point"
          >
            <RotateCcw size={13} />
            <span>Reset Demo</span>
          </button>

          {launchProgress < 100 ? (
            <button
              id="quick-approve-launch-btn"
              onClick={async () => {
                await onTriggerApprove();
                handleFireConfetti();
              }}
              className="flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold bg-[#2BB673] hover:bg-[#249E63] text-[#1A2332] rounded-xl transition-all shadow-xs active:scale-95 cursor-pointer text-center"
            >
              <ShieldCheck size={18} className="shrink-0" />
              <span>1-Click Approve Launch → Finish to 100%</span>
            </button>
          ) : (
            <button
              id="confetti-outcome-btn"
              onClick={handleFireConfetti}
              className="flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold bg-[#2BB673] text-[#1A2332] rounded-xl transition-all shadow-xs cursor-pointer text-center"
            >
              <CheckCircle2 size={18} className="shrink-0 text-[#1A2332]" />
              <span>Launch 100% Complete & Verified!</span>
            </button>
          )}
        </div>
      </div>

      {/* Progress Bar & Readiness Summary */}
      <div className="py-4 space-y-2">
        <div className="flex items-baseline justify-between">
          <span className="font-heading text-2xl sm:text-3xl font-extrabold text-[#1A2332]">
            {launchProgress}% ready
          </span>
          <span className="text-xs font-semibold text-[#1A2332]/60">
            Goal Completion
          </span>
        </div>
        <div className="w-full bg-[#E8E0D5] rounded-full h-3 overflow-hidden">
          <div
            className="h-full rounded-full bg-[#2BB673] transition-all duration-500"
            style={{ width: `${launchProgress}%` }}
          />
        </div>
      </div>

      {/* 4 Clean Big Steps with Even Heights and Spacing */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-3">
        {steps.map((s) => {
          const isDone = s.status === 'completed';
          const isActive = s.status === 'active';

          return (
            <div
              key={s.step}
              onClick={() => onSelectStep(s.step)}
              className={`p-4 rounded-2xl transition-all cursor-pointer bg-[#FDF9F3] border flex flex-col justify-between min-h-[110px] h-full border-l-4 ${
                isActive
                  ? 'border-l-[#2BB673] border-[#E8E0D5] shadow-sm ring-2 ring-[#2BB673]/30'
                  : isDone
                  ? 'border-l-[#2BB673] border-[#E8E0D5] opacity-90'
                  : 'border-l-[#E8E0D5] border-[#E8E0D5] opacity-60'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold tracking-tight text-[#1A2332]">
                  {s.title}
                </span>
                {isDone ? (
                  <CheckCircle2 size={18} className="text-[#2BB673] shrink-0" />
                ) : isActive ? (
                  <span className="w-2.5 h-2.5 rounded-full bg-[#2BB673] animate-ping shrink-0" />
                ) : (
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E8E0D5] shrink-0" />
                )}
              </div>
              <p className="text-xs text-[#1A2332]/75 leading-relaxed">
                {s.desc}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
