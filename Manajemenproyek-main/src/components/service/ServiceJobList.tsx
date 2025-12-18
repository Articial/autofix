import { useState } from 'react';
import { PageType, UserRole } from '../../App';
import { serviceJobs, vehicles, customers, mechanics } from '../../data/mockData';
import { Search, Filter, Plus, Clock, AlertCircle } from 'lucide-react';

interface ServiceJobListProps {
  onNavigate: (page: PageType, id?: string) => void;
  userRole: UserRole;
}

export function ServiceJobList({ onNavigate, userRole }: ServiceJobListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const getVehicleById = (id: string) => vehicles.find(v => v.id === id);
  const getCustomerById = (id: string) => customers.find(c => c.id === id);
  const getMechanicById = (id: string) => mechanics.find(m => m.id === id);

  const filteredJobs = serviceJobs.filter(job => {
    const vehicle = getVehicleById(job.vehicleId);
    const customer = getCustomerById(job.customerId);
    const mechanic = getMechanicById(job.assignedMechanicId);
    
    const matchesSearch = 
      job.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vehicle?.plateNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      mechanic?.name.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || job.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const isDelayed = (job: typeof serviceJobs[0]) => {
    return new Date(job.estimatedCompletion) < new Date() && !['completed', 'closed'].includes(job.status);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-slate-900 mb-2">Service Jobs</h1>
          <p className="text-slate-600">Manage all service and repair jobs</p>
        </div>
        {userRole === 'owner' && (
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Plus className="w-4 h-4" />
            New Service Job
          </button>
        )}
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-slate-200 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search by job ID, vehicle plate, customer, or mechanic..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-slate-600" />
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setStatusFilter('all')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  statusFilter === 'all'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setStatusFilter('intake')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  statusFilter === 'intake'
                    ? 'bg-slate-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Intake
              </button>
              <button
                onClick={() => setStatusFilter('diagnosed')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  statusFilter === 'diagnosed'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Diagnosed
              </button>
              <button
                onClick={() => setStatusFilter('waiting-parts')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  statusFilter === 'waiting-parts'
                    ? 'bg-yellow-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Waiting Parts
              </button>
              <button
                onClick={() => setStatusFilter('in-progress')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  statusFilter === 'in-progress'
                    ? 'bg-purple-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                In Progress
              </button>
              <button
                onClick={() => setStatusFilter('quality-check')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  statusFilter === 'quality-check'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Quality Check
              </button>
              <button
                onClick={() => setStatusFilter('completed')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  statusFilter === 'completed'
                    ? 'bg-green-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Completed
              </button>
            </div>
          </div>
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
                <th className="px-6 py-3 text-left text-slate-700">Total</th>
                <th className="px-6 py-3 text-left text-slate-700">Payment</th>
                <th className="px-6 py-3 text-left text-slate-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredJobs.map((job) => {
                const vehicle = getVehicleById(job.vehicleId);
                const customer = getCustomerById(job.customerId);
                const mechanic = getMechanicById(job.assignedMechanicId);
                const delayed = isDelayed(job);

                return (
                  <tr key={job.id} className={`hover:bg-slate-50 ${delayed ? 'bg-red-50' : ''}`}>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {delayed && <AlertCircle className="w-4 h-4 text-red-600" />}
                        <span className="text-slate-900">{job.id.toUpperCase()}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-slate-900">{vehicle?.plateNumber}</p>
                        <p className="text-slate-600">{vehicle?.brand} {vehicle?.model}</p>
                      </div>
                    </td>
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
                    <td className="px-6 py-4">
                      <p className={delayed ? 'text-red-600' : 'text-slate-900'}>
                        {new Date(job.estimatedCompletion).toLocaleDateString()}
                      </p>
                      {delayed && (
                        <p className="text-red-600">Delayed</p>
                      )}
                    </td>
                    <td className="px-6 py-4 text-slate-900">
                      ${job.totalCost.toFixed(2)}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full ${
                        job.paymentStatus === 'paid' ? 'bg-green-100 text-green-800' :
                        job.paymentStatus === 'partial' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-slate-100 text-slate-800'
                      }`}>
                        {job.paymentStatus.charAt(0).toUpperCase() + job.paymentStatus.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => onNavigate('service-job-detail', job.id)}
                        className="text-blue-600 hover:text-blue-700"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredJobs.length === 0 && (
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-slate-400" />
            </div>
            <p className="text-slate-900 mb-2">No jobs found</p>
            <p className="text-slate-600">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}
