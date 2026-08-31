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

export function getStatusBadge(status: string) {
  switch (status) {
    case 'driving':
      return { label: 'Driving', bg: 'bg-emerald-500/20', text: 'text-emerald-400', border: 'border-emerald-500/30', dot: 'bg-emerald-500' };
    case 'idling':
      return { label: 'Idling', bg: 'bg-amber-500/20', text: 'text-amber-400', border: 'border-amber-500/30', dot: 'bg-amber-500' };
    case 'parked':
      return { label: 'Parked', bg: 'bg-blue-500/20', text: 'text-blue-400', border: 'border-blue-500/30', dot: 'bg-blue-500' };
    case 'alert':
      return { label: 'Critical Alert', bg: 'bg-rose-500/20', text: 'text-rose-400', border: 'border-rose-500/30', dot: 'bg-rose-500' };
    case 'offline':
    default:
      return { label: 'Offline', bg: 'bg-slate-500/20', text: 'text-slate-400', border: 'border-slate-500/30', dot: 'bg-slate-500' };
  }
}

export function getDutyStatusBadge(duty: string) {
  switch (duty) {
    case 'driving':
      return { label: 'DRIVING', bg: 'bg-emerald-500 text-slate-950 font-bold' };
    case 'on_duty':
      return { label: 'ON DUTY', bg: 'bg-amber-500 text-slate-950 font-bold' };
    case 'sleeper':
      return { label: 'SLEEPER', bg: 'bg-indigo-500 text-white font-bold' };
    case 'off_duty':
    default:
      return { label: 'OFF DUTY', bg: 'bg-slate-600 text-slate-200' };
  }
}
