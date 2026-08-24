import React, { useState } from 'react';
import { Sparkles, ArrowRight, Loader2, Compass } from 'lucide-react';

interface CommandBarProps {
  onSubmitOutcome: (outcomeText: string) => Promise<void>;
  isLoading?: boolean;
}

const PRESET_OUTCOMES = [
  'Get our project ready for Staking Launch',
  'Answer questions in Discord and make an FAQ',
  'Find problems stopping the team before Friday',
  'Make a plan for our new token vote',
];

export const CommandBar: React.FC<CommandBarProps> = ({
  onSubmitOutcome,
  isLoading = false,
}) => {
  const [inputVal, setInputVal] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim() || isLoading) return;
    const text = inputVal.trim();
    setInputVal('');
    await onSubmitOutcome(text);
  };

  const handleSelectPreset = (preset: string) => {
    setInputVal(preset);
  };

  return (
    <div id="kivo-command-bar-wrapper" className="w-full max-w-4xl mx-auto space-y-3">
      <form
        id="kivo-command-form"
        onSubmit={handleSubmit}
        className="relative flex items-center bg-[#FFFFFF] border-2 border-[#E8E0D5] rounded-2xl shadow-sm hover:border-[#2BB673]/50 transition-all p-2 focus-within:border-[#2BB673] focus-within:ring-4 focus-within:ring-[#2BB673]/10"
      >
        <div className="pl-3.5 pr-2 flex items-center text-[#2BB673]">
          <Compass size={24} className="text-[#2BB673]" />
        </div>
        <input
          id="kivo-command-input"
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="What do you need done? (e.g. Prepare our launch, triage community issues...)"
          className="w-full bg-transparent px-3 py-3.5 text-base sm:text-lg font-medium text-[#1A2332] placeholder-[#1A2332]/40 focus:outline-none"
          disabled={isLoading}
        />
        <div className="flex items-center gap-2 pr-1 shrink-0">
          <button
            id="kivo-command-submit-btn"
            type="submit"
            disabled={!inputVal.trim() || isLoading}
            className="flex items-center gap-2 px-6 py-3.5 min-h-[48px] rounded-xl bg-[#2BB673] hover:bg-[#249E63] disabled:bg-[#E8E0D5] text-[#1A2332] disabled:text-[#1A2332]/40 font-bold text-sm sm:text-base transition-all shadow-sm active:scale-95 cursor-pointer disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader2 size={18} className="animate-spin text-[#1A2332]" />
                <span>KIVO is working on it...</span>
              </>
            ) : (
              <>
                <span>Give to KIVO</span>
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </div>
      </form>

      {/* Quick Presets in plain words */}
      <div className="flex items-center flex-wrap gap-2 px-2 text-xs text-[#1A2332]/70">
        <span className="font-bold text-[#1A2332] mr-1 flex items-center gap-1">
          <Sparkles size={13} className="text-[#2BB673]" /> Examples:
        </span>
        {PRESET_OUTCOMES.map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => handleSelectPreset(preset)}
            className="px-3.5 py-1.5 rounded-full bg-[#F5EDE3] hover:bg-[#E8E0D5] text-[#1A2332] font-medium transition-colors border border-[#E8E0D5] text-left truncate max-w-[280px] sm:max-w-none cursor-pointer"
          >
            {preset}
          </button>
        ))}
      </div>
    </div>
  );
};
