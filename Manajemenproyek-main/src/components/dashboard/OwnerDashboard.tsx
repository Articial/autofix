import { PageType } from '../../App';
import { serviceJobs, spareParts, mechanics, customers, vehicles } from '../../data/mockData';
import { Wrench, CheckCircle, Package, Users, AlertTriangle, Clock } from 'lucide-react';

interface OwnerDashboardProps {
  onNavigate: (page: PageType, id?: string) => void;
}

export function OwnerDashboard({ onNavigate }: OwnerDashboardProps) {
  const activeJobs = serviceJobs.filter(j => !['completed', 'closed'].includes(j.status)).length;
  const completedToday = serviceJobs.filter(j => 
    j.status === 'completed' && 
    new Date(j.updatedAt).toDateString() === new Date().toDateString()
  ).length;
  const lowStockParts = spareParts.filter(p => p.stockQuantity <= p.minThreshold).length;
  const activeMechanics = mechanics.filter(m => m.status === 'active').length;

  const delayedJobs = serviceJobs.filter(j => 
    new Date(j.estimatedCompletion) < new Date() && 
    !['completed', 'closed'].includes(j.status)
  );

  const jobsByStatus = {
    intake: serviceJobs.filter(j => j.status === 'intake').length,
    diagnosed: serviceJobs.filter(j => j.status === 'diagnosed').length,
    'waiting-parts': serviceJobs.filter(j => j.status === 'waiting-parts').length,
    'in-progress': serviceJobs.filter(j => j.status === 'in-progress').length,
    'quality-check': serviceJobs.filter(j => j.status === 'quality-check').length,
    completed: serviceJobs.filter(j => j.status === 'completed').length,
  };

  const getVehicleById = (id: string) => vehicles.find(v => v.id === id);
  const getCustomerById = (id: string) => customers.find(c => c.id === id);
  const getMechanicById = (id: string) => mechanics.find(m => m.id === id);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-slate-900 mb-2">Dashboard</h1>
        <p className="text-slate-600">Overview of workshop operations</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-600 mb-1">Active Jobs</p>
              <p className="text-slate-900">{activeJobs}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Wrench className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <button
            onClick={() => onNavigate('service-jobs')}
            className="text-blue-600 hover:text-blue-700 mt-4 inline-flex items-center gap-1"
          >
            View all jobs →
          </button>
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
          <p className="text-slate-500 mt-4">Great progress!</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-600 mb-1">Low Stock Parts</p>
              <p className="text-slate-900">{lowStockParts}</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-orange-600" />
            </div>
          </div>
          <button
            onClick={() => onNavigate('inventory')}
            className="text-orange-600 hover:text-orange-700 mt-4 inline-flex items-center gap-1"
          >
            Check inventory →
          </button>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-600 mb-1">Active Mechanics</p>
              <p className="text-slate-900">{activeMechanics}/{mechanics.length}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <p className="text-slate-500 mt-4">Team status</p>
        </div>
      </div>

      {/* Alerts Section */}
      {(delayedJobs.length > 0 || lowStockParts > 0) && (
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-slate-200">
            <h2 className="text-slate-900">Alerts & Warnings</h2>
          </div>
          <div className="p-6 space-y-3">
            {delayedJobs.length > 0 && (
              <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-red-900">Delayed Service Jobs</p>
                  <p className="text-red-700 mt-1">
                    {delayedJobs.length} job{delayedJobs.length > 1 ? 's' : ''} past estimated completion date
                  </p>
                  <button
                    onClick={() => onNavigate('service-jobs')}
                    className="text-red-600 hover:text-red-700 mt-2 inline-flex items-center gap-1"
                  >
                    Review jobs →
                  </button>
                </div>
              </div>
            )}
            {lowStockParts > 0 && (
              <div className="flex items-start gap-3 p-4 bg-orange-50 border border-orange-200 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-orange-900">Low Inventory Warning</p>
                  <p className="text-orange-700 mt-1">
                    {lowStockParts} part{lowStockParts > 1 ? 's' : ''} at or below minimum threshold
                  </p>
                  <button
                    onClick={() => onNavigate('inventory')}
                    className="text-orange-600 hover:text-orange-700 mt-2 inline-flex items-center gap-1"
                  >
                    View inventory →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Job Status Overview */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-slate-200">
          <h2 className="text-slate-900">Job Status Overview</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <div className="text-center p-4 bg-slate-50 rounded-lg">
              <p className="text-slate-900">{jobsByStatus.intake}</p>
              <p className="text-slate-600 mt-1">Intake</p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <p className="text-slate-900">{jobsByStatus.diagnosed}</p>
              <p className="text-slate-600 mt-1">Diagnosed</p>
            </div>
            <div className="text-center p-4 bg-yellow-50 rounded-lg">
              <p className="text-slate-900">{jobsByStatus['waiting-parts']}</p>
              <p className="text-slate-600 mt-1">Waiting Parts</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <p className="text-slate-900">{jobsByStatus['in-progress']}</p>
              <p className="text-slate-600 mt-1">In Progress</p>
            </div>
            <div className="text-center p-4 bg-indigo-50 rounded-lg">
              <p className="text-slate-900">{jobsByStatus['quality-check']}</p>
              <p className="text-slate-600 mt-1">Quality Check</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <p className="text-slate-900">{jobsByStatus.completed}</p>
              <p className="text-slate-600 mt-1">Completed</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Jobs */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-slate-900">Recent Service Jobs</h2>
          <button
            onClick={() => onNavigate('service-jobs')}
            className="text-blue-600 hover:text-blue-700"
          >
            View all
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-slate-700">Job ID</th>
                <th className="px-6 py-3 text-left text-slate-700">Vehicle</th>
                <th className="px-6 py-3 text-left text-slate-700">Customer</th>
                <th className="px-6 py-3 text-left text-slate-700">Mechanic</th>
                <th className="px-6 py-3 text-left text-slate-700">Status</th>
                <th className="px-6 py-3 text-left text-slate-700">Est. Completion</th>
                <th className="px-6 py-3 text-left text-slate-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {serviceJobs.slice(0, 5).map((job) => {
                const vehicle = getVehicleById(job.vehicleId);
                const customer = getCustomerById(job.customerId);
                const mechanic = getMechanicById(job.assignedMechanicId);

                return (
                  <tr key={job.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4 text-slate-900">{job.id.toUpperCase()}</td>
                    <td className="px-6 py-4 text-slate-900">{vehicle?.plateNumber}</td>
                    <td className="px-6 py-4 text-slate-900">{customer?.name}</td>
                    <td className="px-6 py-4 text-slate-900">{mechanic?.name}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full ${
                        job.status === 'completed' ? 'bg-green-100 text-green-800' :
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
                    <td className="px-6 py-4 text-slate-900">
                      {new Date(job.estimatedCompletion).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => onNavigate('service-job-detail', job.id)}
                        className="text-blue-600 hover:text-blue-700"
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}