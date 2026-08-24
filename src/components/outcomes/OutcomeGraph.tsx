import React from 'react';
import { Outcome, WorkStep } from '../../types';
import { ToolBadge } from '../common/ToolBadge';
import {
  FileText,
  MessageSquare,
  ShieldCheck,
  Code2,
  CheckCircle2,
  Clock,
  AlertCircle,
  ArrowDown,
  Layers,
  Sparkles,
} from 'lucide-react';

interface OutcomeGraphProps {
  steps?: WorkStep[];
  outcome?: Outcome;
  onSelectStep: (step: WorkStep) => void;
}

export const OutcomeGraph: React.FC<OutcomeGraphProps> = ({
  steps = [],
  outcome,
  onSelectStep,
}) => {
  const allSteps = outcome?.steps || steps;
  const outcomeTitle = outcome?.title || 'Nova Protocol v2.4 Upgrade Launch';
  const progress = outcome?.progress || 35;
  const deadline = outcome?.deadline || 'Friday, 16:00 UTC';

  const streams = [
    {
      name: 'DOCUMENTATION',
      tool: 'github' as const,
      owner: 'Sarah Chen',
      role: 'Tech Writer',
      steps: allSteps.filter((s) => s.tool === 'github' && (s.assignee?.name.includes('Sarah') || s.title.toLowerCase().includes('doc') || s.title.toLowerCase().includes('guide'))),
    },
    {
      name: 'COMMUNITY & TRIAGE',
      tool: 'discord' as const,
      owner: 'David Okafor',
      role: 'Community Lead',
      steps: allSteps.filter((s) => s.tool === 'discord'),
    },
    {
      name: 'ENGINEERING & AUDIT',
      tool: 'github' as const,
      owner: 'Alex Rivera',
      role: 'Lead Contract Eng',
      steps: allSteps.filter((s) => s.assignee?.name.includes('Alex') || s.title.toLowerCase().includes('contract') || s.title.toLowerCase().includes('test')),
    },
    {
      name: 'PUBLIC COMMUNICATION',
      tool: 'x' as const,
      owner: 'Maya Lin',
      role: 'Founder & Sign-off',
      steps: allSteps.filter((s) => s.tool === 'x'),
    },
  ];

  return (
    <div
      id="outcome-coordination-graph"
      className="p-6 bg-[#FDF9F3] rounded-2xl border border-[#E8E0D5] shadow-xs overflow-x-auto text-[#1A2332]"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#E8E0D5]">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#2BB673]/15 text-[#1D7E4E]">
              Visual Work Map
            </span>
            <span className="text-xs text-[#1A2332]/60 font-semibold">
              Orchestration Flow
            </span>
          </div>
          <h3 className="text-lg font-bold text-[#1A2332] mt-1">
            {outcomeTitle}
          </h3>
        </div>
        <div className="flex items-center gap-3 text-xs font-semibold">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#3A9B6E]" />
            <span className="text-[#1A2332]/80">Completed</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#B33A3A]" />
            <span className="text-[#1A2332]/80">Needs OK</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E8E0D5]" />
            <span className="text-[#1A2332]/60">Pending</span>
          </div>
        </div>
      </div>

      {/* Root Outcome Node */}
      <div className="flex flex-col items-center">
        <div className="p-4 bg-[#FFFFFF] border-2 border-[#2BB673] rounded-2xl shadow-sm text-center max-w-md w-full relative">
          <div className="text-[11px] font-bold text-[#1D7E4E] uppercase tracking-wider mb-0.5 flex items-center justify-center gap-1.5">
            <Sparkles size={13} /> Main Goal
          </div>
          <div className="text-sm font-bold text-[#1A2332] leading-tight">
            {outcomeTitle}
          </div>
          <div className="mt-2 flex items-center justify-center gap-2">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#F5EDE3] text-[#1A2332]">
              Readiness: {progress}%
            </span>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#2BB673]/15 text-[#1D7E4E]">
              Due: {deadline}
            </span>
          </div>
        </div>

        {/* Connectors */}
        <div className="h-6 w-0.5 bg-[#E8E0D5] my-1" />
        <div className="w-4/5 h-0.5 bg-[#E8E0D5] hidden sm:block mb-6 relative">
          <div className="absolute left-0 -top-1 w-2 h-2 rounded-full bg-[#E8E0D5]" />
          <div className="absolute left-1/3 -top-1 w-2 h-2 rounded-full bg-[#E8E0D5]" />
          <div className="absolute left-2/3 -top-1 w-2 h-2 rounded-full bg-[#E8E0D5]" />
          <div className="absolute right-0 -top-1 w-2 h-2 rounded-full bg-[#E8E0D5]" />
        </div>

        {/* Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
          {streams.map((stream) => (
            <div
              key={stream.name}
              className="flex flex-col items-center p-4 bg-[#FFFFFF] rounded-2xl border border-[#E8E0D5] shadow-xs"
            >
              {/* Stream Header */}
              <div className="text-center w-full pb-3 border-b border-[#E8E0D5]">
                <div className="text-xs font-bold text-[#1A2332] uppercase tracking-wide">
                  {stream.name}
                </div>
                <div className="mt-1 flex items-center justify-center gap-1.5">
                  <ToolBadge tool={stream.tool} size="sm" />
                </div>
              </div>

              {/* Owner Node */}
              <div className="my-3 px-3 py-2 bg-[#F5EDE3] rounded-xl border border-[#E8E0D5] text-center w-full">
                <div className="text-[10px] uppercase font-bold text-[#1A2332]/60">Lead</div>
                <div className="text-xs font-bold text-[#1A2332]">
                  {stream.owner}
                </div>
                <div className="text-[11px] text-[#1D7E4E] font-semibold">{stream.role}</div>
              </div>

              <ArrowDown size={14} className="text-[#1A2332]/40 mb-2" />

              {/* Steps */}
              <div className="w-full space-y-2">
                {stream.steps.length > 0 ? (
                  stream.steps.map((st) => {
                    const isDone = st.status === 'completed';
                    const isWaiting = st.status === 'waiting_approval';
                    return (
                      <div
                        key={st.id}
                        onClick={() => onSelectStep(st)}
                        className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                          isDone
                            ? 'bg-[#3A9B6E]/10 border-[#3A9B6E]/40 hover:bg-[#3A9B6E]/15'
                            : isWaiting
                            ? 'bg-[#B33A3A]/10 border-[#B33A3A]/40 hover:bg-[#B33A3A]/15'
                            : 'bg-[#FDF9F3] border-[#E8E0D5] hover:bg-[#F5EDE3]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-1 mb-1">
                          <span className="text-xs font-bold text-[#1A2332] line-clamp-2">
                            {st.title}
                          </span>
                          {isDone ? (
                            <CheckCircle2
                              size={14}
                              className="text-[#3A9B6E] shrink-0 mt-0.5"
                            />
                          ) : isWaiting ? (
                            <Clock
                              size={14}
                              className="text-[#B33A3A] shrink-0 mt-0.5"
                            />
                          ) : (
                            <Clock
                              size={14}
                              className="text-[#1A2332]/40 shrink-0 mt-0.5"
                            />
                          )}
                        </div>
                        <div className="flex items-center justify-between text-[10px] font-bold">
                          <span
                            className={
                              st.permissionLevel === 'HIGH'
                                ? 'text-[#B33A3A]'
                                : 'text-[#1D7E4E]'
                            }
                          >
                            {st.permissionLevel === 'HIGH' ? 'Needs OK' : 'Safe'}
                          </span>
                          {st.evidence && (
                            <span className="text-[#1D7E4E]">
                              Proof ✓
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="p-3 text-center text-xs text-[#1A2332]/50 italic">
                    Coordinated via stream
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
