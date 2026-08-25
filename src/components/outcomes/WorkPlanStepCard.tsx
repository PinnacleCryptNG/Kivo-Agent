import React, { useState } from 'react';
import { WorkStep } from '../../types';
import { ToolBadge, PermissionPill } from '../common/ToolBadge';
import {
  CheckCircle2,
  Clock,
  ShieldAlert,
  Play,
  FileCheck,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Terminal,
  User,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

interface WorkPlanStepCardProps {
  step: WorkStep;
  index: number;
  onExecuteStep: (stepId: string) => Promise<void>;
  onInspectEvidence: (evidence: any) => void;
  onOpenWhy: (step: WorkStep) => void;
  onTriggerApproval?: (approvalId: string) => void;
  isExecuting?: boolean;
}

export const WorkPlanStepCard: React.FC<WorkPlanStepCardProps> = ({
  step,
  index,
  onExecuteStep,
  onInspectEvidence,
  onOpenWhy,
  onTriggerApproval,
  isExecuting = false,
}) => {
  const [showLogs, setShowLogs] = useState(false);

  const isCompleted = step.status === 'completed';
  const isWaitingApproval = step.status === 'waiting_approval';
  const isRunning = step.status === 'running' || isExecuting;

  return (
    <div
      id={`work-step-card-${step.id}`}
      className={`p-5 rounded-2xl border transition-all ${
        isCompleted
          ? 'bg-[#FFFFFF] border-[#2A9D8F]/40 shadow-xs'
          : isWaitingApproval
          ? 'bg-[#FFFFFF] border-2 border-[#C45C26] shadow-sm'
          : 'bg-[#FFFFFF] border-[#E7E0D5] shadow-xs'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        {/* Left: Index, Title, Badges */}
        <div className="flex items-start gap-3.5 flex-1 min-w-0">
          <div
            className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 mt-0.5 ${
              isCompleted
                ? 'bg-[#2A9D8F]/15 text-[#2A9D8F]'
                : isWaitingApproval
                ? 'bg-[#C45C26]/15 text-[#C45C26]'
                : 'bg-[#F8F5F0] text-[#0F172A] border border-[#E7E0D5]'
            }`}
          >
            {isCompleted ? <CheckCircle2 size={18} className="text-[#2A9D8F]" /> : index + 1}
          </div>

          <div className="flex-1 min-w-0 space-y-1.5">
            <div className="flex items-center flex-wrap gap-2">
              <h4 className="font-bold text-[#0F172A] text-base leading-snug">
                {step.title}
              </h4>
              <ToolBadge tool={step.tool} size="sm" />
              <PermissionPill level={step.permissionLevel} />
            </div>

            <p className="text-xs sm:text-sm text-[#0F172A]/75 leading-relaxed font-normal">
              {step.description}
            </p>

            {/* Meta Row: Assignee, Completion Criteria, Why button */}
            <div className="flex items-center flex-wrap gap-3 pt-2 text-xs text-[#0F172A]/65">
              {step.assignee && (
                <div className="flex items-center gap-1.5 font-semibold text-[#0F172A]">
                  <span className="w-4 h-4 rounded-full bg-[#E7E0D5] flex items-center justify-center text-[9px] font-bold">
                    {step.assignee.name?.charAt(0) || 'U'}
                  </span>
                  <span>{step.assignee.name}</span>
                </div>
              )}

              <span>•</span>

              <span className="truncate max-w-[280px]">
                <span className="font-semibold text-[#0F172A]">Proof: </span>
                {step.completionTest}
              </span>

              <button
                id={`why-step-btn-${step.id}`}
                onClick={() => onOpenWhy(step)}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#E8B923] hover:underline cursor-pointer ml-auto sm:ml-0"
              >
                <HelpCircle size={13} />
                Why this step?
              </button>
            </div>
          </div>
        </div>

        {/* Right Action buttons */}
        <div className="flex items-center gap-2 self-start sm:self-center shrink-0 pt-1 sm:pt-0">
          {step.evidence && (
            <button
              id={`show-evidence-btn-${step.id}`}
              onClick={() => onInspectEvidence(step.evidence)}
              className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold bg-[#F8F5F0] hover:bg-[#E7E0D5] text-[#0F172A] border border-[#E7E0D5] rounded-xl transition-colors cursor-pointer active:scale-95 shadow-2xs"
            >
              <FileCheck size={14} className="text-[#E8B923]" />
              Proof Receipt
            </button>
          )}

          {isWaitingApproval ? (
            <button
              id={`step-action-approval-${step.id}`}
              onClick={() => onTriggerApproval && step.approvalId && onTriggerApproval(step.approvalId)}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-[#C45C26] hover:bg-[#B34F1D] text-white rounded-xl transition-all shadow-xs active:scale-95 cursor-pointer"
            >
              <ShieldAlert size={14} />
              Review & OK
            </button>
          ) : !isCompleted ? (
            <button
              id={`step-execute-btn-${step.id}`}
              onClick={() => onExecuteStep(step.id)}
              disabled={isRunning}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-[#0F172A] hover:bg-[#1E293B] text-white rounded-xl transition-colors shadow-xs disabled:opacity-50 cursor-pointer active:scale-95"
            >
              <Play size={13} />
              {isRunning ? 'Running...' : 'Run Step'}
            </button>
          ) : null}

          {step.logOutput && step.logOutput.length > 0 && (
            <button
              id={`toggle-logs-btn-${step.id}`}
              onClick={() => setShowLogs(!showLogs)}
              className="p-2 text-[#0F172A]/60 hover:text-[#0F172A] rounded-xl hover:bg-[#F8F5F0] transition-colors cursor-pointer"
              title="Toggle logs"
            >
              {showLogs ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
          )}
        </div>
      </div>

      {/* Expandable Live Execution Logs */}
      {showLogs && step.logOutput && (
        <div className="mt-3.5 pt-3.5 border-t border-[#E7E0D5]">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0F172A]/60 mb-2">
            <Terminal size={13} /> What happened in this step
          </div>
          <div className="bg-[#F8F5F0] text-[#0F172A] font-mono text-xs p-3.5 rounded-xl space-y-1.5 border border-[#E7E0D5]">
            {step.logOutput.map((line, lIdx) => (
              <div key={lIdx} className="flex items-start gap-2">
                <span className="text-[#E8B923] font-bold">›</span>
                <span>{line}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
