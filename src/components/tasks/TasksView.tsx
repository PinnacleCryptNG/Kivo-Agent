import React, { useState } from 'react';
import { TaskItem, User } from '../../types';
import { ToolBadge } from '../common/ToolBadge';
import {
  Plus,
  CheckCircle2,
  CheckSquare,
} from 'lucide-react';

interface TasksViewProps {
  tasks: TaskItem[];
  users: User[];
  onUpdateTaskStatus: (taskId: string, status: TaskItem['status']) => Promise<void>;
  onCreateTask: (task: Partial<TaskItem>) => Promise<void>;
}

export const TasksView: React.FC<TasksViewProps> = ({
  tasks,
  users,
  onUpdateTaskStatus,
  onCreateTask,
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
            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#2BB673]/15 text-[#1D7E4E]">
              Team Tasks
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-heading text-[#1A2332] tracking-tight mt-1">
            Tasks KIVO gave the team
          </h1>
          <p className="text-sm sm:text-base text-[#1A2332]/75 leading-relaxed">
            KIVO finds the work that still needs to be done and gives clear tasks to people.
          </p>
        </div>

        {/* Dropdown and + New Task button on the same clean horizontal row */}
        <div className="flex items-center gap-3 self-start sm:self-auto shrink-0">
          <select
            value={filterAssignee}
            onChange={(e) => setFilterAssignee(e.target.value)}
            className="h-10 px-3.5 text-xs sm:text-sm font-semibold bg-[#FFFFFF] border border-[#E8E0D5] rounded-xl text-[#1A2332] focus:outline-none cursor-pointer shadow-xs"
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
            className="h-10 flex items-center gap-2 px-4 text-xs sm:text-sm font-bold bg-[#2BB673] hover:bg-[#249E63] text-[#1A2332] rounded-xl transition-all shadow-xs active:scale-95 cursor-pointer whitespace-nowrap"
          >
            <Plus size={16} />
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
                className="bg-[#FFFFFF] border border-[#E8E0D5] hover:border-[#2BB673]/60 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all"
              >
                <div className="flex items-start gap-4 flex-1">
                  <button
                    id={`toggle-task-status-${task.id}`}
                    onClick={() =>
                      onUpdateTaskStatus(task.id, isDone ? 'todo' : 'done')
                    }
                    className={`w-7 h-7 rounded-xl border flex items-center justify-center shrink-0 mt-0.5 transition-colors cursor-pointer ${
                      isDone
                        ? 'bg-[#2BB673] border-[#2BB673] text-[#1A2332]'
                        : 'border-[#E8E0D5] hover:border-[#2BB673] text-transparent hover:text-[#2BB673]'
                    }`}
                  >
                    <CheckCircle2 size={18} />
                  </button>

                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center flex-wrap gap-2">
                      <h3
                        className={`font-bold text-base sm:text-lg leading-snug ${
                          isDone
                            ? 'line-through text-[#1A2332]/40'
                            : 'text-[#1A2332]'
                        }`}
                      >
                        {task.title}
                      </h3>
                      <ToolBadge tool={task.tool} size="sm" />
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                          task.priority === 'urgent' || task.priority === 'high'
                            ? 'bg-[#B33A3A]/15 text-[#B33A3A]'
                            : 'bg-[#F5EDE3] text-[#1A2332]/70'
                        }`}
                      >
                        {task.priority === 'urgent' ? 'Urgent' : task.priority === 'high' ? 'High' : 'Normal'}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#1A2332]/75 leading-relaxed">
                      {task.description}
                    </p>

                    <div className="flex items-center flex-wrap gap-3 pt-1 text-xs text-[#1A2332]/60">
                      <div className="flex items-center gap-1.5 font-semibold text-[#1A2332]">
                        <img
                          src={task.assignee?.avatar}
                          alt={task.assignee?.name}
                          className="w-5 h-5 rounded-full object-cover"
                        />
                        <span>{task.assignee?.name}</span>
                      </div>

                      <span>•</span>
                      <span>Due: {task.deadline}</span>
                      <span>•</span>
                      <span className="text-[#1A2332]/50">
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
                    className={`px-4 py-2 text-xs sm:text-sm font-bold border rounded-xl focus:outline-none cursor-pointer ${
                      isDone
                        ? 'bg-[#2BB673]/15 text-[#1D7E4E] border-[#2BB673]/30'
                        : task.status === 'in_progress'
                        ? 'bg-[#E8B923]/15 text-[#916705] border-[#E8B923]/30'
                        : 'bg-[#F5EDE3] text-[#1A2332] border-[#E8E0D5]'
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
          <div className="p-10 sm:p-12 bg-[#FFFFFF] rounded-3xl border border-[#E8E0D5] text-center space-y-4 shadow-xs">
            <div className="w-16 h-16 rounded-3xl bg-[#2BB673]/15 text-[#2BB673] flex items-center justify-center mx-auto shadow-2xs">
              <CheckSquare size={36} />
            </div>
            <div className="space-y-1 max-w-md mx-auto">
              <h3 className="font-heading text-xl sm:text-2xl text-[#1A2332]">
                No tasks yet.
              </h3>
              <p className="text-sm text-[#1A2332]/70 leading-relaxed">
                Give KIVO a goal and it will create them.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Modal for manual task creation */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-[#FFFFFF] border border-[#E8E0D5] rounded-3xl p-6 sm:p-7 w-full max-w-lg shadow-2xl space-y-4">
            <h3 className="font-heading text-xl text-[#1A2332]">
              Create New Task
            </h3>
            <form onSubmit={handleCreate} className="space-y-3.5 text-xs">
              <div>
                <label className="font-bold text-[#1A2332] block mb-1">
                  Task Title
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Test smart contract constructor arguments"
                  className="w-full p-3 bg-[#FDF9F3] border border-[#E8E0D5] rounded-xl text-sm font-medium text-[#1A2332] focus:outline-none focus:border-[#2BB673]"
                />
              </div>

              <div>
                <label className="font-bold text-[#1A2332] block mb-1">
                  What needs to be done?
                </label>
                <textarea
                  rows={3}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Explain requirements clearly..."
                  className="w-full p-3 bg-[#FDF9F3] border border-[#E8E0D5] rounded-xl text-sm font-medium text-[#1A2332] focus:outline-none focus:border-[#2BB673]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-[#1A2332] block mb-1">
                    Assignee
                  </label>
                  <select
                    value={newAssigneeId}
                    onChange={(e) => setNewAssigneeId(e.target.value)}
                    className="w-full p-2.5 bg-[#FDF9F3] border border-[#E8E0D5] rounded-xl text-xs font-semibold text-[#1A2332]"
                  >
                    {users.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.name} ({u.role})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-bold text-[#1A2332] block mb-1">
                    Tool
                  </label>
                  <select
                    value={newTool}
                    onChange={(e) => setNewTool(e.target.value)}
                    className="w-full p-2.5 bg-[#FDF9F3] border border-[#E8E0D5] rounded-xl text-xs font-semibold text-[#1A2332]"
                  >
                    <option value="github">GitHub</option>
                    <option value="discord">Discord</option>
                    <option value="notion">Notion</option>
                    <option value="x">X</option>
                    <option value="calendar">Calendar</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2.5 pt-3">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-3 py-2 text-xs font-semibold text-[#1A2332]/60 hover:text-[#1A2332] transition-colors cursor-pointer bg-transparent border-0"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 font-bold text-xs bg-[#2BB673] hover:bg-[#249E63] text-[#1A2332] rounded-xl cursor-pointer shadow-xs"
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
