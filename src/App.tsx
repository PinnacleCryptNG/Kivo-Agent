/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  Outcome,
  TaskItem,
  ApprovalRequest,
  Connection,
  TeamMemory,
  AgentRunLog,
  EvidenceReceipt,
  User,
  DailyBrief,
  WorkStep,
} from './types';
import { Navbar, NavTab } from './components/common/Navbar';
import { CommandBar } from './components/common/CommandBar';
import { FlagshipDemoStepper } from './components/demo/FlagshipDemoStepper';
import { DailyBriefCard } from './components/home/DailyBriefCard';
import { ActiveOutcomesGrid } from './components/home/ActiveOutcomesGrid';
import { RecentActivityFeed } from './components/home/RecentActivityFeed';
import { OutcomeDetailView } from './components/outcomes/OutcomeDetailView';
import { ApprovalsView } from './components/approvals/ApprovalsView';
import { TasksView } from './components/tasks/TasksView';
import { MemoryView } from './components/memory/MemoryView';
import { ConnectionsView } from './components/connections/ConnectionsView';
import { EvidenceModal } from './components/common/EvidenceModal';
import { WhyDialog } from './components/common/WhyDialog';
import { NewOutcomeModal } from './components/outcomes/NewOutcomeModal';
import {
  Sparkles,
  Zap,
  Activity,
  Layers,
  ArrowRight,
  ShieldCheck,
  RotateCcw,
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function App() {
  const [currentTab, setCurrentTab] = useState<NavTab>('home');
  const [outcomes, setOutcomes] = useState<Outcome[]>([]);
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [approvals, setApprovals] = useState<ApprovalRequest[]>([]);
  const [connections, setConnections] = useState<Connection[]>([]);
  const [memoryItems, setMemoryItems] = useState<TeamMemory[]>([]);
  const [logs, setLogs] = useState<AgentRunLog[]>([]);
  const [evidenceStore, setEvidenceStore] = useState<EvidenceReceipt[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [dailyBrief, setDailyBrief] = useState<DailyBrief | null>(null);

  const [selectedOutcomeId, setSelectedOutcomeId] = useState<string>('outcome-launch');
  const [activeEvidence, setActiveEvidence] = useState<EvidenceReceipt | null>(null);
  const [activeWhyStep, setActiveWhyStep] = useState<WorkStep | null>(null);
  const [isNewOutcomeModalOpen, setIsNewOutcomeModalOpen] = useState(false);
  const [isPlanningLoading, setIsPlanningLoading] = useState(false);
  const [isRunningAutonomous, setIsRunningAutonomous] = useState(false);
  const [demoStepIndex, setDemoStepIndex] = useState(4);

  // Fetch initial workspace data
  const fetchData = async () => {
    try {
      const [wsRes, briefRes, outRes, taskRes, apprRes, connRes, memRes, actRes] =
        await Promise.all([
          fetch('/api/v1/workspace').then((r) => r.json()),
          fetch('/api/v1/daily-brief').then((r) => r.json()),
          fetch('/api/v1/outcomes').then((r) => r.json()),
          fetch('/api/v1/tasks').then((r) => r.json()),
          fetch('/api/v1/approvals').then((r) => r.json()),
          fetch('/api/v1/connections').then((r) => r.json()),
          fetch('/api/v1/memory').then((r) => r.json()),
          fetch('/api/v1/activity').then((r) => r.json()),
        ]);

      if (wsRes.users) setUsers(wsRes.users);
      if (briefRes) setDailyBrief(briefRes);
      if (outRes.outcomes) setOutcomes(outRes.outcomes);
      if (taskRes.tasks) setTasks(taskRes.tasks);
      if (apprRes.approvals) setApprovals(apprRes.approvals);
      if (connRes.connections) setConnections(connRes.connections);
      if (memRes.memory) setMemoryItems(memRes.memory);
      if (actRes.logs) setLogs(actRes.logs);
      if (actRes.evidence) setEvidenceStore(actRes.evidence);
    } catch (err) {
      console.error('Failed to fetch KIVO workspace data:', err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const selectedOutcome =
    outcomes.find((o) => o.id === selectedOutcomeId) ||
    outcomes.find((o) => o.id === 'outcome-launch') ||
    outcomes[0];

  // Submit Natural Language Outcome to KIVO
  const handleGiveOutcome = async (
    prompt: string,
    priority: string = 'high',
    deadline: string = 'Friday, 16:00 UTC'
  ) => {
    setIsPlanningLoading(true);
    try {
      const res = await fetch('/api/v1/outcomes/understand-and-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ outcomePrompt: prompt, priority, deadline }),
      });
      const data = await res.json();
      if (data.outcome) {
        setOutcomes((prev) => [data.outcome, ...prev]);
        setSelectedOutcomeId(data.outcome.id);
        setCurrentTab('outcomes');
        fetchData();
      }
    } catch (err) {
      console.error('Failed to plan outcome:', err);
    } finally {
      setIsPlanningLoading(false);
    }
  };

  // Execute a single step
  const handleExecuteStep = async (stepId: string) => {
    if (!selectedOutcome) return;
    try {
      const res = await fetch(`/api/v1/outcomes/${selectedOutcome.id}/execute-step`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stepId }),
      });
      const data = await res.json();
      if (data.outcome) {
        setOutcomes((prev) =>
          prev.map((o) => (o.id === data.outcome.id ? data.outcome : o))
        );
        fetchData();
      }
    } catch (err) {
      console.error('Step execution error:', err);
    }
  };

  // Run autonomous loop
  const handleRunAutonomous = async (outcomeId: string) => {
    setIsRunningAutonomous(true);
    try {
      const res = await fetch(`/api/v1/outcomes/${outcomeId}/run-autonomous`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });
      const data = await res.json();
      if (data.outcome) {
        setOutcomes((prev) =>
          prev.map((o) => (o.id === data.outcome.id ? data.outcome : o))
        );
        fetchData();
      }
    } catch (err) {
      console.error('Autonomous execution error:', err);
    } finally {
      setIsRunningAutonomous(false);
    }
  };

  // Decide Approval
  const handleDecideApproval = async (
    approvalId: string,
    decision: 'approved' | 'rejected' | 'edited',
    editedContent?: string
  ) => {
    try {
      const res = await fetch(`/api/v1/approvals/${approvalId}/decide`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ decision, editedContent }),
      });
      const data = await res.json();
      if (data.outcome) {
        setOutcomes((prev) =>
          prev.map((o) => (o.id === data.outcome.id ? data.outcome : o))
        );
        if (data.outcome.progress === 100) {
          confetti({
            particleCount: 100,
            spread: 80,
            origin: { y: 0.6 },
          });
        }
      }
      fetchData();
    } catch (err) {
      console.error('Failed to decide approval:', err);
    }
  };

  // 1-Click Reset Demo
  const handleResetScenario = async () => {
    try {
      await fetch('/api/v1/demo/reset-nova', { method: 'POST' });
      setSelectedOutcomeId('outcome-launch');
      setDemoStepIndex(4);
      await fetchData();
    } catch (err) {
      console.error('Failed to reset demo scenario:', err);
    }
  };

  // Quick 1-Click Approve Launch Post for Demo Step 4
  const handleQuickApproveLaunch = async () => {
    const launchApproval = approvals.find(
      (a) => a.id === 'appr-launch-x' || a.status === 'pending'
    );
    if (launchApproval) {
      await handleDecideApproval(launchApproval.id, 'approved');
      setDemoStepIndex(5);
    }
  };

  const handleUpdateTaskStatus = async (taskId: string, status: TaskItem['status']) => {
    try {
      await fetch(`/api/v1/tasks/${taskId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      fetchData();
    } catch (err) {
      console.error('Task update error:', err);
    }
  };

  const handleCreateTask = async (task: Partial<TaskItem>) => {
    try {
      await fetch('/api/v1/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(task),
      });
      fetchData();
    } catch (err) {
      console.error('Task create error:', err);
    }
  };

  const handleAddMemory = async (mem: Partial<TeamMemory>) => {
    try {
      await fetch('/api/v1/memory', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(mem),
      });
      fetchData();
    } catch (err) {
      console.error('Memory add error:', err);
    }
  };

  const handleTogglePermission = async (connectionId: string, permissionKey: string) => {
    try {
      await fetch(`/api/v1/connections/${connectionId}/toggle-permission`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ permissionKey }),
      });
      fetchData();
    } catch (err) {
      console.error('Permission toggle error:', err);
    }
  };

  const pendingApprovalsCount = approvals.filter((a) => a.status === 'pending').length;
  const launchProgress =
    outcomes.find((o) => o.id === 'outcome-launch')?.progress || 82;

  return (
    <div id="kivo-app-root" className="min-h-screen bg-[#FDF9F3] text-[#1A2332] flex flex-col antialiased">
      {/* Top Navbar */}
      <Navbar
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        pendingApprovalsCount={pendingApprovalsCount}
        onResetScenario={handleResetScenario}
        onOpenNewOutcome={() => setIsNewOutcomeModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Flagship Demo Walkthrough Bar */}
        <FlagshipDemoStepper
          currentStepIndex={demoStepIndex}
          onSelectStep={(s) => {
            setDemoStepIndex(s);
            if (s === 4) setCurrentTab('approvals');
            else setCurrentTab('outcomes');
          }}
          onResetScenario={handleResetScenario}
          onTriggerApprove={handleQuickApproveLaunch}
          onRunAutonomous={() => handleRunAutonomous('outcome-launch')}
          launchProgress={launchProgress}
        />

        {/* Global Prominent KIVO Command Input */}
        <CommandBar
          onSubmitOutcome={handleGiveOutcome}
          isLoading={isPlanningLoading}
        />

        {/* VIEW ROUTING */}

        {/* HOME / BRIEF VIEW */}
        {currentTab === 'home' && (
          <div className="space-y-6 animate-fade-in">
            {dailyBrief && (
              <DailyBriefCard
                brief={dailyBrief}
                onOpenApproval={(apprId) => {
                  setCurrentTab('approvals');
                }}
                onSelectOutcome={(outId) => {
                  setSelectedOutcomeId(outId);
                  setCurrentTab('outcomes');
                }}
              />
            )}

            <ActiveOutcomesGrid
              outcomes={outcomes}
              onSelectOutcome={(outId) => {
                setSelectedOutcomeId(outId);
                setCurrentTab('outcomes');
              }}
            />

            <RecentActivityFeed
              logs={logs}
              onOpenEvidence={(evId) => {
                const found = evidenceStore.find((e) => e.id === evId);
                if (found) setActiveEvidence(found);
              }}
            />
          </div>
        )}

        {/* OUTCOMES VIEW */}
        {currentTab === 'outcomes' && selectedOutcome && (
          <div className="space-y-6 animate-fade-in">
            {/* Outcome Switcher if multiple */}
            {outcomes.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
                <span className="font-bold text-[#1A2332]/60 uppercase tracking-wider shrink-0 mr-1">
                  Goals:
                </span>
                {outcomes.map((o) => (
                  <button
                    key={o.id}
                    onClick={() => setSelectedOutcomeId(o.id)}
                    className={`px-4 py-2 rounded-xl font-bold whitespace-nowrap transition-all border cursor-pointer ${
                      selectedOutcomeId === o.id
                        ? 'bg-[#1A2332] text-white border-transparent shadow-xs'
                        : 'bg-[#FFFFFF] text-[#1A2332] border-[#E8E0D5] hover:bg-[#F5EDE3]'
                    }`}
                  >
                    {o.title} ({o.progress}%)
                  </button>
                ))}
              </div>
            )}

            <OutcomeDetailView
              outcome={selectedOutcome}
              onExecuteStep={handleExecuteStep}
              onRunAutonomous={handleRunAutonomous}
              onInspectEvidence={(ev) => setActiveEvidence(ev)}
              onOpenWhy={(step) => setActiveWhyStep(step)}
              onTriggerApproval={(apprId) => {
                setCurrentTab('approvals');
              }}
              onResetScenario={handleResetScenario}
              isRunningAutonomous={isRunningAutonomous}
            />
          </div>
        )}

        {/* APPROVALS VIEW */}
        {currentTab === 'approvals' && (
          <ApprovalsView
            approvals={approvals}
            onDecideApproval={handleDecideApproval}
          />
        )}

        {/* TASKS VIEW */}
        {currentTab === 'tasks' && (
          <TasksView
            tasks={tasks}
            users={users}
            onUpdateTaskStatus={handleUpdateTaskStatus}
            onCreateTask={handleCreateTask}
          />
        )}

        {/* ACTIVITY TIMELINE VIEW */}
        {currentTab === 'activity' && (
          <div className="max-w-5xl mx-auto space-y-4 animate-fade-in">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#2BB673]/15 text-[#1D7E4E]">
                  Activity Receipts
                </span>
                <span className="text-xs text-[#1A2332]/60 font-semibold">
                  Proof & History
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-heading text-[#1A2332] tracking-tight mt-1">
                KIVO Activity & Proof Timeline
              </h1>
              <p className="text-sm sm:text-base text-[#1A2332]/75 leading-relaxed">
                Every action taken by KIVO records why it was done, when it completed, and verified proof that it succeeded.
              </p>
            </div>

            <RecentActivityFeed
              logs={logs}
              onOpenEvidence={(evId) => {
                const found = evidenceStore.find((e) => e.id === evId);
                if (found) setActiveEvidence(found);
              }}
            />
          </div>
        )}

        {/* MEMORY VIEW */}
        {currentTab === 'memory' && (
          <MemoryView
            memoryItems={memoryItems}
            onAddMemory={handleAddMemory}
          />
        )}

        {/* CONNECTIONS VIEW */}
        {currentTab === 'connections' && (
          <ConnectionsView
            connections={connections}
            onTogglePermission={handleTogglePermission}
          />
        )}
      </main>

      {/* MODALS */}
      <EvidenceModal
        evidence={activeEvidence}
        onClose={() => setActiveEvidence(null)}
      />

      <WhyDialog
        step={activeWhyStep}
        onClose={() => setActiveWhyStep(null)}
      />

      <NewOutcomeModal
        isOpen={isNewOutcomeModalOpen}
        onClose={() => setIsNewOutcomeModalOpen(false)}
        onSubmit={handleGiveOutcome}
        isLoading={isPlanningLoading}
      />

      {/* Footer */}
      <footer className="mt-12 py-6 border-t border-[#E8E0D5] text-center text-xs text-[#1A2332]/60 bg-[#F5EDE3]/40">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-semibold text-[#1A2332]">
            <span className="w-2 h-2 rounded-full bg-[#2BB673]" />
            <span>KIVO • Goal Execution Engine</span>
          </div>
          <p className="text-[#1A2332]/60 text-xs">
            "Don't manage the work. Give KIVO the goal."
          </p>
        </div>
      </footer>
    </div>
  );
}
