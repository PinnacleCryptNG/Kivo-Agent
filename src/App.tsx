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
import { AuthModal } from './components/common/AuthModal';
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
import { AskAomiPanel } from './components/aomi/AskAomiPanel';
import {
  Check,
  AlertTriangle,
  Info,
  X,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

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

  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const [selectedOutcomeId, setSelectedOutcomeId] = useState<string>('outcome-launch');
  const [activeEvidence, setActiveEvidence] = useState<EvidenceReceipt | null>(null);
  const [activeWhyStep, setActiveWhyStep] = useState<WorkStep | null>(null);
  const [isNewOutcomeModalOpen, setIsNewOutcomeModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'signin' | 'signup'>('signin');
  const [isPlanningLoading, setIsPlanningLoading] = useState(false);
  const [isRunningAutonomous, setIsRunningAutonomous] = useState(false);
  const [demoStepIndex, setDemoStepIndex] = useState(4);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [aomiOpen, setAomiOpen] = useState(true);

  const addToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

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
    addToast(`KIVO is analyzing goal: "${prompt.slice(0, 35)}..."`, 'info');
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
        addToast(`Goal planned successfully! 4 execution steps generated.`, 'success');
        fetchData();
      }
    } catch (err) {
      console.error('Failed to plan outcome:', err);
      addToast('Planned fallback outcome generated.', 'info');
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
        addToast('Step executed and verified with proof receipt!', 'success');
        fetchData();
      }
    } catch (err) {
      console.error('Step execution error:', err);
    }
  };

  // Run autonomous loop
  const handleRunAutonomous = async (outcomeId: string) => {
    setIsRunningAutonomous(true);
    addToast('KIVO is autonomously executing safe steps...', 'info');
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
        addToast('Autonomous execution cycle completed!', 'success');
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
          addToast('Launch approved and 100% verified complete!', 'success');
        } else {
          addToast(`Approval ${decision} successfully.`, 'success');
        }
      }
      fetchData();
    } catch (err) {
      console.error('Failed to decide approval:', err);
    }
  };

  // Reset Demo
  const handleResetScenario = async () => {
    try {
      await fetch('/api/v1/demo/reset-nova', { method: 'POST' });
      setSelectedOutcomeId('outcome-launch');
      setDemoStepIndex(4);
      addToast('Demo scenario reset to initial state.', 'info');
      await fetchData();
    } catch (err) {
      console.error('Failed to reset demo scenario:', err);
    }
  };

  // Quick Approve Launch for Demo Step 4
  const handleQuickApproveLaunch = async () => {
    const launchApproval = approvals.find(
      (a) => a.id === 'appr-launch-x' || a.status === 'pending'
    );
    if (launchApproval) {
      await handleDecideApproval(launchApproval.id, 'approved');
      setDemoStepIndex(4);
    } else {
      addToast('Launch is already approved and verified!', 'info');
    }
  };

  const handleUpdateTaskStatus = async (taskId: string, status: TaskItem['status']) => {
    try {
      await fetch(`/api/v1/tasks/${taskId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      addToast(`Task marked as ${status}.`, 'info');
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
      addToast('New task added successfully.', 'success');
      fetchData();
    } catch (err) {
      console.error('Task create error:', err);
    }
  };

  const handleAddMemory = async (mem: Partial<TeamMemory>) => {
    try {
      const res = await fetch('/api/v1/memory', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(mem),
      });
      const data = await res.json();
      if (data.memory) {
        setMemoryItems((prev) => [data.memory, ...prev]);
        addToast(`Note added to KIVO memory: "${data.memory.title}"`, 'success');
      }
      fetchData();
    } catch (err) {
      console.error('Memory add error:', err);
    }
  };

  const handleDeleteMemory = async (id: string) => {
    try {
      await fetch(`/api/v1/memory/${id}`, { method: 'DELETE' });
      setMemoryItems((prev) => prev.filter((m) => m.id !== id));
      addToast('Rule / note removed from memory.', 'info');
    } catch (err) {
      console.error('Memory delete error:', err);
    }
  };

  const handleTogglePermission = async (connectionId: string, permissionKey: string) => {
    try {
      await fetch(`/api/v1/connections/${connectionId}/toggle-permission`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ permissionKey }),
      });
      addToast('Tool permission updated.', 'info');
      fetchData();
    } catch (err) {
      console.error('Permission toggle error:', err);
    }
  };

  const handleOpenAuth = (mode: 'signin' | 'signup') => {
    setAuthModalMode(mode);
    setIsAuthModalOpen(true);
  };

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    addToast(`Signed in as ${user.name} (${user.role})`, 'success');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    addToast('Signed out of KIVO.', 'info');
  };

  const pendingApprovalsCount = approvals.filter((a) => a.status === 'pending').length;
  const launchProgress =
    outcomes.find((o) => o.id === 'outcome-launch')?.progress || 82;

  return (
    <div id="kivo-app-root" className="min-h-screen bg-[#F8F5F0] text-[#0F172A] flex flex-col antialiased overflow-x-hidden">
      {/* Toast Notification Container */}
      <div className="fixed bottom-5 left-4 right-4 z-[70] flex flex-col gap-2 pointer-events-none sm:left-auto sm:right-5 sm:w-full sm:max-w-sm">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`pointer-events-auto flex items-center justify-between gap-3 p-4 rounded-2xl shadow-xl border text-xs font-bold animate-fade-in ${
              t.type === 'success'
                ? 'bg-[#0F172A] text-white border-[#E8B923]'
                : t.type === 'error'
                ? 'bg-[#C45C26] text-white border-white/20'
                : 'bg-[#FFFFFF] text-[#0F172A] border-[#E7E0D5]'
            }`}
          >
            <div className="flex items-center gap-2.5">
              {t.type === 'success' ? (
                <Check size={16} className="text-[#E8B923] shrink-0" />
              ) : t.type === 'error' ? (
                <AlertTriangle size={16} className="text-white shrink-0" />
              ) : (
                <Info size={16} className="text-[#E8B923] shrink-0" />
              )}
              <span className="leading-snug">{t.message}</span>
            </div>
            <button
              onClick={() => setToasts((prev) => prev.filter((item) => item.id !== t.id))}
              className="opacity-70 hover:opacity-100 p-0.5 cursor-pointer"
            >
              <X size={14} />
            </button>
          </div>
        ))}
      </div>

      {/* Top Navbar */}
      <Navbar
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        pendingApprovalsCount={pendingApprovalsCount}
        onResetScenario={handleResetScenario}
        onOpenNewOutcome={() => setIsNewOutcomeModalOpen(true)}
        currentUser={currentUser}
        usersList={users}
        onOpenAuth={handleOpenAuth}
        onSwitchUser={handleLogin}
        onLogout={handleLogout}
        aomiOpen={aomiOpen}
        onToggleAomi={() => setAomiOpen((open) => !open)}
      />

      <div className="flex flex-1 min-w-0 w-full items-stretch">
      <div className="flex min-w-0 flex-1 flex-col">
      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* VIEW ROUTING */}

        {/* HOME / BRIEF VIEW */}
        {currentTab === 'home' && (
          <div className="space-y-6 animate-fade-in">
            {/* Flagship Demo Walkthrough Hero Bar - 4 steps and Approve & Finish Goal button */}
            <FlagshipDemoStepper
              currentStepIndex={demoStepIndex}
              onSelectStep={(s) => {
                setDemoStepIndex(s);
                if (s === 4) {
                  setCurrentTab('approvals');
                  addToast('Showing Step 4: Human OK Required.', 'info');
                } else if (s === 1 || s === 2) {
                  setCurrentTab('outcomes');
                  addToast(`Showing Step ${s}: Goal Planning & Gates.`, 'info');
                } else if (s === 3) {
                  setCurrentTab('activity');
                  addToast('Showing Step 3: Verified Work & Receipts.', 'info');
                }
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

            {dailyBrief && (
              <DailyBriefCard
                brief={dailyBrief}
                onOpenApproval={() => {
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
              onOpenNewOutcomeModal={() => setIsNewOutcomeModalOpen(true)}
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

        {/* OUTCOMES / GOALS VIEW */}
        {currentTab === 'outcomes' && (
          <div className="space-y-6 animate-fade-in">
            {/* Command Bar for new goals */}
            <CommandBar
              onSubmitOutcome={handleGiveOutcome}
              isLoading={isPlanningLoading}
            />

            {/* Active Goals Grid / Overview */}
            <div className="flex items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0F172A] tracking-tight">
                  Active Goals
                </h1>
                <p className="text-sm text-[#0F172A]/75 mt-1">
                  High-level company outcomes being planned, gated, and executed by KIVO.
                </p>
              </div>

              <button
                onClick={() => setIsNewOutcomeModalOpen(true)}
                className="h-11 flex items-center gap-2 px-5 text-sm font-bold bg-[#E8B923] hover:bg-[#D4A618] text-[#0F172A] rounded-xl transition-all shadow-xs active:scale-95 cursor-pointer whitespace-nowrap"
              >
                <span>+ Plan New Goal</span>
              </button>
            </div>

            {/* Outcome Switcher if multiple */}
            {outcomes.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
                <span className="font-bold text-[#0F172A]/60 uppercase tracking-wider shrink-0 mr-1">
                  Select Goal:
                </span>
                {outcomes.map((o) => (
                  <button
                    key={o.id}
                    onClick={() => setSelectedOutcomeId(o.id)}
                    className={`px-4 py-2.5 rounded-xl font-bold whitespace-nowrap transition-all border cursor-pointer ${
                      selectedOutcomeId === o.id
                        ? 'bg-[#0F172A] text-white border-transparent shadow-xs'
                        : 'bg-[#FFFFFF] text-[#0F172A] border-[#E7E0D5] hover:bg-[#F8F5F0]'
                    }`}
                  >
                    {o.title}
                  </button>
                ))}
              </div>
            )}

            {selectedOutcome ? (
              <OutcomeDetailView
                outcome={selectedOutcome}
                onExecuteStep={handleExecuteStep}
                onRunAutonomous={handleRunAutonomous}
                onInspectEvidence={(ev) => setActiveEvidence(ev)}
                onOpenWhy={(step) => setActiveWhyStep(step)}
                onTriggerApproval={() => {
                  setCurrentTab('approvals');
                }}
                onResetScenario={handleResetScenario}
                isRunningAutonomous={isRunningAutonomous}
              />
            ) : (
              <div className="p-12 bg-[#FFFFFF] rounded-3xl border border-[#E7E0D5] text-center space-y-4 shadow-xs">
                <h3 className="text-xl font-bold text-[#0F172A]">No goals planned yet.</h3>
                <p className="text-sm text-[#0F172A]/70">Enter a goal prompt above to get started.</p>
              </div>
            )}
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
            onOpenNewGoalModal={() => setIsNewOutcomeModalOpen(true)}
          />
        )}

        {/* ACTIVITY TIMELINE VIEW */}
        {currentTab === 'activity' && (
          <div className="max-w-5xl mx-auto space-y-4 animate-fade-in">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#0F172A] text-white">
                  Activity Receipts
                </span>
                <span className="text-xs text-[#0F172A]/60 font-semibold">
                  Proof & History
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0F172A] tracking-tight mt-1">
                KIVO Activity & Proof Timeline
              </h1>
              <p className="text-sm sm:text-base text-[#0F172A]/75 leading-relaxed font-normal">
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
            onDeleteMemory={handleDeleteMemory}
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

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLogin={handleLogin}
        initialMode={authModalMode}
        usersList={users}
      />

      {/* Footer - Quieter and only shown on Home screen as requested */}
      {currentTab === 'home' && (
        <footer className="mt-12 py-6 border-t border-[#E7E0D5] text-center text-xs text-[#0F172A]/50 bg-[#F8F5F0]">
          <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 font-semibold text-[#0F172A]/70">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E8B923]" />
              <span>KIVO • Goal Execution Engine</span>
            </div>
            <p className="text-[#0F172A]/40 text-xs">
              Tell KIVO the goal. It helps you brainstorm, validate, and execute.
            </p>
          </div>
        </footer>
      )}
      </div>
      <AskAomiPanel open={aomiOpen} onClose={() => setAomiOpen(false)} />
      </div>
    </div>
  );
}
