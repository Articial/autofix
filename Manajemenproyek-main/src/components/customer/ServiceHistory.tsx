import { serviceJobs, vehicles } from '../../data/mockData';
import { Calendar, Wrench, CheckCircle, Clock } from 'lucide-react';

interface ServiceHistoryProps {
    onNavigate: (page: any, id?: string) => void;
}

export function ServiceHistory({ onNavigate }: ServiceHistoryProps) {
    // Mock filter for current user
    const myJobs = serviceJobs
        .filter(j => ['v1', 'v2'].includes(j.vehicleId))
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'completed':
            case 'closed':
                return 'bg-green-100 text-green-800';
            case 'in-progress':
                return 'bg-blue-100 text-blue-800';
            case 'intake':
                return 'bg-yellow-100 text-yellow-800';
            default:
                return 'bg-slate-100 text-slate-800';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'completed':
            case 'closed':
                return <CheckCircle className="w-5 h-5" />;
            case 'in-progress':
                return <Wrench className="w-5 h-5" />;
            default:
                return <Clock className="w-5 h-5" />;
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Service History</h1>
                    <p className="text-slate-600">Track the status of your repairs and view past records.</p>
                </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
                {myJobs.length > 0 ? (
                    <div className="divide-y divide-slate-200">
                        {myJobs.map(job => {
                            const vehicle = vehicles.find(v => v.id === job.vehicleId);
                            return (
                                <div
                                    key={job.id}
                                    className="p-6 hover:bg-slate-50 transition-colors cursor-pointer"
                                    onClick={() => onNavigate('service-job-detail', job.id)}
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-start gap-4">
                                            <div className={`p-3 rounded-full mt-1 ${job.status === 'completed' ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'
                                                }`}>
                                                {getStatusIcon(job.status)}
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-3 mb-1">
                                                    <h3 className="font-semibold text-slate-900">
                                                        {job.description.length > 60 ? job.description.substring(0, 60) + '...' : job.description}
                                                    </h3>
                                                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium uppercase ${getStatusColor(job.status)}`}>
                                                        {job.status}
                                                    </span>
                                                </div>
                                                <p className="text-slate-600 mb-2">
                                                    {vehicle ? `${vehicle.brand} ${vehicle.model} (${vehicle.plateNumber})` : 'Unknown Vehicle'}
                                                </p>
                                                <div className="flex items-center gap-6 text-sm text-slate-500">
                                                    <div className="flex items-center gap-1.5">
                                                        <Calendar className="w-4 h-4" />
                                                        Submitted: {new Date(job.createdAt).toLocaleDateString()}
                                                    </div>
                                                    {job.totalCost > 0 && (
                                                        <div className="font-medium text-slate-700">
                                                            Total: ${job.totalCost.toLocaleString()}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="text-slate-400">→</div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <div className="p-12 text-center">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-100 rounded-full mb-4 text-slate-400">
                            <History className="w-8 h-8" />
                        </div>
                        <h3 className="text-lg font-medium text-slate-900 mb-1">No Service History</h3>
                        <p className="text-slate-500 mb-6">You haven't submitted any service requests yet.</p>
                        <button
                            onClick={() => onNavigate('submit-problem')}
                            className="bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700 font-medium"
                        >
                            Start a New Request
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
