import { PageType } from '../../App';
import { customers, vehicles, serviceJobs } from '../../data/mockData';
import { ArrowLeft, Phone, Mail, MapPin, Car, Edit } from 'lucide-react';

interface CustomerDetailProps {
  customerId: string;
  onNavigate: (page: PageType, id?: string) => void;
}

export function CustomerDetail({ customerId, onNavigate }: CustomerDetailProps) {
  const customer = customers.find(c => c.id === customerId);
  const customerVehicles = vehicles.filter(v => v.customerId === customerId);
  const customerJobs = serviceJobs.filter(j => j.customerId === customerId);

  if (!customer) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-600">Customer not found</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <button
          onClick={() => onNavigate('customers')}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Customers
        </button>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-slate-900 mb-2">{customer.name}</h1>
            <p className="text-slate-600">Customer Profile</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors">
            <Edit className="w-4 h-4" />
            Edit Profile
          </button>
        </div>
      </div>

      {/* Customer Information */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-slate-200">
          <h2 className="text-slate-900">Contact Information</h2>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Phone className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-slate-600 mb-1">Phone</p>
              <p className="text-slate-900">{customer.phone}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Mail className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-slate-600 mb-1">Email</p>
              <p className="text-slate-900">{customer.email}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 md:col-span-2">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <MapPin className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-slate-600 mb-1">Address</p>
              <p className="text-slate-900">{customer.address}</p>
            </div>
          </div>
          <div>
            <p className="text-slate-600 mb-1">Customer Since</p>
            <p className="text-slate-900">{new Date(customer.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
          <div>
            <p className="text-slate-600 mb-1">Total Service Jobs</p>
            <p className="text-slate-900">{customerJobs.length}</p>
          </div>
        </div>
      </div>

      {/* Vehicles */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-slate-900">Vehicles</h2>
          <button className="text-blue-600 hover:text-blue-700">+ Add Vehicle</button>
        </div>
        {customerVehicles.length > 0 ? (
          <div className="divide-y divide-slate-200">
            {customerVehicles.map((vehicle) => {
              const vehicleJobs = serviceJobs.filter(j => j.vehicleId === vehicle.id);
              return (
                <div key={vehicle.id} className="p-6 flex items-center justify-between hover:bg-slate-50">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Car className="w-8 h-8 text-slate-600" />
                    </div>
                    <div>
                      <p className="text-slate-900 mb-1">{vehicle.brand} {vehicle.model} ({vehicle.year})</p>
                      <p className="text-slate-600 mb-2">{vehicle.plateNumber} • {vehicle.color}</p>
                      <p className="text-slate-500">VIN: {vehicle.vin}</p>
                      <p className="text-slate-500 mt-1">{vehicleJobs.length} service job{vehicleJobs.length !== 1 ? 's' : ''}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => onNavigate('vehicle-detail', vehicle.id)}
                    className="text-blue-600 hover:text-blue-700"
                  >
                    View Details
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Car className="w-8 h-8 text-slate-400" />
            </div>
            <p className="text-slate-900 mb-2">No vehicles registered</p>
            <p className="text-slate-600">Add a vehicle to get started</p>
          </div>
        )}
      </div>

      {/* Service History */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-slate-200">
          <h2 className="text-slate-900">Service History</h2>
        </div>
        {customerJobs.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-left text-slate-700">Date</th>
                  <th className="px-6 py-3 text-left text-slate-700">Vehicle</th>
                  <th className="px-6 py-3 text-left text-slate-700">Service</th>
                  <th className="px-6 py-3 text-left text-slate-700">Status</th>
                  <th className="px-6 py-3 text-left text-slate-700">Total</th>
                  <th className="px-6 py-3 text-left text-slate-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {customerJobs.map((job) => {
                  const vehicle = vehicles.find(v => v.id === job.vehicleId);
                  return (
                    <tr key={job.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4 text-slate-900">
                        {new Date(job.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-slate-900">
                        {vehicle?.plateNumber}
                      </td>
                      <td className="px-6 py-4 text-slate-700">
                        {job.diagnosisNotes.substring(0, 50)}...
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full ${
                          job.status === 'completed' ? 'bg-green-100 text-green-800' :
                          job.status === 'in-progress' ? 'bg-purple-100 text-purple-800' :
                          'bg-slate-100 text-slate-800'
                        }`}>
                          {job.status.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-900">
                        ${job.totalCost.toFixed(2)}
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
        ) : (
          <div className="p-12 text-center">
            <p className="text-slate-600">No service history available</p>
          </div>
        )}
      </div>
    </div>
  );
}
