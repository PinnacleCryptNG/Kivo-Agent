import React, { useState } from 'react';
import { X, ArrowRight, Loader2, Compass } from 'lucide-react';

interface NewOutcomeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (prompt: string, priority: string, deadline: string) => Promise<void>;
  isLoading?: boolean;
}

export const NewOutcomeModal: React.FC<NewOutcomeModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  isLoading = false,
}) => {
  const [outcomePrompt, setOutcomePrompt] = useState('');
  const [priority, setPriority] = useState('high');
  const [deadline, setDeadline] = useState('Friday, 4:00 PM');

  if (!isOpen) return null;

  const isPromptValid = outcomePrompt.trim().length >= 4;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isPromptValid || isLoading) return;
    await onSubmit(outcomePrompt.trim(), priority, deadline);
    setOutcomePrompt('');
    onClose();
  };

  return (
    <div
      id="new-outcome-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-sm animate-fade-in overflow-y-auto"
      onClick={onClose}
    >
      <div
        id="new-outcome-modal-container"
        className="bg-[#FFFFFF] border border-[#E7E0D5] rounded-3xl shadow-2xl w-full max-w-xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-[#E7E0D5] bg-[#F8F5F0]">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-[#C9A227] text-[#0F172A] flex items-center justify-center font-bold shadow-xs">
              <Compass size={22} className="text-[#0F172A]" />
            </div>
            <div>
              <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-[#0F172A]">
                Give KIVO a New Goal
              </h3>
              <p className="text-xs text-[#0F172A]/70">
                Just say the goal in plain English. KIVO will orchestrate the plan.
              </p>
            </div>
          </div>
          <button
            id="close-new-outcome-modal-btn"
            onClick={onClose}
            className="p-2 text-[#0F172A]/50 hover:text-[#0F172A] rounded-xl hover:bg-[#E7E0D5] transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4 text-xs">
          <div>
            <label className="font-bold text-sm text-[#0F172A] block mb-1.5">
              What is the goal?
            </label>
            <textarea
              required
              rows={4}
              value={outcomePrompt}
              onChange={(e) => setOutcomePrompt(e.target.value)}
              placeholder="e.g. Prepare our team, documentation, and community for the upgrade launch next Tuesday..."
              className="w-full p-4 bg-[#F8F5F0] border border-[#E7E0D5] rounded-2xl text-base font-medium text-[#0F172A] placeholder-[#0F172A]/40 focus:outline-none focus:border-[#C9A227] focus:bg-[#FFFFFF] transition-all"
            />
            <p className="text-xs text-[#0F172A]/60 mt-1.5">
              Say the goal naturally. KIVO decomposes steps and checks dependencies.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="font-bold text-xs text-[#0F172A] block mb-1.5">
                Priority Level
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full p-3 bg-[#F8F5F0] border border-[#E7E0D5] rounded-xl text-xs font-bold text-[#0F172A] focus:outline-none focus:border-[#C9A227]"
              >
                <option value="urgent">Urgent</option>
                <option value="high">High</option>
                <option value="normal">Normal</option>
                <option value="low">Low</option>
              </select>
            </div>

            <div>
              <label className="font-bold text-xs text-[#0F172A] block mb-1.5">
                Target Deadline
              </label>
              <input
                type="text"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                placeholder="e.g. Friday, 4:00 PM"
                className="w-full p-3 bg-[#F8F5F0] border border-[#E7E0D5] rounded-xl text-xs font-semibold text-[#0F172A] focus:outline-none focus:border-[#C9A227]"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-5 border-t border-[#E7E0D5]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-xs font-semibold text-[#0F172A]/60 hover:text-[#0F172A] transition-colors cursor-pointer bg-transparent border-0"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!isPromptValid || isLoading}
              className="flex items-center gap-2 px-6 py-3 font-bold text-sm bg-[#C9A227] hover:bg-[#B8921F] text-[#0F172A] rounded-xl transition-all shadow-xs disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer active:scale-95"
            >
              {isLoading ? (
                <>
                  <Loader2 size={16} className="animate-spin text-[#0F172A]" />
                  <span>KIVO is Planning...</span>
                </>
              ) : (
                <>
                  <span>Make the Plan</span>
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
