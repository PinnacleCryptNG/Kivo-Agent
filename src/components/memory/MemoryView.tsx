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
          <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#C45C26]/15 text-[#C45C26] border border-[#C45C26]/25 flex items-center gap-1">
            <Shield size={11} /> Enforced Rule
          </span>
        );
      case 'fact':
        return (
          <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#0F172A] text-white flex items-center gap-1">
            <UserCheck size={11} /> Team Fact
          </span>
        );
      case 'decision':
        return (
          <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#C9A227]/20 text-[#0F172A] border border-[#C9A227]/30 flex items-center gap-1 font-bold">
            <BookOpen size={11} /> Decision
          </span>
        );
      case 'preference':
      default:
        return (
          <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#F8F5F0] text-[#0F172A]/80 border border-[#E7E0D5] flex items-center gap-1">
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
            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#0F172A] text-white">
              Team Memory
            </span>
            <span className="text-xs text-[#0F172A]/60 font-semibold">
              Rules & Knowledge
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0F172A] tracking-tight mt-1">
            Team Knowledge & Rules
          </h1>
          <p className="text-sm sm:text-base text-[#0F172A]/75 leading-relaxed font-normal">
            KIVO uses facts, team roles, and safety rules so it always knows who to assign tasks to and when to ask for your OK.
          </p>
        </div>

        <button
          id="open-add-memory-btn"
          onClick={() => setShowAddModal(true)}
          className="h-11 flex items-center gap-2 px-5 text-xs sm:text-sm font-bold bg-[#C9A227] hover:bg-[#B8921F] text-[#0F172A] rounded-xl transition-all shadow-xs active:scale-95 cursor-pointer self-start sm:self-auto"
        >
          <Plus size={18} />
          <span>Add Rule or Fact</span>
        </button>
      </div>

      {/* Quick Add Note Bar */}
      <div className="bg-[#FFFFFF] border border-[#E7E0D5] rounded-2xl p-4 shadow-xs">
        <form onSubmit={handleQuickAdd} className="flex flex-col sm:flex-row items-center gap-3">
          <div className="flex items-center gap-2.5 flex-1 w-full">
            <Compass size={20} className="text-[#C9A227] shrink-0" />
            <input
              type="text"
              value={quickTitle}
              onChange={(e) => setQuickTitle(e.target.value)}
              placeholder="Quick add a rule or fact (e.g. 'All external tweets need Maya approval')..."
              className="w-full bg-[#F8F5F0] border border-[#E7E0D5] rounded-xl px-4 py-2.5 text-xs sm:text-sm font-medium text-[#0F172A] placeholder-[#0F172A]/40 focus:outline-none focus:border-[#C9A227] focus:bg-[#FFFFFF] transition-all"
            />
          </div>
          <button
            type="submit"
            disabled={!quickTitle.trim() || isSubmitting}
            className="w-full sm:w-auto px-5 py-2.5 bg-[#0F172A] hover:bg-[#1E293B] disabled:opacity-40 text-white text-xs font-bold rounded-xl transition-all shadow-xs cursor-pointer flex items-center justify-center gap-1.5 shrink-0 active:scale-95"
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
              className={`px-4 py-2.5 rounded-xl whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === c.id
                  ? 'bg-[#0F172A] text-white shadow-xs'
                  : 'bg-[#FFFFFF] hover:bg-[#F8F5F0] text-[#0F172A]/80 border border-[#E7E0D5]'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Search Box */}
        <div className="relative w-full sm:w-64">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#0F172A]/40" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search rules & facts..."
            className="w-full pl-9 pr-3.5 py-2.5 bg-[#FFFFFF] border border-[#E7E0D5] rounded-xl text-xs text-[#0F172A] placeholder-[#0F172A]/40 focus:outline-none focus:border-[#C9A227]"
          />
        </div>
      </div>

      {/* Memory Cards Grid */}
      {filteredItems.length === 0 ? (
        <div className="bg-[#FFFFFF] border border-[#E7E0D5] rounded-3xl p-12 text-center space-y-3 shadow-xs">
          <FileText size={32} className="mx-auto text-[#0F172A]/30" />
          <h3 className="font-bold text-[#0F172A] text-base">No memory items found</h3>
          <p className="text-xs text-[#0F172A]/60 font-normal">
            {searchQuery ? 'Try clearing your search query.' : 'Add your first rule or fact to teach KIVO.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              id={`memory-card-${item.id}`}
              className="bg-[#FFFFFF] border border-[#E7E0D5] hover:border-[#C9A227]/70 rounded-3xl p-6 shadow-xs space-y-3.5 flex flex-col justify-between transition-all group"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  {getCategoryBadge(item.category)}
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold text-[#0F172A]/50">
                      Confidence: {item.confidence}
                    </span>
                    {onDeleteMemory && (
                      <button
                        onClick={() => onDeleteMemory(item.id)}
                        className="opacity-0 group-hover:opacity-100 p-1 text-[#0F172A]/40 hover:text-[#C45C26] transition-all cursor-pointer"
                        title="Delete rule"
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                </div>

                <h3 className="font-heading font-bold text-[#0F172A] text-base sm:text-lg leading-snug">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#0F172A]/75 leading-relaxed font-normal">
                  {item.detail}
                </p>
              </div>

              <div className="pt-3.5 border-t border-[#E7E0D5] flex items-center justify-between text-xs text-[#0F172A]/60">
                <div className="flex items-center gap-1 font-semibold text-[#0F172A]">
                  <span>Owner: </span>
                  <span>{item.owner || 'Workspace'}</span>
                </div>
                <span className="truncate max-w-[200px] text-[#0F172A]/50">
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
          <div className="bg-[#FFFFFF] border border-[#E7E0D5] rounded-3xl p-7 w-full max-w-lg shadow-2xl space-y-4">
            <h3 className="font-heading font-extrabold text-xl text-[#0F172A]">
              Add Knowledge or Safety Rule
            </h3>
            <form onSubmit={handleModalAdd} className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-[#0F172A] block mb-1.5">
                  Type of Knowledge
                </label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as any)}
                  className="w-full p-3 bg-[#F8F5F0] border border-[#E7E0D5] rounded-xl text-xs font-semibold text-[#0F172A] focus:outline-none focus:border-[#C9A227]"
                >
                  <option value="rule">Security / Approval Rule</option>
                  <option value="fact">Team Responsibility Fact</option>
                  <option value="decision">Project Decision</option>
                  <option value="preference">Workflow Preference</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-[#0F172A] block mb-1.5">
                  Title
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Public announcements must be approved by Maya"
                  className="w-full p-3.5 bg-[#F8F5F0] border border-[#E7E0D5] rounded-xl text-sm font-medium text-[#0F172A] focus:outline-none focus:border-[#C9A227] focus:bg-[#FFFFFF] transition-all"
                />
              </div>

              <div>
                <label className="font-bold text-[#0F172A] block mb-1.5">
                  Explanation
                </label>
                <textarea
                  rows={3}
                  required
                  value={newDetail}
                  onChange={(e) => setNewDetail(e.target.value)}
                  placeholder="Explain what KIVO should know or enforce..."
                  className="w-full p-3.5 bg-[#F8F5F0] border border-[#E7E0D5] rounded-xl text-sm font-medium text-[#0F172A] focus:outline-none focus:border-[#C9A227] focus:bg-[#FFFFFF] transition-all"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2.5 text-xs font-semibold text-[#0F172A]/70 hover:text-[#0F172A] rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-3 font-bold text-xs bg-[#C9A227] hover:bg-[#B8921F] text-[#0F172A] rounded-xl shadow-xs cursor-pointer disabled:opacity-50 active:scale-95 transition-all"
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
