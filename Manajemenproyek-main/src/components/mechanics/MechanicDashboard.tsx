import { PageType } from '../../App';
import { serviceJobs, vehicles, customers } from '../../data/mockData';
import { Wrench, Clock, CheckCircle, AlertCircle } from 'lucide-react';

interface MechanicDashboardProps {
  mechanicId: string;
  onNavigate: (page: PageType, id?: string) => void;
}

export function MechanicDashboard({ mechanicId, onNavigate }: MechanicDashboardProps) {
  const myJobs = serviceJobs.filter(j => j.assignedMechanicId === mechanicId);
  const activeJobs = myJobs.filter(j => !['completed', 'closed'].includes(j.status));
  const completedToday = myJobs.filter(j => 
    j.status === 'completed' && 
    new Date(j.updatedAt).toDateString() === new Date().toDateString()
  ).length;

  const urgentJobs = activeJobs.filter(j => {
    const daysUntilDue = Math.ceil((new Date(j.estimatedCompletion).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
    return daysUntilDue <= 1;
  });

  const getVehicleById = (id: string) => vehicles.find(v => v.id === id);
  const getCustomerById = (id: string) => customers.find(c => c.id === id);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-slate-900 mb-2">My Dashboard</h1>
        <p className="text-slate-600">Your assigned jobs and daily tasks</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-600 mb-1">Active Jobs</p>
              <p className="text-slate-900">{activeJobs.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Wrench className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <p className="text-slate-500 mt-4">Jobs in progress</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-600 mb-1">Completed Today</p>
              <p className="text-slate-900">{completedToday}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <p className="text-slate-500 mt-4">Great work!</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-600 mb-1">Urgent Jobs</p>
              <p className="text-slate-900">{urgentJobs.length}</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-orange-600" />
            </div>
          </div>
          <p className="text-slate-500 mt-4">Due within 24 hours</p>
        </div>
      </div>

      {/* Urgent Jobs Alert */}
      {urgentJobs.length > 0 && (
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-orange-900">Urgent Attention Required</p>
              <p className="text-orange-700 mt-1">
                You have {urgentJobs.length} job{urgentJobs.length > 1 ? 's' : ''} due within the next 24 hours
              </p>
            </div>
          </div>
        </div>
      )}

      {/* My Assigned Jobs */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-slate-200">
          <h2 className="text-slate-900">My Assigned Jobs</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-slate-700">Priority</th>
                <th className="px-6 py-3 text-left text-slate-700">Job ID</th>
                <th className="px-6 py-3 text-left text-slate-700">Vehicle</th>
                <th className="px-6 py-3 text-left text-slate-700">Customer</th>
                <th className="px-6 py-3 text-left text-slate-700">Status</th>
                <th className="px-6 py-3 text-left text-slate-700">Due Date</th>
                <th className="px-6 py-3 text-left text-slate-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {activeJobs.map((job) => {
                const vehicle = getVehicleById(job.vehicleId);
                const customer = getCustomerById(job.customerId);
                const daysUntilDue = Math.ceil((new Date(job.estimatedCompletion).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
                const isUrgent = daysUntilDue <= 1;
                const isOverdue = daysUntilDue < 0;

                return (
                  <tr key={job.id} className={`hover:bg-slate-50 ${isOverdue ? 'bg-red-50' : isUrgent ? 'bg-orange-50' : ''}`}>
                    <td className="px-6 py-4">
                      {isOverdue ? (
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                          <span className="text-red-600">Overdue</span>
                        </div>
                      ) : isUrgent ? (
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                          <span className="text-orange-600">Urgent</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                          <span className="text-green-600">Normal</span>
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 text-slate-900">{job.id.toUpperCase()}</td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-slate-900">{vehicle?.plateNumber}</p>
                        <p className="text-slate-600">{vehicle?.brand} {vehicle?.model}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-slate-900">{customer?.name}</p>
                        <p className="text-slate-600">{customer?.phone}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full ${
                        job.status === 'in-progress' ? 'bg-purple-100 text-purple-800' :
                        job.status === 'waiting-parts' ? 'bg-yellow-100 text-yellow-800' :
                        job.status === 'diagnosed' ? 'bg-blue-100 text-blue-800' :
                        job.status === 'intake' ? 'bg-slate-100 text-slate-800' :
                        'bg-indigo-100 text-indigo-800'
                      }`}>
                        {job.status === 'waiting-parts' && <Clock className="w-3.5 h-3.5" />}
                        {job.status.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <p className={isOverdue ? 'text-red-600' : isUrgent ? 'text-orange-600' : 'text-slate-900'}>
                        {new Date(job.estimatedCompletion).toLocaleDateString()}
                      </p>
                      {isOverdue ? (
                        <p className="text-red-600">{Math.abs(daysUntilDue)} days overdue</p>
                      ) : isUrgent ? (
                        <p className="text-orange-600">{daysUntilDue} day{daysUntilDue !== 1 ? 's' : ''} left</p>
                      ) : (
                        <p className="text-slate-600">{daysUntilDue} days left</p>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => onNavigate('service-job-detail', job.id)}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                      >
                        Work on Job
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {activeJobs.length === 0 && (
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Wrench className="w-8 h-8 text-slate-400" />
            </div>
            <p className="text-slate-900 mb-2">No active jobs</p>
            <p className="text-slate-600">You don't have any assigned jobs at the moment</p>
          </div>
        )}
      </div>

      {/* Recently Completed */}
      {myJobs.filter(j => j.status === 'completed').length > 0 && (
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-slate-200">
            <h2 className="text-slate-900">Recently Completed</h2>
          </div>
          <div className="divide-y divide-slate-200">
            {myJobs
              .filter(j => j.status === 'completed')
              .slice(0, 5)
              .map((job) => {
                const vehicle = getVehicleById(job.vehicleId);
                const customer = getCustomerById(job.customerId);
                
                return (
                  <div key={job.id} className="p-6 flex items-center justify-between hover:bg-slate-50">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <p className="text-slate-900 mb-1">{vehicle?.plateNumber} - {customer?.name}</p>
                        <p className="text-slate-600">{job.diagnosisNotes.substring(0, 60)}...</p>
                        <p className="text-slate-500 mt-1">
                          Completed on {new Date(job.updatedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => onNavigate('service-job-detail', job.id)}
                      className="text-blue-600 hover:text-blue-700"
                    >
                      View Details
                    </button>
                  </div>
                );
              })}
          </div>
        </div>
      )}
    </div>
  );
}
