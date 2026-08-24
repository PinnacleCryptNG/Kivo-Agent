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
  ShieldCheck,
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
  const [role, setRole] = useState('Founder & Lead');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Please enter your email address');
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
      // Fallback
      onLogin({
        id: `user-${Date.now()}`,
        name: email.split('@')[0] || 'Team Member',
        email: email.trim(),
        role: 'Workspace Member',
        usualResponsibility: 'Goal Execution',
        toolsUsed: ['Notion', 'Discord', 'GitHub'],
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
        body: JSON.stringify({ name: name.trim(), email: email.trim(), role }),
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
        role: role || 'Contributor',
        usualResponsibility: 'Goal Execution & Review',
        toolsUsed: ['GitHub', 'Discord', 'Notion', 'Calendar'],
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
        className="bg-[#FFFFFF] border border-[#E8E0D5] rounded-3xl shadow-2xl w-full max-w-md overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#E8E0D5] bg-[#F5EDE3]/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#2BB673] text-[#1A2332] flex items-center justify-center font-bold">
              <Compass size={22} className="text-[#1A2332]" />
            </div>
            <div>
              <h3 className="font-heading text-xl text-[#1A2332]">
                {mode === 'signin' ? 'Sign in to KIVO' : 'Create an Account'}
              </h3>
              <p className="text-xs text-[#1A2332]/70">
                Manage and execute your team goals
              </p>
            </div>
          </div>
          <button
            id="close-auth-modal-btn"
            onClick={onClose}
            className="p-2 text-[#1A2332]/50 hover:text-[#1A2332] rounded-xl hover:bg-[#E8E0D5] transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Tab switcher */}
        <div className="flex border-b border-[#E8E0D5] bg-[#FDF9F3]">
          <button
            id="auth-tab-signin"
            type="button"
            onClick={() => {
              setMode('signin');
              setError(null);
            }}
            className={`flex-1 py-3 text-xs font-bold transition-all border-b-2 cursor-pointer flex items-center justify-center gap-1.5 ${
              mode === 'signin'
                ? 'border-[#2BB673] text-[#1A2332] bg-[#FFFFFF]'
                : 'border-transparent text-[#1A2332]/60 hover:text-[#1A2332]'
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
            className={`flex-1 py-3 text-xs font-bold transition-all border-b-2 cursor-pointer flex items-center justify-center gap-1.5 ${
              mode === 'signup'
                ? 'border-[#2BB673] text-[#1A2332] bg-[#FFFFFF]'
                : 'border-transparent text-[#1A2332]/60 hover:text-[#1A2332]'
            }`}
          >
            <UserPlus size={14} />
            <span>Create Account</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-[#B33A3A]/10 border border-[#B33A3A]/20 text-[#B33A3A] text-xs font-semibold">
              {error}
            </div>
          )}

          {mode === 'signin' ? (
            <form onSubmit={handleSignIn} className="space-y-3.5">
              <div>
                <label className="font-bold text-xs text-[#1A2332] block mb-1">
                  Email Address
                </label>
                <input
                  id="signin-email-input"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="maya@novaprotocol.io"
                  className="w-full p-3 bg-[#FDF9F3] border border-[#E8E0D5] rounded-xl text-sm font-medium text-[#1A2332] placeholder-[#1A2332]/40 focus:outline-none focus:border-[#2BB673]"
                />
              </div>

              <div>
                <label className="font-bold text-xs text-[#1A2332] block mb-1">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="signin-password-input"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full p-3 bg-[#FDF9F3] border border-[#E8E0D5] rounded-xl text-sm font-medium text-[#1A2332] placeholder-[#1A2332]/40 focus:outline-none focus:border-[#2BB673] pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#1A2332]/50 hover:text-[#1A2332] cursor-pointer"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button
                id="signin-submit-btn"
                type="submit"
                disabled={loading}
                className="w-full mt-2 py-3 bg-[#2BB673] hover:bg-[#249E63] text-[#1A2332] font-bold text-sm rounded-xl transition-all shadow-xs active:scale-95 cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
              >
                <span>Sign In</span>
                <ArrowRight size={16} />
              </button>
            </form>
          ) : (
            <form onSubmit={handleSignUp} className="space-y-3.5">
              <div>
                <label className="font-bold text-xs text-[#1A2332] block mb-1">
                  Full Name
                </label>
                <input
                  id="signup-name-input"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Maya Lin"
                  className="w-full p-3 bg-[#FDF9F3] border border-[#E8E0D5] rounded-xl text-sm font-medium text-[#1A2332] placeholder-[#1A2332]/40 focus:outline-none focus:border-[#2BB673]"
                />
              </div>

              <div>
                <label className="font-bold text-xs text-[#1A2332] block mb-1">
                  Work Email
                </label>
                <input
                  id="signup-email-input"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="maya@novaprotocol.io"
                  className="w-full p-3 bg-[#FDF9F3] border border-[#E8E0D5] rounded-xl text-sm font-medium text-[#1A2332] placeholder-[#1A2332]/40 focus:outline-none focus:border-[#2BB673]"
                />
              </div>

              <div>
                <label className="font-bold text-xs text-[#1A2332] block mb-1">
                  Role / Responsibility
                </label>
                <input
                  id="signup-role-input"
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g. Founder & CEO / Product Lead"
                  className="w-full p-3 bg-[#FDF9F3] border border-[#E8E0D5] rounded-xl text-sm font-medium text-[#1A2332] placeholder-[#1A2332]/40 focus:outline-none focus:border-[#2BB673]"
                />
              </div>

              <div>
                <label className="font-bold text-xs text-[#1A2332] block mb-1">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="signup-password-input"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a strong password"
                    className="w-full p-3 bg-[#FDF9F3] border border-[#E8E0D5] rounded-xl text-sm font-medium text-[#1A2332] placeholder-[#1A2332]/40 focus:outline-none focus:border-[#2BB673] pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#1A2332]/50 hover:text-[#1A2332] cursor-pointer"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button
                id="signup-submit-btn"
                type="submit"
                disabled={loading}
                className="w-full mt-2 py-3 bg-[#2BB673] hover:bg-[#249E63] text-[#1A2332] font-bold text-sm rounded-xl transition-all shadow-xs active:scale-95 cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
              >
                <span>Create Account</span>
                <CheckCircle2 size={16} />
              </button>
            </form>
          )}

          {/* Quick Persona Demo Switcher */}
          {usersList.length > 0 && (
            <div className="pt-4 border-t border-[#E8E0D5]">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#1A2332]/70 mb-2.5">
                <Users size={14} className="text-[#2BB673]" />
                <span>Or switch to a team persona:</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {usersList.map((u) => (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => handleQuickSelectPersona(u)}
                    className="flex items-center gap-2 p-2 rounded-xl border border-[#E8E0D5] bg-[#FDF9F3] hover:bg-[#F5EDE3] hover:border-[#2BB673] text-left transition-all cursor-pointer group"
                  >
                    <div className="w-7 h-7 rounded-full bg-[#E2D8CC] flex items-center justify-center text-xs font-bold text-[#1A2332]">
                      {u.name.charAt(0)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-[#1A2332] truncate group-hover:text-[#1D7E4E]">
                        {u.name}
                      </div>
                      <div className="text-[10px] text-[#1A2332]/60 truncate">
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
