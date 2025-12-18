import { Clock } from 'lucide-react';

interface StatusBadgeProps {
  status: string;
  showIcon?: boolean;
}

export function StatusBadge({ status, showIcon = false }: StatusBadgeProps) {
  const getStatusStyles = () => {
    switch (status) {
      case 'completed':
      case 'received':
      case 'paid':
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'in-progress':
        return 'bg-purple-100 text-purple-800';
      case 'waiting-parts':
        return 'bg-yellow-100 text-yellow-800';
      case 'diagnosed':
      case 'ordered':
        return 'bg-blue-100 text-blue-800';
      case 'intake':
      case 'requested':
      case 'unpaid':
      case 'pending':
        return 'bg-slate-100 text-slate-800';
      case 'quality-check':
        return 'bg-indigo-100 text-indigo-800';
      case 'cancelled':
      case 'expired':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-slate-100 text-slate-800';
    }
  };

  const formatStatus = (status: string) => {
    return status.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full ${getStatusStyles()}`}>
      {showIcon && status === 'waiting-parts' && <Clock className="w-3.5 h-3.5" />}
      {formatStatus(status)}
    </span>
  );
}
