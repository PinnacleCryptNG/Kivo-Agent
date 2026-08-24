import React from 'react';
import {
  Github,
  MessageSquare,
  FileText,
  Twitter,
  Calendar,
  Layers,
  CheckCircle2,
  ShieldAlert,
  Clock,
  ExternalLink,
} from 'lucide-react';

interface ToolBadgeProps {
  tool: 'github' | 'discord' | 'notion' | 'x' | 'calendar' | 'system';
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export const ToolBadge: React.FC<ToolBadgeProps> = ({
  tool,
  size = 'md',
  showLabel = true,
}) => {
  const getToolMeta = () => {
    switch (tool) {
      case 'github':
        return {
          label: 'GitHub',
          icon: Github,
          bg: 'bg-[#F5EDE3] text-[#1A2332] border-[#E8E0D5]',
        };
      case 'discord':
        return {
          label: 'Discord',
          icon: MessageSquare,
          bg: 'bg-[#F5EDE3] text-[#4F46E5] border-[#E8E0D5]',
        };
      case 'notion':
        return {
          label: 'Notion',
          icon: FileText,
          bg: 'bg-[#F5EDE3] text-[#B48308] border-[#E8E0D5]',
        };
      case 'x':
        return {
          label: 'X (Twitter)',
          icon: Twitter,
          bg: 'bg-[#F5EDE3] text-[#0284C7] border-[#E8E0D5]',
        };
      case 'calendar':
        return {
          label: 'Calendar',
          icon: Calendar,
          bg: 'bg-[#F5EDE3] text-[#B33A3A] border-[#E8E0D5]',
        };
      case 'system':
      default:
        return {
          label: 'KIVO Engine',
          icon: Layers,
          bg: 'bg-[#2BB673]/15 text-[#1D7E4E] border-[#2BB673]/30',
        };
    }
  };

  const meta = getToolMeta();
  const Icon = meta.icon;
  const iconSize = size === 'sm' ? 12 : size === 'lg' ? 16 : 14;
  const paddingClass =
    size === 'sm'
      ? 'px-2 py-0.5 text-xs font-semibold'
      : size === 'lg'
      ? 'px-3.5 py-1.5 text-sm font-semibold'
      : 'px-2.5 py-1 text-xs font-semibold';

  return (
    <span
      className={`inline-flex items-center gap-1.5 border rounded-xl ${meta.bg} ${paddingClass} tracking-tight whitespace-nowrap shadow-2xs`}
    >
      <Icon size={iconSize} className="shrink-0" />
      {showLabel && <span>{meta.label}</span>}
    </span>
  );
};

export const PermissionPill: React.FC<{ level: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' }> = ({
  level,
}) => {
  switch (level) {
    case 'LOW':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-bold bg-[#3A9B6E]/15 text-[#1D7E4E] border border-[#3A9B6E]/30 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-[#3A9B6E]" />
          Safe (KIVO runs)
        </span>
      );
    case 'MEDIUM':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-bold bg-[#E8B923]/20 text-[#916705] border border-[#E8B923]/30 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E8B923]" />
          Internal Prep
        </span>
      );
    case 'HIGH':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-bold bg-[#B33A3A]/15 text-[#B33A3A] border border-[#B33A3A]/30 rounded-full">
          <ShieldAlert size={12} className="text-[#B33A3A]" />
          Needs Your OK
        </span>
      );
    case 'CRITICAL':
    default:
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-bold bg-[#B33A3A]/20 text-[#B33A3A] border border-[#B33A3A]/40 rounded-full">
          <ShieldAlert size={12} className="text-[#B33A3A]" />
          Restricted
        </span>
      );
  }
};
