import { PageType } from '../../App';
import { vehicles, customers, serviceJobs, mechanics } from '../../data/mockData';
import { ArrowLeft, Car, Calendar, CheckCircle, Clock, AlertCircle } from 'lucide-react';

interface VehicleDetailProps {
  vehicleId: string;
  onNavigate: (page: PageType, id?: string) => void;
}

export function VehicleDetail({ vehicleId, onNavigate }: VehicleDetailProps) {
  const vehicle = vehicles.find(v => v.id === vehicleId);
  const customer = vehicle ? customers.find(c => c.id === vehicle.customerId) : null;
  const vehicleJobs = vehicle ? serviceJobs.filter(j => j.vehicleId === vehicle.id).sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  ) : [];

  if (!vehicle || !customer) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-600">Vehicle not found</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <button
          onClick={() => onNavigate('customer-detail', customer.id)}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Customer
        </button>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-slate-900 mb-2">{vehicle.brand} {vehicle.model}</h1>
            <p className="text-slate-600">{vehicle.plateNumber} • {vehicle.year}</p>
          </div>
          <button className="px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors">
            Edit Vehicle
          </button>
        </div>
      </div>

      {/* Vehicle Information */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-slate-200">
          <h2 className="text-slate-900">Vehicle Information</h2>
        </div>
        <div className="p-6">
          <div className="flex items-start gap-6 mb-6">
            <div className="w-24 h-24 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Car className="w-12 h-12 text-slate-600" />
            </div>
            <div className="grid grid-cols-2 gap-x-12 gap-y-4 flex-1">
              <div>
                <p className="text-slate-600 mb-1">Plate Number</p>
                <p className="text-slate-900">{vehicle.plateNumber}</p>
              </div>
              <div>
                <p className="text-slate-600 mb-1">VIN</p>
                <p className="text-slate-900">{vehicle.vin}</p>
              </div>
              <div>
                <p className="text-slate-600 mb-1">Brand & Model</p>
                <p className="text-slate-900">{vehicle.brand} {vehicle.model}</p>
              </div>
              <div>
                <p className="text-slate-600 mb-1">Year</p>
                <p className="text-slate-900">{vehicle.year}</p>
              </div>
              <div>
                <p className="text-slate-600 mb-1">Color</p>
                <p className="text-slate-900">{vehicle.color}</p>
              </div>
              <div>
                <p className="text-slate-600 mb-1">Total Services</p>
                <p className="text-slate-900">{vehicleJobs.length}</p>
              </div>
            </div>
          </div>
          
          <div className="pt-6 border-t border-slate-200">
            <p className="text-slate-600 mb-1">Owner</p>
            <div className="flex items-center justify-between">
              <p className="text-slate-900">{customer.name}</p>
              <button
                onClick={() => onNavigate('customer-detail', customer.id)}
                className="text-blue-600 hover:text-blue-700"
              >
                View Customer Profile
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Service History Timeline */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-slate-900">Service History Timeline</h2>
          <button className="text-blue-600 hover:text-blue-700">+ New Service Job</button>
        </div>
        {vehicleJobs.length > 0 ? (
          <div className="p-6">
            <div className="space-y-6">
              {vehicleJobs.map((job, index) => {
                const mechanic = mechanics.find(m => m.id === job.assignedMechanicId);
                const isLast = index === vehicleJobs.length - 1;
                
                return (
                  <div key={job.id} className="relative">
                    {!isLast && (
                      <div className="absolute left-5 top-12 bottom-0 w-0.5 bg-slate-200"></div>
                    )}
                    <div className="flex gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                        job.status === 'completed' ? 'bg-green-100' :
                        job.status === 'in-progress' ? 'bg-purple-100' :
                        job.status === 'waiting-parts' ? 'bg-yellow-100' :
                        'bg-slate-100'
                      }`}>
                        {job.status === 'completed' ? (
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        ) : job.status === 'in-progress' ? (
                          <Clock className="w-5 h-5 text-purple-600" />
                        ) : job.status === 'waiting-parts' ? (
                          <AlertCircle className="w-5 h-5 text-yellow-600" />
                        ) : (
                          <Calendar className="w-5 h-5 text-slate-600" />
                        )}
                      </div>
                      <div className="flex-1 pb-6">
                        <div className="bg-slate-50 rounded-lg p-4">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <p className="text-slate-900 mb-1">
                                {job.diagnosisNotes}
                              </p>
                              <p className="text-slate-600">
                                Mechanic: {mechanic?.name} • Job ID: {job.id.toUpperCase()}
                              </p>
                            </div>
                            <span className={`inline-flex items-center px-3 py-1 rounded-full flex-shrink-0 ml-4 ${
                              job.status === 'completed' ? 'bg-green-100 text-green-800' :
                              job.status === 'in-progress' ? 'bg-purple-100 text-purple-800' :
                              job.status === 'waiting-parts' ? 'bg-yellow-100 text-yellow-800' :
                              job.status === 'diagnosed' ? 'bg-blue-100 text-blue-800' :
                              'bg-slate-100 text-slate-800'
                            }`}>
                              {job.status.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                            </span>
                          </div>
                          <div className="grid grid-cols-4 gap-4 pt-3 border-t border-slate-200">
                            <div>
                              <p className="text-slate-600 mb-1">Date</p>
                              <p className="text-slate-900">
                                {new Date(job.createdAt).toLocaleDateString()}
                              </p>
                            </div>
                            <div>
                              <p className="text-slate-600 mb-1">Labor Cost</p>
                              <p className="text-slate-900">${job.laborCost.toFixed(2)}</p>
                            </div>
                            <div>
                              <p className="text-slate-600 mb-1">Parts Cost</p>
                              <p className="text-slate-900">${job.partsCost.toFixed(2)}</p>
                            </div>
                            <div>
                              <p className="text-slate-600 mb-1">Total Cost</p>
                              <p className="text-slate-900">${job.totalCost.toFixed(2)}</p>
                            </div>
                          </div>
                          <div className="mt-3">
                            <button
                              onClick={() => onNavigate('service-job-detail', job.id)}
                              className="text-blue-600 hover:text-blue-700"
                            >
                              View Full Details →
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-8 h-8 text-slate-400" />
            </div>
            <p className="text-slate-900 mb-2">No service history</p>
            <p className="text-slate-600">This vehicle hasn't been serviced yet</p>
          </div>
        )}
      </div>
    </div>
  );
}
