export function relativeTime(iso: string): string {
  const then = new Date(iso).getTime();
  const diffMs = Date.now() - then;
  const mins = Math.round(diffMs / 60000);

  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function formatDue(iso: string): string {
  const date = new Date(iso);
  const today = new Date();
  const diff = Math.ceil((date.getTime() - today.getTime()) / 86400000);

  if (diff < 0) return `Overdue · ${date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;
  if (diff === 0) return 'Due today';
  if (diff === 1) return 'Due tomorrow';
  return `Due in ${diff}d · ${date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;
}

export function daysUntil(iso: string): number {
  const date = new Date(iso);
  const today = new Date();
  return Math.ceil((date.getTime() - today.getTime()) / 86400000);
}
