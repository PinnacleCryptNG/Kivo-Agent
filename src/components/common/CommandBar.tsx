import React, { useState } from 'react';
import { Sparkles, ArrowRight, Loader2, Compass } from 'lucide-react';

interface CommandBarProps {
  onSubmitOutcome: (outcomeText: string) => Promise<void>;
  isLoading?: boolean;
}

const PRESET_OUTCOMES = [
  'Validate my startup idea',
  'Turn this what-if into a plan',
  'Get my side hustle organized',
  'Prepare the team for launch',
];

export const CommandBar: React.FC<CommandBarProps> = ({
  onSubmitOutcome,
  isLoading = false,
}) => {
  const [inputVal, setInputVal] = useState('');
  const [activeChip, setActiveChip] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim() || isLoading) return;
    const text = inputVal.trim();
    setInputVal('');
    setActiveChip(null);
    await onSubmitOutcome(text);
  };

  const handleSelectPreset = (preset: string) => {
    setInputVal(preset);
    setActiveChip(preset);
  };

  return (
    <div id="kivo-command-bar-wrapper" className="w-full max-w-4xl mx-auto space-y-6 pt-2 pb-4">
      {/* Main Headline & Supporting Text */}
      <div className="text-center space-y-2.5">
        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-[#0F172A] tracking-tight leading-tight">
          Tell KIVO the goal. It helps you brainstorm, validate, and execute.
        </h1>
        <p className="text-base sm:text-lg text-[#0F172A]/75 max-w-2xl mx-auto leading-relaxed">
          Share a startup idea, a what-if question, or a team goal. KIVO turns it into clear steps and gets the work done.
        </p>
      </div>

      {/* Taller, Premium Input Box */}
      <form
        id="kivo-command-form"
        onSubmit={handleSubmit}
        className="relative flex flex-col sm:flex-row sm:items-center bg-[#FFFFFF] border-2 border-[#E7E0D5] rounded-2xl shadow-sm hover:border-[#E8B923]/60 transition-all p-2.5 focus-within:border-[#E8B923] focus-within:ring-4 focus-within:ring-[#E8B923]/15 gap-2 sm:gap-0"
      >
        <div className="flex items-center flex-1 min-w-0">
          <div className="pl-3.5 pr-2.5 flex items-center text-[#E8B923] shrink-0">
            <Compass size={26} className="text-[#E8B923]" />
          </div>
          <input
            id="kivo-command-input"
            type="text"
            value={inputVal}
            onChange={(e) => {
              setInputVal(e.target.value);
              if (activeChip && e.target.value !== activeChip) setActiveChip(null);
            }}
            placeholder="Type your goal in normal words…"
            className="w-full bg-transparent px-2.5 py-3 text-base sm:text-lg font-medium text-[#0F172A] placeholder-[#0F172A]/40 focus:outline-none"
            disabled={isLoading}
          />
        </div>
        <div className="flex items-center pr-1 shrink-0">
          <button
            id="kivo-command-submit-btn"
            type="submit"
            disabled={!inputVal.trim() || isLoading}
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[52px] rounded-xl bg-[#E8B923] hover:bg-[#D4A618] disabled:bg-[#E7E0D5] text-[#0F172A] disabled:text-[#0F172A]/40 font-bold text-sm sm:text-base transition-all shadow-xs active:scale-95 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
          >
            {isLoading ? (
              <>
                <Loader2 size={19} className="animate-spin text-[#0F172A]" />
                <span>KIVO is thinking...</span>
              </>
            ) : (
              <>
                <span>Give to KIVO</span>
                <ArrowRight size={19} />
              </>
            )}
          </button>
        </div>
      </form>

      {/* Helpful Subtitle Line */}
      <div className="text-center">
        <p className="text-xs sm:text-sm text-[#0F172A]/60">
          Just type the goal in normal words. KIVO will handle the rest.
        </p>
      </div>

      {/* Quick Example Chips with active/tapped response */}
      <div className="flex items-center justify-center flex-wrap gap-2.5 pt-1 text-xs text-[#0F172A]/80">
        <span className="font-bold text-[#0F172A] flex items-center gap-1.5 shrink-0 mr-1">
          <Sparkles size={14} className="text-[#E8B923]" /> Examples:
        </span>
        {PRESET_OUTCOMES.map((preset) => {
          const isSelected = activeChip === preset || inputVal === preset;
          return (
            <button
              key={preset}
              type="button"
              onClick={() => handleSelectPreset(preset)}
              className={`h-9 px-4 flex items-center justify-center rounded-full text-xs font-semibold transition-all duration-150 border active:scale-95 cursor-pointer whitespace-nowrap ${
                isSelected
                  ? 'bg-[#0F172A] text-white border-[#0F172A] shadow-xs'
                  : 'bg-[#FFFFFF] hover:bg-[#F8F5F0] hover:border-[#E8B923] text-[#0F172A] border-[#E7E0D5]'
              }`}
            >
              {preset}
            </button>
          );
        })}
      </div>
    </div>
  );
};
