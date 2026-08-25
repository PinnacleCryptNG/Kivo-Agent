import React, { useState } from 'react';
import {
  X,
  LogIn,
  UserPlus,
  Eye,
  EyeOff,
  CheckCircle2,
  Users,
  Compass,
  ArrowRight,
} from 'lucide-react';
import { User } from '../../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (user: User) => void;
  initialMode?: 'signin' | 'signup';
  usersList?: User[];
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onLogin,
  initialMode = 'signin',
  usersList = [],
}) => {
  const [mode, setMode] = useState<'signin' | 'signup'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Please enter your work email address');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/v1/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const data = await res.json();
      if (data.user) {
        onLogin(data.user);
        onClose();
      }
    } catch (err) {
      onLogin({
        id: `user-${Date.now()}`,
        name: email.split('@')[0] || 'Team Member',
        email: email.trim(),
        role: 'Workspace Member',
        usualResponsibility: 'Goal Execution',
        toolsUsed: ['Notion', 'Slack', 'GitHub'],
      });
      onClose();
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError('Please provide your name and email address');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/v1/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), role: role.trim() || 'Team Member' }),
      });
      const data = await res.json();
      if (data.user) {
        onLogin(data.user);
        onClose();
      }
    } catch (err) {
      onLogin({
        id: `user-${Date.now()}`,
        name: name.trim(),
        email: email.trim(),
        role: role.trim() || 'Team Member',
        usualResponsibility: 'Goal Execution & Review',
        toolsUsed: ['GitHub', 'Notion', 'Calendar'],
      });
      onClose();
    } finally {
      setLoading(false);
    }
  };

  const handleQuickSelectPersona = async (persona: User) => {
    setLoading(true);
    try {
      const res = await fetch('/api/v1/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ personaId: persona.id }),
      });
      const data = await res.json();
      if (data.user) {
        onLogin(data.user);
      } else {
        onLogin(persona);
      }
      onClose();
    } catch (err) {
      onLogin(persona);
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      id="auth-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-sm animate-fade-in overflow-y-auto"
      onClick={onClose}
    >
      <div
        id="auth-modal-container"
        className="bg-[#FFFFFF] border border-[#E7E0D5] rounded-3xl shadow-2xl w-full max-w-md overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-7 py-6 border-b border-[#E7E0D5] bg-[#F8F5F0]">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-[#0F172A] text-[#E8B923] flex items-center justify-center font-bold shadow-xs">
              <Compass size={22} className="text-[#E8B923]" />
            </div>
            <div>
              <h3 className="font-heading font-extrabold text-xl text-[#0F172A]">
                {mode === 'signin' ? 'Sign in to KIVO' : 'Create an Account'}
              </h3>
              <p className="text-xs text-[#0F172A]/70 mt-0.5">
                Save your goals and team progress
              </p>
            </div>
          </div>
          <button
            id="close-auth-modal-btn"
            onClick={onClose}
            className="p-2 text-[#0F172A]/50 hover:text-[#0F172A] rounded-xl hover:bg-[#E7E0D5]/60 transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Tab switcher */}
        <div className="flex border-b border-[#E7E0D5] bg-[#F8F5F0]/50 p-1.5 gap-1.5">
          <button
            id="auth-tab-signin"
            type="button"
            onClick={() => {
              setMode('signin');
              setError(null);
            }}
            className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 ${
              mode === 'signin'
                ? 'bg-[#0F172A] text-white shadow-xs'
                : 'bg-transparent text-[#0F172A]/70 hover:text-[#0F172A] hover:bg-[#E7E0D5]/50'
            }`}
          >
            <LogIn size={14} />
            <span>Sign In</span>
          </button>
          <button
            id="auth-tab-signup"
            type="button"
            onClick={() => {
              setMode('signup');
              setError(null);
            }}
            className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 ${
              mode === 'signup'
                ? 'bg-[#0F172A] text-white shadow-xs'
                : 'bg-transparent text-[#0F172A]/70 hover:text-[#0F172A] hover:bg-[#E7E0D5]/50'
            }`}
          >
            <UserPlus size={14} />
            <span>Create Account</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-7 space-y-5">
          {error && (
            <div className="p-3.5 rounded-xl bg-[#C45C26]/10 border border-[#C45C26]/20 text-[#C45C26] text-xs font-semibold">
              {error}
            </div>
          )}

          {mode === 'signin' ? (
            <form onSubmit={handleSignIn} className="space-y-4">
              <div>
                <label className="font-bold text-xs text-[#0F172A] block mb-1.5">
                  Work Email
                </label>
                <input
                  id="signin-email-input"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full p-3.5 bg-[#F8F5F0] border border-[#E7E0D5] rounded-xl text-sm font-medium text-[#0F172A] placeholder-[#0F172A]/40 focus:outline-none focus:border-[#E8B923] focus:bg-[#FFFFFF] transition-all"
                />
              </div>

              <div>
                <label className="font-bold text-xs text-[#0F172A] block mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="signin-password-input"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full p-3.5 bg-[#F8F5F0] border border-[#E7E0D5] rounded-xl text-sm font-medium text-[#0F172A] placeholder-[#0F172A]/40 focus:outline-none focus:border-[#E8B923] focus:bg-[#FFFFFF] pr-11 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#0F172A]/50 hover:text-[#0F172A] cursor-pointer"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button
                id="signin-submit-btn"
                type="submit"
                disabled={loading}
                className="w-full mt-2 h-12 bg-[#E8B923] hover:bg-[#D4A618] text-[#0F172A] font-bold text-sm rounded-xl transition-all shadow-xs active:scale-95 cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
              >
                <span>{loading ? 'Signing in...' : 'Sign In'}</span>
                <ArrowRight size={16} />
              </button>
            </form>
          ) : (
            <form onSubmit={handleSignUp} className="space-y-4">
              <div>
                <label className="font-bold text-xs text-[#0F172A] block mb-1.5">
                  Full Name
                </label>
                <input
                  id="signup-name-input"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full p-3.5 bg-[#F8F5F0] border border-[#E7E0D5] rounded-xl text-sm font-medium text-[#0F172A] placeholder-[#0F172A]/40 focus:outline-none focus:border-[#E8B923] focus:bg-[#FFFFFF] transition-all"
                />
              </div>

              <div>
                <label className="font-bold text-xs text-[#0F172A] block mb-1.5">
                  Work Email
                </label>
                <input
                  id="signup-email-input"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full p-3.5 bg-[#F8F5F0] border border-[#E7E0D5] rounded-xl text-sm font-medium text-[#0F172A] placeholder-[#0F172A]/40 focus:outline-none focus:border-[#E8B923] focus:bg-[#FFFFFF] transition-all"
                />
              </div>

              <div>
                <label className="font-bold text-xs text-[#0F172A] block mb-1.5">
                  Role / Responsibility (Optional)
                </label>
                <input
                  id="signup-role-input"
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g. Founder, Product Lead, Engineer"
                  className="w-full p-3.5 bg-[#F8F5F0] border border-[#E7E0D5] rounded-xl text-sm font-medium text-[#0F172A] placeholder-[#0F172A]/40 focus:outline-none focus:border-[#E8B923] focus:bg-[#FFFFFF] transition-all"
                />
              </div>

              <div>
                <label className="font-bold text-xs text-[#0F172A] block mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="signup-password-input"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a password"
                    className="w-full p-3.5 bg-[#F8F5F0] border border-[#E7E0D5] rounded-xl text-sm font-medium text-[#0F172A] placeholder-[#0F172A]/40 focus:outline-none focus:border-[#E8B923] focus:bg-[#FFFFFF] pr-11 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#0F172A]/50 hover:text-[#0F172A] cursor-pointer"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button
                id="signup-submit-btn"
                type="submit"
                disabled={loading}
                className="w-full mt-2 h-12 bg-[#E8B923] hover:bg-[#D4A618] text-[#0F172A] font-bold text-sm rounded-xl transition-all shadow-xs active:scale-95 cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
              >
                <span>{loading ? 'Creating...' : 'Create Account'}</span>
                <CheckCircle2 size={16} />
              </button>
            </form>
          )}

          {/* Quick Persona Demo Switcher */}
          {usersList.length > 0 && (
            <div className="pt-5 border-t border-[#E7E0D5]">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A]/70 mb-3">
                <Users size={14} className="text-[#E8B923]" />
                <span>Or switch to a team persona:</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {usersList.map((u) => (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => handleQuickSelectPersona(u)}
                    className="flex items-center gap-2.5 p-2.5 rounded-xl border border-[#E7E0D5] bg-[#F8F5F0] hover:bg-[#E7E0D5]/60 hover:border-[#E8B923] text-left transition-all cursor-pointer group"
                  >
                    <div className="w-8 h-8 rounded-full bg-[#FFFFFF] border border-[#E7E0D5] flex items-center justify-center text-xs font-bold text-[#0F172A]">
                      {u.name.charAt(0)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-[#0F172A] truncate group-hover:text-[#E8B923]">
                        {u.name}
                      </div>
                      <div className="text-[10px] text-[#0F172A]/60 truncate">
                        {u.role}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
