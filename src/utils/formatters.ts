/**
 * Soul Design System Formatter Utilities
 * Follows Rule R2 (Fixed status vocabulary) & Rule R3 (Numbers carry units & basis)
 */

export function formatSecondsToHOS(seconds: number): string {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export function formatHOSShort(seconds: number): string {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  return `${hrs}h ${mins}m`;
}

export type SoulStatusKey = 'LIVE' | 'READY' | 'COMPUTING' | 'STALE' | 'DEGRADED' | 'FAILED' | 'DRAFT' | 'LOCKED';

export function getSoulStatus(status: string): { label: SoulStatusKey; dotClass: string; colorVar: string; bgVar: string } {
  switch (status.toLowerCase()) {
    case 'driving':
    case 'live':
      return { label: 'LIVE', dotClass: 'live', colorVar: 'var(--soul-status-ok)', bgVar: 'var(--soul-status-ok-bg)' };
    case 'ready':
    case 'parked':
      return { label: 'READY', dotClass: 'ready', colorVar: 'var(--soul-status-ok)', bgVar: 'var(--soul-status-ok-bg)' };
    case 'computing':
    case 'idling':
      return { label: 'COMPUTING', dotClass: 'computing', colorVar: 'var(--soul-status-info)', bgVar: 'var(--soul-status-info-bg)' };
    case 'stale':
      return { label: 'STALE', dotClass: 'stale', colorVar: 'var(--soul-status-warn)', bgVar: 'var(--soul-status-warn-bg)' };
    case 'alert':
    case 'degraded':
      return { label: 'DEGRADED', dotClass: 'degraded', colorVar: 'var(--soul-status-warn)', bgVar: 'var(--soul-status-warn-bg)' };
    case 'failed':
    case 'offline':
      return { label: 'FAILED', dotClass: 'failed', colorVar: 'var(--soul-status-alert)', bgVar: 'var(--soul-status-alert-bg)' };
    case 'draft':
      return { label: 'DRAFT', dotClass: 'draft', colorVar: 'var(--soul-status-idle)', bgVar: 'var(--soul-status-idle-bg)' };
    case 'locked':
    default:
      return { label: 'LOCKED', dotClass: 'locked', colorVar: 'var(--soul-status-idle)', bgVar: 'var(--soul-status-idle-bg)' };
  }
}
