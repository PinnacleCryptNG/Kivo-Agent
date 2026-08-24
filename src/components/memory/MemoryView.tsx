import React, { useState } from 'react';
import { TeamMemory } from '../../types';
import {
  BrainCircuit,
  Shield,
  BookOpen,
  CheckCircle2,
  Plus,
  Sparkles,
  Search,
  Trash2,
  FileText,
  UserCheck,
  Compass,
} from 'lucide-react';

interface MemoryViewProps {
  memoryItems: TeamMemory[];
  onAddMemory: (memory: Partial<TeamMemory>) => Promise<void>;
  onDeleteMemory?: (id: string) => Promise<void>;
}

export const MemoryView: React.FC<MemoryViewProps> = ({
  memoryItems,
  onAddMemory,
  onDeleteMemory,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [quickTitle, setQuickTitle] = useState('');
  const [quickDetail, setQuickDetail] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newDetail, setNewDetail] = useState('');
  const [newCategory, setNewCategory] = useState<TeamMemory['category']>('rule');
  const [newOwner, setNewOwner] = useState('Maya Lin');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = [
    { id: 'all', label: 'All Knowledge' },
    { id: 'rule', label: 'Rules & Safeguards' },
    { id: 'fact', label: 'Team Roles' },
    { id: 'decision', label: 'Past Decisions' },
    { id: 'preference', label: 'Preferences' },
  ];

  const filteredItems = memoryItems.filter((item) => {
    const matchesCategory =
      selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch =
      searchQuery.trim() === '' ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.detail.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.owner?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleModalAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDetail.trim() || isSubmitting) return;
    setIsSubmitting(true);
    try {
      await onAddMemory({
        title: newTitle.trim(),
        detail: newDetail.trim(),
        category: newCategory,
        owner: newOwner,
        confidence: 'HIGH',
      });
      setNewTitle('');
      setNewDetail('');
      setShowAddModal(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleQuickAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickTitle.trim() || isSubmitting) return;
    setIsSubmitting(true);
    try {
      await onAddMemory({
        title: quickTitle.trim(),
        detail: quickDetail.trim() || quickTitle.trim(),
        category: 'rule',
        owner: 'Maya Lin',
        confidence: 'HIGH',
      });
      setQuickTitle('');
      setQuickDetail('');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getCategoryBadge = (category: TeamMemory['category']) => {
    switch (category) {
      case 'rule':
        return (
          <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#B33A3A]/15 text-[#B33A3A] border border-[#B33A3A]/25 flex items-center gap-1">
            <Shield size={11} /> Enforced Rule
          </span>
        );
      case 'fact':
        return (
          <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#2BB673]/15 text-[#1D7E4E] border border-[#2BB673]/25 flex items-center gap-1">
            <UserCheck size={11} /> Team Fact
          </span>
        );
      case 'decision':
        return (
          <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#E8B923]/20 text-[#916705] border border-[#E8B923]/30 flex items-center gap-1">
            <BookOpen size={11} /> Project Decision
          </span>
        );
      case 'preference':
      default:
        return (
          <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#F5EDE3] text-[#1A2332]/80 border border-[#E8E0D5] flex items-center gap-1">
            <Sparkles size={11} /> Preference
          </span>
        );
    }
  };

  return (
    <div id="memory-view-container" className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#2BB673]/15 text-[#1D7E4E]">
              Team Memory
            </span>
            <span className="text-xs text-[#1A2332]/60 font-semibold">
              Rules & Knowledge
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-heading text-[#1A2332] tracking-tight mt-1">
            Team Knowledge & Rules
          </h1>
          <p className="text-sm sm:text-base text-[#1A2332]/75 leading-relaxed">
            KIVO uses facts, team roles, and safety rules so it always knows who to assign tasks to and when to ask for your OK.
          </p>
        </div>

        <button
          id="open-add-memory-btn"
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold bg-[#2BB673] hover:bg-[#249E63] text-[#1A2332] rounded-xl transition-all shadow-sm active:scale-95 cursor-pointer self-start sm:self-auto"
        >
          <Plus size={16} />
          <span>Add Rule or Fact</span>
        </button>
      </div>

      {/* Quick Add Note Bar */}
      <div className="bg-[#FFFFFF] border border-[#E8E0D5] rounded-2xl p-4 shadow-xs">
        <form onSubmit={handleQuickAdd} className="flex flex-col sm:flex-row items-center gap-3">
          <div className="flex items-center gap-2 flex-1 w-full">
            <Compass size={20} className="text-[#2BB673] shrink-0" />
            <input
              type="text"
              value={quickTitle}
              onChange={(e) => setQuickTitle(e.target.value)}
              placeholder="Quick add a rule or fact (e.g. 'All external tweets need Maya approval')..."
              className="w-full bg-[#FDF9F3] border border-[#E8E0D5] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#1A2332] placeholder-[#1A2332]/40 focus:outline-none focus:border-[#2BB673]"
            />
          </div>
          <button
            type="submit"
            disabled={!quickTitle.trim() || isSubmitting}
            className="w-full sm:w-auto px-5 py-2.5 bg-[#1A2332] hover:bg-[#2C3B4E] disabled:opacity-40 text-white text-xs font-bold rounded-xl transition-all shadow-xs cursor-pointer flex items-center justify-center gap-1.5 shrink-0"
          >
            <Plus size={14} />
            <span>Save Note</span>
          </button>
        </form>
      </div>

      {/* Search and Category Filter Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs sm:text-sm font-semibold">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCategory(c.id)}
              className={`px-4 py-2 rounded-xl whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === c.id
                  ? 'bg-[#1A2332] text-white shadow-sm'
                  : 'bg-[#F5EDE3] hover:bg-[#E8E0D5] text-[#1A2332]/80'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Search Box */}
        <div className="relative w-full sm:w-64">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#1A2332]/40" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search rules & facts..."
            className="w-full pl-9 pr-3 py-2 bg-[#FFFFFF] border border-[#E8E0D5] rounded-xl text-xs text-[#1A2332] placeholder-[#1A2332]/40 focus:outline-none focus:border-[#2BB673]"
          />
        </div>
      </div>

      {/* Memory Cards Grid */}
      {filteredItems.length === 0 ? (
        <div className="bg-[#FFFFFF] border border-[#E8E0D5] rounded-3xl p-10 text-center space-y-3">
          <FileText size={32} className="mx-auto text-[#1A2332]/30" />
          <h3 className="font-bold text-[#1A2332] text-base">No memory items found</h3>
          <p className="text-xs text-[#1A2332]/60">
            {searchQuery ? 'Try clearing your search query.' : 'Add your first rule or fact to teach KIVO.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              id={`memory-card-${item.id}`}
              className="bg-[#FFFFFF] border border-[#E8E0D5] hover:border-[#2BB673]/60 rounded-3xl p-5 sm:p-6 shadow-sm space-y-3.5 flex flex-col justify-between transition-all group"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  {getCategoryBadge(item.category)}
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold text-[#1A2332]/50">
                      Confidence: {item.confidence}
                    </span>
                    {onDeleteMemory && (
                      <button
                        onClick={() => onDeleteMemory(item.id)}
                        className="opacity-0 group-hover:opacity-100 p-1 text-[#1A2332]/40 hover:text-[#B33A3A] transition-all cursor-pointer"
                        title="Delete rule"
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                </div>

                <h3 className="font-bold text-[#1A2332] text-base sm:text-lg leading-snug">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#1A2332]/75 leading-relaxed">
                  {item.detail}
                </p>
              </div>

              <div className="pt-3 border-t border-[#E8E0D5] flex items-center justify-between text-xs text-[#1A2332]/60">
                <div className="flex items-center gap-1 font-semibold text-[#1A2332]">
                  <span>Owner: </span>
                  <span>{item.owner || 'Workspace'}</span>
                </div>
                <span className="truncate max-w-[200px] text-[#1A2332]/50">
                  Source: {item.source}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Memory Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-[#FFFFFF] border border-[#E8E0D5] rounded-3xl p-6 sm:p-7 w-full max-w-lg shadow-2xl space-y-4">
            <h3 className="font-heading text-xl text-[#1A2332]">
              Add Knowledge or Safety Rule
            </h3>
            <form onSubmit={handleModalAdd} className="space-y-3.5 text-xs">
              <div>
                <label className="font-bold text-[#1A2332] block mb-1">
                  Type of Knowledge
                </label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as any)}
                  className="w-full p-3 bg-[#FDF9F3] border border-[#E8E0D5] rounded-xl text-xs font-semibold text-[#1A2332]"
                >
                  <option value="rule">Security / Approval Rule</option>
                  <option value="fact">Team Responsibility Fact</option>
                  <option value="decision">Project Decision</option>
                  <option value="preference">Workflow Preference</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-[#1A2332] block mb-1">
                  Title
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Public announcements must be approved by Maya"
                  className="w-full p-3 bg-[#FDF9F3] border border-[#E8E0D5] rounded-xl text-sm font-medium text-[#1A2332] focus:outline-none focus:border-[#2BB673]"
                />
              </div>

              <div>
                <label className="font-bold text-[#1A2332] block mb-1">
                  Explanation
                </label>
                <textarea
                  rows={3}
                  required
                  value={newDetail}
                  onChange={(e) => setNewDetail(e.target.value)}
                  placeholder="Explain what KIVO should know or enforce..."
                  className="w-full p-3 bg-[#FDF9F3] border border-[#E8E0D5] rounded-xl text-sm font-medium text-[#1A2332] focus:outline-none focus:border-[#2BB673]"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs font-bold text-[#1A2332]/70 hover:bg-[#F5EDE3] rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2.5 font-bold text-xs bg-[#2BB673] hover:bg-[#249E63] text-[#1A2332] rounded-xl shadow-sm cursor-pointer disabled:opacity-50"
                >
                  Save to Memory
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
