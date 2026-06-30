import { clsx } from \"clsx\";
import { twMerge } from \"tailwind-merge\";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function formatCountdown(deadlineIso) {
  const d = new Date(deadlineIso);
  const now = new Date();
  let diff = Math.floor((d - now) / 1000);
  const past = diff < 0;
  diff = Math.abs(diff);
  const days = Math.floor(diff / 86400);
  const hours = Math.floor((diff % 86400) / 3600);
  const mins = Math.floor((diff % 3600) / 60);
  if (days > 0) return `${past ? '-' : ''}${days}d ${hours}h`;
  if (hours > 0) return `${past ? '-' : ''}${hours}h ${mins}m`;
  return `${past ? '-' : ''}${mins}m`;
}

export const riskColor = {
  low: 'text-risk-low border-risk-low/40 bg-risk-low/10',
  medium: 'text-risk-medium border-risk-medium/40 bg-risk-medium/10',
  high: 'text-risk-high border-risk-high/40 bg-risk-high/10',
  critical: 'text-risk-critical border-risk-critical/40 bg-risk-critical/10',
};
