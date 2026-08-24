import React from 'react';
import {
  Layers,
  Sparkles,
  CheckSquare,
  ShieldAlert,
  Clock,
  Activity,
  Zap,
  User,
  Plus,
  Compass,
} from 'lucide-react';

export type NavTab =
  | 'home'
  | 'outcomes'
  | 'tasks'
  | 'approvals'
  | 'activity'
  | 'memory'
  | 'connections';

interface NavbarProps {
  currentTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  pendingApprovalsCount: number;
  onResetScenario: () => Promise<void>;
  onOpenNewOutcome: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onSelectTab,
  pendingApprovalsCount,
  onResetScenario,
  onOpenNewOutcome,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#FDF9F3]/95 backdrop-blur-md border-b border-[#E8E0D5] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Brand Logo & Name */}
          <div className="flex items-center gap-6 shrink-0">
            <div
              id="kivo-brand-logo"
              onClick={() => onSelectTab('home')}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-2xl bg-[#2BB673] text-[#1A2332] flex items-center justify-center font-extrabold text-xl shadow-sm group-hover:scale-105 transition-transform">
                <Compass size={22} className="text-[#1A2332]" />
              </div>
              <div className="flex items-center gap-2">
                <span className="font-heading text-2xl sm:text-3xl tracking-tight text-[#1A2332]">
                  KIVO
                </span>
                <span className="hidden sm:inline-block text-[11px] font-bold tracking-wide uppercase px-2 py-0.5 rounded-full bg-[#2BB673]/15 text-[#1D7E4E] border border-[#2BB673]/30">
                  Demo
                </span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1.5 text-sm font-semibold">
            <button
              id="nav-tab-home"
              onClick={() => onSelectTab('home')}
              className={`px-4 py-2.5 rounded-xl transition-all ${
                currentTab === 'home'
                  ? 'bg-[#1A2332] text-white shadow-sm'
                  : 'text-[#1A2332]/70 hover:text-[#1A2332] hover:bg-[#F5EDE3]'
              }`}
            >
              Home
            </button>

            <button
              id="nav-tab-outcomes"
              onClick={() => onSelectTab('outcomes')}
              className={`px-4 py-2.5 rounded-xl transition-all ${
                currentTab === 'outcomes'
                  ? 'bg-[#1A2332] text-white shadow-sm'
                  : 'text-[#1A2332]/70 hover:text-[#1A2332] hover:bg-[#F5EDE3]'
              }`}
            >
              Goals & Outcomes
            </button>

            <button
              id="nav-tab-approvals"
              onClick={() => onSelectTab('approvals')}
              className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 ${
                currentTab === 'approvals'
                  ? 'bg-[#1A2332] text-white shadow-sm'
                  : 'text-[#1A2332]/70 hover:text-[#1A2332] hover:bg-[#F5EDE3]'
              }`}
            >
              <span>Needs Your OK</span>
              {pendingApprovalsCount > 0 && (
                <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-[#B33A3A] text-white font-mono text-xs flex items-center justify-center font-bold">
                  {pendingApprovalsCount}
                </span>
              )}
            </button>

            <button
              id="nav-tab-tasks"
              onClick={() => onSelectTab('tasks')}
              className={`px-4 py-2.5 rounded-xl transition-all ${
                currentTab === 'tasks'
                  ? 'bg-[#1A2332] text-white shadow-sm'
                  : 'text-[#1A2332]/70 hover:text-[#1A2332] hover:bg-[#F5EDE3]'
              }`}
            >
              Tasks
            </button>

            <button
              id="nav-tab-activity"
              onClick={() => onSelectTab('activity')}
              className={`px-4 py-2.5 rounded-xl transition-all ${
                currentTab === 'activity'
                  ? 'bg-[#1A2332] text-white shadow-sm'
                  : 'text-[#1A2332]/70 hover:text-[#1A2332] hover:bg-[#F5EDE3]'
              }`}
            >
              What KIVO Did
            </button>

            <button
              id="nav-tab-memory"
              onClick={() => onSelectTab('memory')}
              className={`px-3 py-2.5 rounded-xl transition-all ${
                currentTab === 'memory'
                  ? 'bg-[#1A2332] text-white shadow-sm'
                  : 'text-[#1A2332]/60 hover:text-[#1A2332] hover:bg-[#F5EDE3]'
              }`}
            >
              Memory
            </button>

            <button
              id="nav-tab-connections"
              onClick={() => onSelectTab('connections')}
              className={`px-3 py-2.5 rounded-xl transition-all ${
                currentTab === 'connections'
                  ? 'bg-[#1A2332] text-white shadow-sm'
                  : 'text-[#1A2332]/60 hover:text-[#1A2332] hover:bg-[#F5EDE3]'
              }`}
            >
              Tools
            </button>
          </nav>

          {/* Right Action & User Profile */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              id="nav-new-outcome-btn"
              onClick={onOpenNewOutcome}
              className="flex items-center gap-2 px-4 py-2.5 text-sm font-bold bg-[#2BB673] hover:bg-[#249E63] text-[#1A2332] rounded-xl transition-all shadow-sm active:scale-95"
            >
              <Plus size={16} className="text-[#1A2332]" />
              <span className="hidden sm:inline">New Goal</span>
            </button>

            <div className="flex items-center gap-2.5 pl-2 border-l border-[#E8E0D5]">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
                alt="Maya Lin"
                className="w-9 h-9 rounded-full object-cover border-2 border-[#E8E0D5]"
              />
              <div className="hidden lg:block text-left text-xs">
                <div className="font-bold text-[#1A2332] leading-tight">
                  Maya Lin
                </div>
                <div className="text-[11px] text-[#1A2332]/60">Team Lead</div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Tab Bar */}
        <div className="flex md:hidden items-center gap-1.5 py-2.5 overflow-x-auto text-xs font-semibold border-t border-[#E8E0D5] no-scrollbar">
          <button
            onClick={() => onSelectTab('home')}
            className={`px-3 py-1.5 rounded-xl shrink-0 ${
              currentTab === 'home'
                ? 'bg-[#1A2332] text-white'
                : 'text-[#1A2332]/70 bg-[#F5EDE3]'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => onSelectTab('outcomes')}
            className={`px-3 py-1.5 rounded-xl shrink-0 ${
              currentTab === 'outcomes'
                ? 'bg-[#1A2332] text-white'
                : 'text-[#1A2332]/70 bg-[#F5EDE3]'
            }`}
          >
            Goals
          </button>
          <button
            onClick={() => onSelectTab('approvals')}
            className={`px-3 py-1.5 rounded-xl shrink-0 flex items-center gap-1 ${
              currentTab === 'approvals'
                ? 'bg-[#1A2332] text-white'
                : 'text-[#1A2332]/70 bg-[#F5EDE3]'
            }`}
          >
            Needs OK
            {pendingApprovalsCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-[#B33A3A] text-white text-[10px] flex items-center justify-center font-bold">
                {pendingApprovalsCount}
              </span>
            )}
          </button>
          <button
            onClick={() => onSelectTab('tasks')}
            className={`px-3 py-1.5 rounded-xl shrink-0 ${
              currentTab === 'tasks'
                ? 'bg-[#1A2332] text-white'
                : 'text-[#1A2332]/70 bg-[#F5EDE3]'
            }`}
          >
            Tasks
          </button>
          <button
            onClick={() => onSelectTab('activity')}
            className={`px-3 py-1.5 rounded-xl shrink-0 ${
              currentTab === 'activity'
                ? 'bg-[#1A2332] text-white'
                : 'text-[#1A2332]/70 bg-[#F5EDE3]'
            }`}
          >
            What KIVO Did
          </button>
        </div>
      </div>
    </header>
  );
};
