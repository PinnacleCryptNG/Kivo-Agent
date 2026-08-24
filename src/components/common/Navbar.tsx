import React, { useState, useRef, useEffect } from 'react';
import {
  Plus,
  Compass,
  User,
  LogIn,
  UserPlus,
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
  const [showAuthDropdown, setShowAuthDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowAuthDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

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
              <div className="w-10 h-10 rounded-2xl bg-[#2BB673] text-[#1A2332] flex items-center justify-center font-extrabold text-xl shadow-xs group-hover:scale-105 transition-transform">
                <Compass size={22} className="text-[#1A2332]" />
              </div>
              <div className="flex items-center gap-2">
                <span className="font-heading text-2xl sm:text-3xl tracking-tight text-[#1A2332]">
                  KIVO
                </span>
                <span className="hidden sm:inline-block text-[10px] font-bold tracking-wide uppercase px-2 py-0.5 rounded-full border border-[#2BB673]/30 text-[#1D7E4E]">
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
              className={`h-10 px-4 rounded-xl transition-all cursor-pointer ${
                currentTab === 'home'
                  ? 'bg-[#1A2332] text-white shadow-xs'
                  : 'bg-[#F5EDE3] hover:bg-[#E8E0D5] text-[#1A2332]/70 hover:text-[#1A2332]'
              }`}
            >
              Home
            </button>

            <button
              id="nav-tab-outcomes"
              onClick={() => onSelectTab('outcomes')}
              className={`h-10 px-4 rounded-xl transition-all cursor-pointer ${
                currentTab === 'outcomes'
                  ? 'bg-[#1A2332] text-white shadow-xs'
                  : 'bg-[#F5EDE3] hover:bg-[#E8E0D5] text-[#1A2332]/70 hover:text-[#1A2332]'
              }`}
            >
              Goals & Outcomes
            </button>

            <button
              id="nav-tab-approvals"
              onClick={() => onSelectTab('approvals')}
              className={`h-10 px-4 rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
                currentTab === 'approvals'
                  ? 'bg-[#1A2332] text-white shadow-xs'
                  : 'bg-[#F5EDE3] hover:bg-[#E8E0D5] text-[#1A2332]/70 hover:text-[#1A2332]'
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
              className={`h-10 px-4 rounded-xl transition-all cursor-pointer ${
                currentTab === 'tasks'
                  ? 'bg-[#1A2332] text-white shadow-xs'
                  : 'bg-[#F5EDE3] hover:bg-[#E8E0D5] text-[#1A2332]/70 hover:text-[#1A2332]'
              }`}
            >
              Tasks
            </button>

            <button
              id="nav-tab-activity"
              onClick={() => onSelectTab('activity')}
              className={`h-10 px-4 rounded-xl transition-all cursor-pointer ${
                currentTab === 'activity'
                  ? 'bg-[#1A2332] text-white shadow-xs'
                  : 'bg-[#F5EDE3] hover:bg-[#E8E0D5] text-[#1A2332]/70 hover:text-[#1A2332]'
              }`}
            >
              What KIVO Did
            </button>

            <button
              id="nav-tab-memory"
              onClick={() => onSelectTab('memory')}
              className={`h-10 px-3.5 rounded-xl transition-all cursor-pointer ${
                currentTab === 'memory'
                  ? 'bg-[#1A2332] text-white shadow-xs'
                  : 'bg-[#F5EDE3] hover:bg-[#E8E0D5] text-[#1A2332]/70 hover:text-[#1A2332]'
              }`}
            >
              Memory
            </button>

            <button
              id="nav-tab-connections"
              onClick={() => onSelectTab('connections')}
              className={`h-10 px-3.5 rounded-xl transition-all cursor-pointer ${
                currentTab === 'connections'
                  ? 'bg-[#1A2332] text-white shadow-xs'
                  : 'bg-[#F5EDE3] hover:bg-[#E8E0D5] text-[#1A2332]/70 hover:text-[#1A2332]'
              }`}
            >
              Tools
            </button>
          </nav>

          {/* Right Action & Blank Avatar */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              id="nav-new-outcome-btn"
              onClick={onOpenNewOutcome}
              className="h-10 flex items-center gap-2 px-4 text-sm font-bold bg-[#2BB673] hover:bg-[#249E63] text-[#1A2332] rounded-xl transition-all shadow-xs active:scale-95 cursor-pointer"
            >
              <Plus size={16} className="text-[#1A2332]" />
              <span className="hidden sm:inline">New Goal</span>
            </button>

            {/* Blank Neutral Grey Avatar Circle with Dropdown */}
            <div className="relative pl-1" ref={dropdownRef}>
              <button
                id="user-avatar-btn"
                onClick={() => setShowAuthDropdown(!showAuthDropdown)}
                className="w-10 h-10 rounded-full bg-[#E2D8CC] hover:bg-[#D5C9BC] border-2 border-[#D5C9BC] flex items-center justify-center transition-all cursor-pointer shadow-2xs hover:shadow-xs active:scale-95 focus:outline-none"
                aria-label="User Account"
                title="Account"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-[#A89D91]" />
              </button>

              {/* Minimal Clean Dropdown */}
              {showAuthDropdown && (
                <div
                  id="auth-dropdown-menu"
                  className="absolute right-0 mt-2 w-44 bg-[#FFFFFF] rounded-2xl border border-[#E8E0D5] shadow-xl py-2 z-50 animate-fade-in"
                >
                  <button
                    onClick={() => {
                      setShowAuthDropdown(false);
                    }}
                    className="w-full px-4 py-2.5 text-left text-xs font-bold text-[#1A2332] hover:bg-[#F5EDE3] flex items-center gap-2.5 transition-colors cursor-pointer"
                  >
                    <LogIn size={15} className="text-[#1A2332]/70" />
                    <span>Sign in</span>
                  </button>
                  <button
                    onClick={() => {
                      setShowAuthDropdown(false);
                    }}
                    className="w-full px-4 py-2.5 text-left text-xs font-bold text-[#1A2332] hover:bg-[#F5EDE3] flex items-center gap-2.5 transition-colors cursor-pointer"
                  >
                    <UserPlus size={15} className="text-[#2BB673]" />
                    <span>Create account</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Tab Bar */}
        <div className="flex md:hidden items-center gap-1.5 py-2.5 overflow-x-auto text-xs font-semibold border-t border-[#E8E0D5] no-scrollbar">
          <button
            onClick={() => onSelectTab('home')}
            className={`h-8 px-3 rounded-xl shrink-0 transition-all ${
              currentTab === 'home'
                ? 'bg-[#1A2332] text-white shadow-xs'
                : 'text-[#1A2332]/70 bg-[#F5EDE3]'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => onSelectTab('outcomes')}
            className={`h-8 px-3 rounded-xl shrink-0 transition-all ${
              currentTab === 'outcomes'
                ? 'bg-[#1A2332] text-white shadow-xs'
                : 'text-[#1A2332]/70 bg-[#F5EDE3]'
            }`}
          >
            Goals
          </button>
          <button
            onClick={() => onSelectTab('approvals')}
            className={`h-8 px-3 rounded-xl shrink-0 flex items-center gap-1.5 transition-all ${
              currentTab === 'approvals'
                ? 'bg-[#1A2332] text-white shadow-xs'
                : 'text-[#1A2332]/70 bg-[#F5EDE3]'
            }`}
          >
            Needs Your OK
            {pendingApprovalsCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-[#B33A3A] text-white text-[10px] flex items-center justify-center font-bold">
                {pendingApprovalsCount}
              </span>
            )}
          </button>
          <button
            onClick={() => onSelectTab('tasks')}
            className={`h-8 px-3 rounded-xl shrink-0 transition-all ${
              currentTab === 'tasks'
                ? 'bg-[#1A2332] text-white shadow-xs'
                : 'text-[#1A2332]/70 bg-[#F5EDE3]'
            }`}
          >
            Tasks
          </button>
          <button
            onClick={() => onSelectTab('activity')}
            className={`h-8 px-3 rounded-xl shrink-0 transition-all ${
              currentTab === 'activity'
                ? 'bg-[#1A2332] text-white shadow-xs'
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
