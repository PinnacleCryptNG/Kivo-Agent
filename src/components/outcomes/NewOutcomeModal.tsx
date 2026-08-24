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
        className="bg-[#FFFFFF] border border-[#E8E0D5] rounded-3xl shadow-2xl w-full max-w-xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 sm:px-7 py-5 border-b border-[#E8E0D5] bg-[#F5EDE3]/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#2BB673] text-[#1A2332] flex items-center justify-center font-bold">
              <Compass size={22} className="text-[#1A2332]" />
            </div>
            <div>
              <h3 className="font-heading text-xl sm:text-2xl text-[#1A2332]">
                Give KIVO a New Goal
              </h3>
              <p className="text-xs text-[#1A2332]/70">
                Just say the goal in normal words. KIVO will do the rest.
              </p>
            </div>
          </div>
          <button
            id="close-new-outcome-modal-btn"
            onClick={onClose}
            className="p-2 text-[#1A2332]/50 hover:text-[#1A2332] rounded-xl hover:bg-[#E8E0D5] transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 sm:p-7 space-y-4 text-xs">
          <div>
            <label className="font-bold text-sm text-[#1A2332] block mb-1.5">
              What is the goal?
            </label>
            <textarea
              required
              rows={4}
              value={outcomePrompt}
              onChange={(e) => setOutcomePrompt(e.target.value)}
              placeholder="e.g. Prepare our team, documentation, and community for the upgrade launch next Tuesday..."
              className="w-full p-4 bg-[#FDF9F3] border border-[#E8E0D5] rounded-2xl text-base font-medium text-[#1A2332] placeholder-[#1A2332]/40 focus:outline-none focus:border-[#2BB673]"
            />
            <p className="text-xs text-[#1A2332]/60 mt-1.5">
              Just say the goal. KIVO will figure out the steps.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="font-bold text-xs text-[#1A2332] block mb-1">
                How important?
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full p-3 bg-[#FDF9F3] border border-[#E8E0D5] rounded-xl text-xs font-bold text-[#1A2332]"
              >
                <option value="urgent">Urgent</option>
                <option value="high">High</option>
                <option value="normal">Normal</option>
                <option value="low">Low</option>
              </select>
            </div>

            <div>
              <label className="font-bold text-xs text-[#1A2332] block mb-1">
                Target Deadline
              </label>
              <input
                type="text"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                placeholder="e.g. Friday, 4:00 PM"
                className="w-full p-3 bg-[#FDF9F3] border border-[#E8E0D5] rounded-xl text-xs font-semibold text-[#1A2332]"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 pb-2 border-t border-[#E8E0D5]">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-2 text-xs font-semibold text-[#1A2332]/60 hover:text-[#1A2332] transition-colors cursor-pointer bg-transparent border-0"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!isPromptValid || isLoading}
              className="flex items-center gap-2 px-6 py-3 font-bold text-sm bg-[#2BB673] hover:bg-[#249E63] text-[#1A2332] rounded-xl transition-all shadow-xs disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer active:scale-95"
            >
              {isLoading ? (
                <>
                  <Loader2 size={16} className="animate-spin text-[#1A2332]" />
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

