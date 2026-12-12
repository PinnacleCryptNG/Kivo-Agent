export type Priority = 'low' | 'normal' | 'high' | 'urgent';
export type OutcomeStatus = 'planned' | 'in_progress' | 'waiting_approval' | 'completed' | 'blocked';
export type ActionPermissionLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
export type StepStatus = 'pending' | 'running' | 'completed' | 'waiting_approval' | 'failed' | 'rejected';
export type SupportedTool = 'github' | 'discord' | 'notion' | 'x' | 'calendar' | 'system';

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string;
  usualResponsibility: string;
  toolsUsed: string[];
}

export interface Connection {
  id: string;
  provider: 'github' | 'discord' | 'notion' | 'x' | 'calendar';
  name: string;
  account: string;
  status: 'connected' | 'syncing' | 'error' | 'disconnected';
  permissions: {
    read: boolean;
    draft: boolean;
    create: boolean;
    publishWithoutApproval: boolean;
    delete: boolean;
    financial: boolean;
  };
  lastSyncedAt: string;
  stats: {
    itemsIndexed: number;
    activeChannelsOrRepos: string;
    pendingActions: number;
  };
}

export interface EvidenceReceipt {
  id: string;
  action: string;
  tool: SupportedTool;
  referenceId: string;
  timestamp: string;
  verified: boolean;
  summary: string;
  rawPayload: Record<string, any>;
  verificationProof: {
    method: string;
    checkedAt: string;
    status: 'VERIFIED' | 'UNVERIFIED' | 'FAILED';
    details: string;
  };
}

export interface WorkStep {
  id: string;
  title: string;
  description: string;
  tool: SupportedTool;
  assignee?: User;
  permissionLevel: ActionPermissionLevel;
  approvalRequired: boolean;
  approvalId?: string;
  status: StepStatus;
  evidence?: EvidenceReceipt;
  dependencies?: string[]; // IDs of preceding steps
  completionTest: string;
  whyReasoning?: string;
  durationMs?: number;
  logOutput?: string[];
  executionResult?: {
    outputSummary: string;
    data?: any;
  };
}

export interface Outcome {
  id: string;
  title: string;
  description: string;
  goal: string;
  status: OutcomeStatus;
  priority: Priority;
  deadline: string;
  progress: number;
  createdAt: string;
  updatedAt: string;
  ownerName: string;
  team: string[];
  readinessSummary: {
    readyCount: number;
    needsWorkCount: number;
    waitingCount: number;
    readyItems: string[];
    needsWorkItems: string[];
    waitingItems: string[];
  };
  steps: WorkStep[];
  blockedReason?: string;
  finalReport?: {
    completedAt: string;
    summary: string;
    achievedGoals: string[];
    timeSavedHours: number;
    totalEvidenceCount: number;
    verifiedRate: string;
  };
}

export interface TaskItem {
  id: string;
  outcomeId?: string;
  outcomeTitle?: string;
  title: string;
  description: string;
  assignee: User;
  tool: SupportedTool;
  status: 'todo' | 'in_progress' | 'review' | 'done' | 'blocked';
  priority: Priority;
  deadline: string;
  source: string;
  evidenceReceiptId?: string;
  createdAt: string;
}

export interface ApprovalRequest {
  id: string;
  outcomeId: string;
  outcomeTitle: string;
  stepId: string;
  actionType: string;
  title: string;
  summary: string;
  tool: SupportedTool;
  riskLevel: 'MEDIUM' | 'HIGH' | 'CRITICAL';
  why: string;
  source: string;
  actionPayload: {
    channelOrRepo?: string;
    target?: string;
    content: string;
    metadata?: Record<string, any>;
  };
  status: 'pending' | 'approved' | 'rejected' | 'edited';
  requestedAt: string;
  resolvedAt?: string;
  resolvedBy?: string;
}

export interface AgentRunLog {
  id: string;
  outcomeId: string;
  timestamp: string;
  stepTitle: string;
  action: string;
  tool: SupportedTool;
  status: 'running' | 'success' | 'warning' | 'error' | 'approval_needed';
  details: string;
  evidenceId?: string;
  durationMs?: number;
}

export interface TeamMemory {
  id: string;
  category: 'fact' | 'decision' | 'preference' | 'history' | 'rule';
  title: string;
  detail: string;
  source: string;
  owner?: string;
  confidence: 'HIGH' | 'MEDIUM' | 'LOW';
  createdAt: string;
  enforcedByAgent: boolean;
}

export interface DailyBrief {
  greeting: string;
  date: string;
  headline: string;
  atRiskOutcomes: number;
  tasksWaiting: number;
  pendingApprovals: number;
  activeWorkProgress: number;
  topOutcome: {
    id: string;
    title: string;
    progress: number;
    deadline: string;
    status: string;
  };
  urgentActionRequired?: {
    approvalId: string;
    title: string;
    tool: string;
  };
  recentlyCompleted: string[];
  executiveSummary?: string;
  pendingApprovalCount?: number;
  readinessScore?: {
    readyCount: number;
    needsWorkCount: number;
    waitingCount: number;
    readyItems?: string[];
    needsWorkItems?: string[];
    waitingItems?: string[];
  };
}
