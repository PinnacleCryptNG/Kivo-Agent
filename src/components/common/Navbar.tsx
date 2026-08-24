import React, { useState, useRef, useEffect } from 'react';
import {
  Plus,
  Compass,
  User as UserIcon,
  LogIn,
  UserPlus,
  LogOut,
  Check,
} from 'lucide-react';
import { User } from '../../types';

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
  currentUser?: User | null;
  usersList?: User[];
  onOpenAuth: (mode: 'signin' | 'signup') => void;
  onSwitchUser?: (user: User) => void;
  onLogout?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onSelectTab,
  pendingApprovalsCount,
  onOpenNewOutcome,
  currentUser,
  usersList = [],
  onOpenAuth,
  onSwitchUser,
  onLogout,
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
    <header className="sticky top-0 z-40 bg-[#F8F5F0]/95 backdrop-blur-md border-b border-[#E7E0D5] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-6">
          {/* Brand Logo & Name */}
          <div className="flex items-center gap-6 shrink-0">
            <div
              id="kivo-brand-logo"
              onClick={() => onSelectTab('home')}
              className="flex items-center gap-3.5 cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-2xl bg-[#0F172A] text-[#C9A227] flex items-center justify-center font-bold text-xl shadow-xs group-hover:scale-105 transition-transform">
                <Compass size={22} className="text-[#C9A227]" />
              </div>
              <div className="flex items-center gap-2">
                <span className="font-heading font-extrabold text-2xl sm:text-3xl tracking-tight text-[#0F172A]">
                  KIVO
                </span>
                <span className="hidden sm:inline-block text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full border border-[#E7E0D5] text-[#0F172A]/50">
                  Preview
                </span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-2 text-sm font-semibold">
            <button
              id="nav-tab-home"
              onClick={() => onSelectTab('home')}
              className={`h-11 px-4 rounded-xl transition-all duration-150 cursor-pointer ${
                currentTab === 'home'
                  ? 'bg-[#0F172A] text-white shadow-xs font-bold'
                  : 'bg-[#F8F5F0] hover:bg-[#E7E0D5]/70 text-[#0F172A]/80 hover:text-[#0F172A]'
              }`}
            >
              Home
            </button>

            <button
              id="nav-tab-approvals"
              onClick={() => onSelectTab('approvals')}
              className={`h-11 px-4 rounded-xl transition-all duration-150 flex items-center gap-2 cursor-pointer ${
                currentTab === 'approvals'
                  ? 'bg-[#0F172A] text-white shadow-xs font-bold'
                  : 'bg-[#F8F5F0] hover:bg-[#E7E0D5]/70 text-[#0F172A]/80 hover:text-[#0F172A]'
              }`}
            >
              <span>Needs Your OK</span>
              {pendingApprovalsCount > 0 && (
                <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-[#C45C26] text-white text-xs flex items-center justify-center font-bold">
                  {pendingApprovalsCount}
                </span>
              )}
            </button>

            <button
              id="nav-tab-outcomes"
              onClick={() => onSelectTab('outcomes')}
              className={`h-11 px-4 rounded-xl transition-all duration-150 cursor-pointer ${
                currentTab === 'outcomes'
                  ? 'bg-[#0F172A] text-white shadow-xs font-bold'
                  : 'bg-[#F8F5F0] hover:bg-[#E7E0D5]/70 text-[#0F172A]/80 hover:text-[#0F172A]'
              }`}
            >
              Goals
            </button>

            <button
              id="nav-tab-tasks"
              onClick={() => onSelectTab('tasks')}
              className={`h-11 px-4 rounded-xl transition-all duration-150 cursor-pointer ${
                currentTab === 'tasks'
                  ? 'bg-[#0F172A] text-white shadow-xs font-bold'
                  : 'bg-[#F8F5F0] hover:bg-[#E7E0D5]/70 text-[#0F172A]/80 hover:text-[#0F172A]'
              }`}
            >
              Tasks
            </button>

            <button
              id="nav-tab-activity"
              onClick={() => onSelectTab('activity')}
              className={`h-11 px-4 rounded-xl transition-all duration-150 cursor-pointer whitespace-nowrap ${
                currentTab === 'activity'
                  ? 'bg-[#0F172A] text-white shadow-xs font-bold'
                  : 'bg-[#F8F5F0] hover:bg-[#E7E0D5]/70 text-[#0F172A]/80 hover:text-[#0F172A]'
              }`}
            >
              What KIVO Did
            </button>

            <button
              id="nav-tab-memory"
              onClick={() => onSelectTab('memory')}
              className={`h-11 px-3.5 rounded-xl transition-all duration-150 cursor-pointer ${
                currentTab === 'memory'
                  ? 'bg-[#0F172A] text-white shadow-xs font-bold'
                  : 'bg-[#F8F5F0] hover:bg-[#E7E0D5]/70 text-[#0F172A]/80 hover:text-[#0F172A]'
              }`}
            >
              Team Rules
            </button>

            <button
              id="nav-tab-connections"
              onClick={() => onSelectTab('connections')}
              className={`h-11 px-3.5 rounded-xl transition-all duration-150 cursor-pointer ${
                currentTab === 'connections'
                  ? 'bg-[#0F172A] text-white shadow-xs font-bold'
                  : 'bg-[#F8F5F0] hover:bg-[#E7E0D5]/70 text-[#0F172A]/80 hover:text-[#0F172A]'
              }`}
            >
              Tools
            </button>
          </nav>

          {/* Right Action & Avatar */}
          <div className="flex items-center gap-4 shrink-0">
            <button
              id="nav-new-outcome-btn"
              onClick={onOpenNewOutcome}
              className="h-11 flex items-center gap-2 px-5 text-sm font-bold bg-[#C9A227] hover:bg-[#B8921F] text-[#0F172A] rounded-xl transition-all shadow-xs active:scale-95 cursor-pointer"
              title="Give KIVO a New Goal"
            >
              <Plus size={18} className="text-[#0F172A]" />
              <span className="hidden sm:inline">New Goal</span>
            </button>

            {/* Avatar Circle with Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                id="user-avatar-btn"
                onClick={() => setShowAuthDropdown(!showAuthDropdown)}
                className="w-11 h-11 rounded-full bg-[#FFFFFF] hover:bg-[#E7E0D5]/50 border border-[#E7E0D5] flex items-center justify-center transition-all cursor-pointer shadow-xs active:scale-95 focus:outline-none"
                aria-label="User Account"
                title={currentUser ? `Account: ${currentUser.name}` : 'Sign in / Account'}
              >
                {currentUser ? (
                  <span className="font-bold text-sm text-[#0F172A]">
                    {currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'M'}
                  </span>
                ) : (
                  <UserIcon size={18} className="text-[#0F172A]/70" />
                )}
              </button>

              {/* Dropdown Menu */}
              {showAuthDropdown && (
                <div
                  id="auth-dropdown-menu"
                  className="absolute right-0 mt-2 w-64 bg-[#FFFFFF] rounded-2xl border border-[#E7E0D5] shadow-xl py-2 z-50 animate-fade-in"
                >
                  {currentUser ? (
                    <>
                      <div className="px-4 py-3 border-b border-[#E7E0D5] bg-[#F8F5F0]">
                        <div className="font-bold text-sm text-[#0F172A] truncate">
                          {currentUser.name}
                        </div>
                        <div className="text-xs text-[#0F172A]/60 truncate">
                          {currentUser.email}
                        </div>
                        <div className="mt-1.5 inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#C9A227]/20 text-[#0F172A]">
                          {currentUser.role}
                        </div>
                      </div>

                      {usersList.length > 0 && onSwitchUser && (
                        <div className="py-2 border-b border-[#E7E0D5]">
                          <div className="px-4 pb-1 text-[10px] font-bold uppercase tracking-wider text-[#0F172A]/50">
                            Switch Active Persona
                          </div>
                          {usersList.slice(0, 4).map((u) => (
                            <button
                              key={u.id}
                              onClick={() => {
                                onSwitchUser(u);
                                setShowAuthDropdown(false);
                              }}
                              className={`w-full px-4 py-1.5 text-left text-xs font-semibold hover:bg-[#F8F5F0] flex items-center justify-between transition-colors cursor-pointer ${
                                currentUser.id === u.id
                                  ? 'text-[#0F172A] font-bold bg-[#E7E0D5]/50'
                                  : 'text-[#0F172A]'
                              }`}
                            >
                              <span className="truncate">{u.name}</span>
                              {currentUser.id === u.id && <Check size={14} className="text-[#C9A227]" />}
                            </button>
                          ))}
                        </div>
                      )}

                      <button
                        id="dropdown-signout-btn"
                        onClick={() => {
                          if (onLogout) onLogout();
                          setShowAuthDropdown(false);
                        }}
                        className="w-full px-4 py-2.5 text-left text-xs font-bold text-[#C45C26] hover:bg-[#C45C26]/10 flex items-center gap-2.5 transition-colors cursor-pointer"
                      >
                        <LogOut size={15} />
                        <span>Sign Out</span>
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        id="dropdown-signin-btn"
                        onClick={() => {
                          onOpenAuth('signin');
                          setShowAuthDropdown(false);
                        }}
                        className="w-full px-4 py-2.5 text-left text-xs font-bold text-[#0F172A] hover:bg-[#F8F5F0] flex items-center gap-2.5 transition-colors cursor-pointer"
                      >
                        <LogIn size={15} className="text-[#0F172A]/70" />
                        <span>Sign in</span>
                      </button>
                      <button
                        id="dropdown-signup-btn"
                        onClick={() => {
                          onOpenAuth('signup');
                          setShowAuthDropdown(false);
                        }}
                        className="w-full px-4 py-2.5 text-left text-xs font-bold text-[#0F172A] hover:bg-[#F8F5F0] flex items-center gap-2.5 transition-colors cursor-pointer"
                      >
                        <UserPlus size={15} className="text-[#C9A227]" />
                        <span>Create account</span>
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="flex lg:hidden items-center gap-2 py-2.5 overflow-x-auto text-xs font-semibold border-t border-[#E7E0D5] no-scrollbar">
          <button
            onClick={() => onSelectTab('home')}
            className={`h-9 px-3 rounded-xl shrink-0 transition-all ${
              currentTab === 'home'
                ? 'bg-[#0F172A] text-white shadow-xs font-bold'
                : 'text-[#0F172A]/80 bg-[#F8F5F0]'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => onSelectTab('approvals')}
            className={`h-9 px-3 rounded-xl shrink-0 flex items-center gap-1.5 transition-all ${
              currentTab === 'approvals'
                ? 'bg-[#0F172A] text-white shadow-xs font-bold'
                : 'text-[#0F172A]/80 bg-[#F8F5F0]'
            }`}
          >
            Needs OK
            {pendingApprovalsCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-[#C45C26] text-white text-[10px] flex items-center justify-center font-bold">
                {pendingApprovalsCount}
              </span>
            )}
          </button>
          <button
            onClick={() => onSelectTab('outcomes')}
            className={`h-9 px-3 rounded-xl shrink-0 transition-all ${
              currentTab === 'outcomes'
                ? 'bg-[#0F172A] text-white shadow-xs font-bold'
                : 'text-[#0F172A]/80 bg-[#F8F5F0]'
            }`}
          >
            Goals
          </button>
          <button
            onClick={() => onSelectTab('tasks')}
            className={`h-9 px-3 rounded-xl shrink-0 transition-all ${
              currentTab === 'tasks'
                ? 'bg-[#0F172A] text-white shadow-xs font-bold'
                : 'text-[#0F172A]/80 bg-[#F8F5F0]'
            }`}
          >
            Tasks
          </button>
          <button
            onClick={() => onSelectTab('activity')}
            className={`h-9 px-3 rounded-xl shrink-0 transition-all whitespace-nowrap ${
              currentTab === 'activity'
                ? 'bg-[#0F172A] text-white shadow-xs font-bold'
                : 'text-[#0F172A]/80 bg-[#F8F5F0]'
            }`}
          >
            What KIVO Did
          </button>
        </div>
      </div>
    </header>
  );
};
