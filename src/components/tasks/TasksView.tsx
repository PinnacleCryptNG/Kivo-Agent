import React, { useState } from 'react';
import { TaskItem, User } from '../../types';
import { ToolBadge } from '../common/ToolBadge';
import {
  Plus,
  CheckCircle2,
  CheckSquare,
  Sparkles,
} from 'lucide-react';

interface TasksViewProps {
  tasks: TaskItem[];
  users: User[];
  onUpdateTaskStatus: (taskId: string, status: TaskItem['status']) => Promise<void>;
  onCreateTask: (task: Partial<TaskItem>) => Promise<void>;
  onOpenNewGoalModal?: () => void;
}

export const TasksView: React.FC<TasksViewProps> = ({
  tasks,
  users,
  onUpdateTaskStatus,
  onCreateTask,
  onOpenNewGoalModal,
}) => {
  const [filterAssignee, setFilterAssignee] = useState<string>('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newAssigneeId, setNewAssigneeId] = useState(users[0]?.id || '');
  const [newTool, setNewTool] = useState<any>('github');

  const filteredTasks = tasks.filter((t) => {
    if (filterAssignee === 'all') return true;
    return t.assignee?.id === filterAssignee || t.assignee?.name === filterAssignee;
  });

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    await onCreateTask({
      title: newTitle.trim(),
      description: newDesc.trim(),
      assignee: users.find((u) => u.id === newAssigneeId) || users[0],
      tool: newTool,
      priority: 'normal',
      deadline: 'This Sprint',
    });
    setNewTitle('');
    setNewDesc('');
    setShowCreateModal(false);
  };

  return (
    <div id="tasks-view-container" className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      {/* Header with clean aligned row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#0F172A] text-white">
              Delegation
            </span>
            <span className="text-xs font-semibold text-[#0F172A]/60">
              Workspace Tasks
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0F172A] tracking-tight mt-1">
            Tasks KIVO gave the team
          </h1>
          <p className="text-sm sm:text-base text-[#0F172A]/75 leading-relaxed">
            KIVO finds the work that still needs to be done and gives clear tasks to people.
          </p>
        </div>

        {/* Dropdown and + New Task button with matching heights */}
        <div className="flex items-center gap-3 self-start sm:self-auto shrink-0">
          <select
            value={filterAssignee}
            onChange={(e) => setFilterAssignee(e.target.value)}
            className="h-11 px-4 text-xs sm:text-sm font-semibold bg-[#FFFFFF] border border-[#E7E0D5] rounded-xl text-[#0F172A] focus:outline-none focus:border-[#C9A227] cursor-pointer shadow-xs"
          >
            <option value="all">Everyone</option>
            {users.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name} ({u.role})
              </option>
            ))}
          </select>

          <button
            id="open-create-task-btn"
            onClick={() => setShowCreateModal(true)}
            className="h-11 flex items-center gap-2 px-5 text-xs sm:text-sm font-bold bg-[#C9A227] hover:bg-[#B8921F] text-[#0F172A] rounded-xl transition-all shadow-xs active:scale-95 cursor-pointer whitespace-nowrap"
          >
            <Plus size={18} />
            <span>New Task</span>
          </button>
        </div>
      </div>

      {/* Task Cards */}
      <div className="space-y-3">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => {
            const isDone = task.status === 'done';

            return (
              <div
                key={task.id}
                id={`task-item-${task.id}`}
                className="bg-[#FFFFFF] border border-[#E7E0D5] hover:border-[#C9A227]/70 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all"
              >
                <div className="flex items-start gap-4 flex-1">
                  <button
                    id={`toggle-task-status-${task.id}`}
                    onClick={() =>
                      onUpdateTaskStatus(task.id, isDone ? 'todo' : 'done')
                    }
                    className={`w-7 h-7 rounded-xl border flex items-center justify-center shrink-0 mt-0.5 transition-colors cursor-pointer active:scale-95 ${
                      isDone
                        ? 'bg-[#2A9D8F] border-[#2A9D8F] text-white'
                        : 'border-[#E7E0D5] hover:border-[#2A9D8F] text-transparent hover:text-[#2A9D8F]'
                    }`}
                  >
                    <CheckCircle2 size={18} />
                  </button>

                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center flex-wrap gap-2">
                      <h3
                        className={`font-bold text-base sm:text-lg leading-snug ${
                          isDone
                            ? 'line-through text-[#0F172A]/40'
                            : 'text-[#0F172A]'
                        }`}
                      >
                        {task.title}
                      </h3>
                      <ToolBadge tool={task.tool} size="sm" />
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                          task.priority === 'urgent' || task.priority === 'high'
                            ? 'bg-[#C45C26]/15 text-[#C45C26]'
                            : 'bg-[#F8F5F0] text-[#0F172A]/70 border border-[#E7E0D5]'
                        }`}
                      >
                        {task.priority === 'urgent' ? 'Urgent' : task.priority === 'high' ? 'High' : 'Normal'}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#0F172A]/75 leading-relaxed font-normal">
                      {task.description}
                    </p>

                    <div className="flex items-center flex-wrap gap-3 pt-1 text-xs text-[#0F172A]/60">
                      <div className="flex items-center gap-1.5 font-semibold text-[#0F172A]">
                        <span className="w-5 h-5 rounded-full bg-[#E7E0D5] flex items-center justify-center text-[10px] font-bold text-[#0F172A]">
                          {task.assignee?.name?.charAt(0) || 'U'}
                        </span>
                        <span>{task.assignee?.name}</span>
                      </div>

                      <span>•</span>
                      <span>Due: {task.deadline}</span>
                      <span>•</span>
                      <span className="text-[#0F172A]/50">
                        Source: {task.source}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Status Select */}
                <div className="shrink-0 self-end sm:self-center">
                  <select
                    value={task.status}
                    onChange={(e) =>
                      onUpdateTaskStatus(task.id, e.target.value as any)
                    }
                    className={`px-4 py-2.5 text-xs sm:text-sm font-bold border rounded-xl focus:outline-none cursor-pointer ${
                      isDone
                        ? 'bg-[#2A9D8F]/15 text-[#2A9D8F] border-[#2A9D8F]/30'
                        : task.status === 'in_progress'
                        ? 'bg-[#C9A227]/15 text-[#0F172A] border-[#C9A227]/30'
                        : 'bg-[#F8F5F0] text-[#0F172A] border-[#E7E0D5]'
                    }`}
                  >
                    <option value="todo">To Do</option>
                    <option value="in_progress">In Progress</option>
                    <option value="review">In Review</option>
                    <option value="done">Completed ✓</option>
                  </select>
                </div>
              </div>
            );
          })
        ) : (
          <div className="p-12 sm:p-16 bg-[#FFFFFF] rounded-3xl border border-[#E7E0D5] text-center space-y-5 shadow-xs">
            <div className="w-16 h-16 rounded-3xl bg-[#F8F5F0] border border-[#E7E0D5] text-[#0F172A] flex items-center justify-center mx-auto shadow-2xs">
              <CheckSquare size={32} className="text-[#C9A227]" />
            </div>
            <div className="space-y-1.5 max-w-md mx-auto">
              <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-[#0F172A]">
                No tasks yet.
              </h3>
              <p className="text-sm text-[#0F172A]/70 leading-relaxed font-normal">
                Give KIVO a goal and it will break down the required steps and delegate team tasks automatically.
              </p>
            </div>
            {onOpenNewGoalModal && (
              <div className="pt-2">
                <button
                  onClick={onOpenNewGoalModal}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#C9A227] hover:bg-[#B8921F] text-[#0F172A] font-bold text-sm rounded-xl transition-all shadow-xs active:scale-95 cursor-pointer"
                >
                  <Sparkles size={16} />
                  <span>Give KIVO a Goal</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Modal for manual task creation */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-[#FFFFFF] border border-[#E7E0D5] rounded-3xl p-7 w-full max-w-lg shadow-2xl space-y-5">
            <h3 className="font-heading font-extrabold text-xl text-[#0F172A]">
              Create New Task
            </h3>
            <form onSubmit={handleCreate} className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-[#0F172A] block mb-1.5">
                  Task Title
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Test smart contract constructor arguments"
                  className="w-full p-3.5 bg-[#F8F5F0] border border-[#E7E0D5] rounded-xl text-sm font-medium text-[#0F172A] focus:outline-none focus:border-[#C9A227] focus:bg-[#FFFFFF] transition-all"
                />
              </div>

              <div>
                <label className="font-bold text-[#0F172A] block mb-1.5">
                  What needs to be done?
                </label>
                <textarea
                  rows={3}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Explain requirements clearly..."
                  className="w-full p-3.5 bg-[#F8F5F0] border border-[#E7E0D5] rounded-xl text-sm font-medium text-[#0F172A] focus:outline-none focus:border-[#C9A227] focus:bg-[#FFFFFF] transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label className="font-bold text-[#0F172A] block mb-1.5">
                    Assignee
                  </label>
                  <select
                    value={newAssigneeId}
                    onChange={(e) => setNewAssigneeId(e.target.value)}
                    className="w-full p-3 bg-[#F8F5F0] border border-[#E7E0D5] rounded-xl text-xs font-semibold text-[#0F172A] focus:outline-none focus:border-[#C9A227]"
                  >
                    {users.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.name} ({u.role})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-bold text-[#0F172A] block mb-1.5">
                    Tool
                  </label>
                  <select
                    value={newTool}
                    onChange={(e) => setNewTool(e.target.value)}
                    className="w-full p-3 bg-[#F8F5F0] border border-[#E7E0D5] rounded-xl text-xs font-semibold text-[#0F172A] focus:outline-none focus:border-[#C9A227]"
                  >
                    <option value="github">GitHub</option>
                    <option value="discord">Discord</option>
                    <option value="notion">Notion</option>
                    <option value="x">X</option>
                    <option value="calendar">Calendar</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end items-center gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2.5 text-xs font-semibold text-[#0F172A]/60 hover:text-[#0F172A] transition-colors cursor-pointer bg-transparent border-0"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 font-bold text-xs bg-[#C9A227] hover:bg-[#B8921F] text-[#0F172A] rounded-xl cursor-pointer shadow-xs active:scale-95 transition-all"
                >
                  Create Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
