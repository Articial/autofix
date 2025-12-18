import { Car, AlertTriangle, History, Clock } from 'lucide-react';
import { vehicles, serviceJobs } from '../../data/mockData';

interface CustomerDashboardProps {
    onNavigate: (page: any, id?: string) => void;
}

export function CustomerDashboard({ onNavigate }: CustomerDashboardProps) {
    // Filter data for the current mock user (customer@autofix.com -> ID '4')
    // In a real app, this ID would come from the auth context.

    // Mock data filtering for demo purposes
    const myVehicles = vehicles.filter(v => ['v1', 'v2'].includes(v.id));
    const myJobs = serviceJobs.filter(j => ['v1', 'v2'].includes(j.vehicleId));

    const activeJobs = myJobs.filter(j => !['completed', 'closed'].includes(j.status));
    const completedJobs = myJobs.filter(j => ['completed', 'closed'].includes(j.status));

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Customer Dashboard</h1>
                    <p className="text-slate-600">Welcome back, Sarah! Here's what's happening with your vehicles.</p>
                </div>
                <button
                    onClick={() => onNavigate('submit-problem')}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2 justify-center w-full sm:w-auto"
                >
                    <AlertTriangle className="w-4 h-4" />
                    Report a Problem
                </button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                            <Car className="w-6 h-6" />
                        </div>
                        <span className="text-2xl font-bold text-slate-900">{myVehicles.length}</span>
                    </div>
                    <h3 className="text-slate-600 font-medium">My Vehicles</h3>
                    <p className="text-sm text-slate-500 mt-1">Registered in your account</p>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-yellow-50 text-yellow-600 rounded-lg">
                            <Clock className="w-6 h-6" />
                        </div>
                        <span className="text-2xl font-bold text-slate-900">{activeJobs.length}</span>
                    </div>
                    <h3 className="text-slate-600 font-medium">Active Requests</h3>
                    <p className="text-sm text-slate-500 mt-1">Services in progress</p>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 sm:col-span-2 lg:col-span-1">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-green-50 text-green-600 rounded-lg">
                            <History className="w-6 h-6" />
                        </div>
                        <span className="text-2xl font-bold text-slate-900">{completedJobs.length}</span>
                    </div>
                    <h3 className="text-slate-600 font-medium">Completed Services</h3>
                    <p className="text-sm text-slate-500 mt-1">Lifetime service history</p>
                </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow-sm border border-slate-200">
                <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-slate-900">Recent Service Activity</h2>
                    <button
                        onClick={() => onNavigate('service-history')}
                        className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                    >
                        View All
                    </button>
                </div>
                <div className="divide-y divide-slate-200">
                    {myJobs.length > 0 ? (
                        myJobs.slice(0, 5).map(job => (
                            <div key={job.id} className="p-6 flex flex-col sm:flex-row sm:items-center justify-between hover:bg-slate-50 transition-colors gap-4">
                                <div className="flex items-center gap-4">
                                    <div className={`p-2 rounded-full ${job.status === 'completed' ? 'bg-green-100 text-green-600' :
                                        job.status === 'in-progress' ? 'bg-blue-100 text-blue-600' :
                                            'bg-slate-100 text-slate-600'
                                        }`}>
                                        <Wrench className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h3 className="text-slate-900 font-medium">Service {job.id.toUpperCase()}</h3>
                                        <p className="text-sm text-slate-500">
                                            {new Date(job.createdAt).toLocaleDateString()} • {job.vehicleId}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto pl-11 sm:pl-0">
                                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${job.status === 'completed' ? 'bg-green-100 text-green-800' :
                                        job.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                                            'bg-slate-100 text-slate-800'
                                        }`}>
                                        {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
                                    </span>
                                    <button
                                        onClick={() => onNavigate('service-job-detail', job.id)}
                                        className="text-slate-400 hover:text-slate-600"
                                    >
                                        →
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="p-12 text-center text-slate-500">
                            No recent activity found.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

// Helper component for the wrench icon
function Wrench(props: any) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...props}
        >
            <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
    );
}
