import React from 'react';
import { X, Sparkles, UserCheck, Shield } from 'lucide-react';
import { WorkStep } from '../../types';

interface WhyDialogProps {
  step: WorkStep | null;
  onClose: () => void;
}

export const WhyDialog: React.FC<WhyDialogProps> = ({ step, onClose }) => {
  if (!step) return null;

  return (
    <div
      id="why-dialog-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        id="why-dialog-container"
        className="bg-[#FFFFFF] border border-[#E7E0D5] rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 sm:px-7 py-5 border-b border-[#E7E0D5] bg-[#F8F5F0]">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-[#E8B923] text-[#0F172A] flex items-center justify-center font-bold shadow-xs">
              <Sparkles size={20} className="text-[#0F172A]" />
            </div>
            <div>
              <h3 className="font-heading font-extrabold text-xl text-[#0F172A]">
                Why KIVO Chose This
              </h3>
              <p className="text-xs text-[#0F172A]/70">
                Clear explanation of why this step, person, and tool were picked
              </p>
            </div>
          </div>
          <button
            id="close-why-dialog-btn"
            onClick={onClose}
            className="p-2 text-[#0F172A]/50 hover:text-[#0F172A] rounded-xl hover:bg-[#E7E0D5] transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 sm:p-7 space-y-4 text-sm">
          <div>
            <div className="text-xs text-[#0F172A]/60 uppercase tracking-wider font-bold mb-1.5">
              Step Title
            </div>
            <div className="font-bold text-base text-[#0F172A] p-4 bg-[#F8F5F0] rounded-2xl border border-[#E7E0D5]">
              {step.title}
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-3.5 p-4 bg-[#F8F5F0] border border-[#E7E0D5] rounded-2xl">
              <UserCheck size={20} className="text-[#E8B923] shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-[#0F172A] mb-1">
                  Why this person & tool?
                </h4>
                <p className="text-xs sm:text-sm text-[#0F172A]/80 leading-relaxed font-normal">
                  {step.whyReasoning ||
                    `KIVO selected ${step.assignee?.name || 'this team member'} because team memory shows they manage ${step.tool.toUpperCase()} updates.`}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-4 bg-[#F8F5F0] border border-[#E7E0D5] rounded-2xl">
              <Shield size={20} className="text-[#C45C26] shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-[#0F172A] mb-1">
                  Safety Level: {step.permissionLevel}
                </h4>
                <p className="text-xs sm:text-sm text-[#0F172A]/80 leading-relaxed font-normal">
                  {step.permissionLevel === 'LOW'
                    ? 'Classified as Safe because it only drafts or checks information internally without publishing outside.'
                    : step.permissionLevel === 'HIGH'
                    ? 'Classified as Needs OK because posting to the public communicates to external channels. KIVO pauses for your sign-off.'
                    : 'Classified as Internal Prep. Prepares everything inside the team staging workspace.'}
                </p>
              </div>
            </div>
          </div>

          <div className="p-4 bg-[#F8F5F0] rounded-2xl text-xs border border-[#E7E0D5]">
            <span className="font-bold text-[#0F172A]">Proof requirement: </span>
            <span className="text-[#0F172A]/80">{step.completionTest}</span>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-[#E7E0D5] bg-[#F8F5F0] flex justify-end">
          <button
            id="dismiss-why-dialog-btn"
            onClick={onClose}
            className="px-5 py-2.5 text-xs font-bold bg-[#0F172A] hover:bg-[#1E293B] text-white rounded-xl transition-colors cursor-pointer active:scale-95 shadow-xs"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};
