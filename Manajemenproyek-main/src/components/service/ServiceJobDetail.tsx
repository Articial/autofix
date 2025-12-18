import { useState, useEffect } from 'react';
import { supabase } from '../../supabase/client';
import { PageType, UserRole } from '../../App';
import { JobStatus, serviceJobs, vehicles, customers, mechanics, workLogs, partsUsed, spareParts } from '../../data/mockData';
import { ArrowLeft, Car, User, Clock, DollarSign, Package, Edit, Save } from 'lucide-react';
import { toast } from 'sonner';

interface ServiceJobDetailProps {
  jobId: string;
  onNavigate: (page: PageType, id?: string) => void;
  userRole: UserRole;
}

export function ServiceJobDetail({ jobId, onNavigate, userRole }: ServiceJobDetailProps) {
  const [loading, setLoading] = useState(true);
  const [job, setJob] = useState<any>(null);
  const [vehicle, setVehicle] = useState<any>(null);
  const [customer, setCustomer] = useState<any>(null);
  const [mechanic, setMechanic] = useState<any>(null);
  const [jobLogs, setJobLogs] = useState<any[]>([]);
  const [jobParts, setJobParts] = useState<any[]>([]);

  const [isEditingDiagnosis, setIsEditingDiagnosis] = useState(false);
  const [diagnosisNotes, setDiagnosisNotes] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<JobStatus>('intake');
  const [newWorkLog, setNewWorkLog] = useState('');

  // Add Part State
  const [isAddingPart, setIsAddingPart] = useState(false);
  const [selectedPartId, setSelectedPartId] = useState('');
  const [partQuantity, setPartQuantity] = useState(1);

  useEffect(() => {
    fetchJobDetails();
  }, [jobId]);

  const fetchJobDetails = async () => {
    try {
      setLoading(true);

      // Try fetching from Supabase first
      const { data: jobData, error: jobError } = await supabase
        .from('service_jobs')
        .select('*')
        .eq('id', jobId)
        .single();

      if (jobError || !jobData) {
        throw new Error('Supabase fetch failed, falling back to mock data');
      }

      setJob(jobData);
      setDiagnosisNotes(jobData.diagnosis_notes || jobData.diagnosisNotes || '');
      setSelectedStatus(jobData.status);

      // Fetch Vehicle
      if (jobData.vehicle_id || jobData.vehicleId) {
        const { data: vData } = await supabase
          .from('vehicles')
          .select('*')
          .eq('id', jobData.vehicle_id || jobData.vehicleId)
          .single();
        setVehicle(vData);
      }

      // Fetch Customer
      if (jobData.customer_id || jobData.customerId) {
        const { data: cData } = await supabase
          .from('customers')
          .select('*')
          .eq('id', jobData.customer_id || jobData.customerId)
          .single();
        setCustomer(cData);
      }

      // Fetch Mechanic
      if (jobData.assigned_mechanic_id || jobData.assignedMechanicId) {
        const { data: mData } = await supabase
          .from('mechanics')
          .select('*')
          .eq('id', jobData.assigned_mechanic_id || jobData.assignedMechanicId)
          .single();
        setMechanic(mData);
      }

      // Fetch Logs
      const { data: lData } = await supabase
        .from('work_logs')
        .select('*')
        .eq('job_id', jobId)
        .order('timestamp', { ascending: false });
      setJobLogs(lData || []);

      // Fetch Parts
      const { data: pData, error: pError } = await supabase
        .from('parts_used')
        .select(`
          *,
          spare_parts (
            name,
            unit_price
          )
        `)
        .eq('job_id', jobId);

      if (!pError) {
        setJobParts(pData || []);
      } else {
        const { data: simpleParts } = await supabase.from('parts_used').select('*').eq('job_id', jobId);
        setJobParts(simpleParts || []);
      }

    } catch (error) {
      console.warn('Supabase fetch failed or not configured, using mock data:', error);

      // Fallback to Mock Data
      // Import these at the top if not already imported, but for now accessing from imports we add
      const mockJob = serviceJobs.find(j => j.id === jobId);

      if (mockJob) {
        setJob(mockJob);
        setDiagnosisNotes(mockJob.diagnosisNotes);
        setSelectedStatus(mockJob.status);

        const mockVehicle = vehicles.find(v => v.id === mockJob.vehicleId);
        setVehicle(mockVehicle);

        const mockCustomer = customers.find(c => c.id === mockJob.customerId);
        setCustomer(mockCustomer);

        const mockMechanic = mechanics.find(m => m.id === mockJob.assignedMechanicId);
        setMechanic(mockMechanic);

        const mockLogs = workLogs
          .filter(l => l.jobId === jobId)
          .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
        setJobLogs(mockLogs);

        const mockParts = partsUsed.filter(p => p.jobId === jobId).map(p => {
          // Enrich with spare part name for display
          const sparePart = spareParts.find(sp => sp.id === p.partId);
          return {
            ...p,
            spare_parts: {
              name: sparePart?.name || 'Unknown Part',
              unit_price: p.unitPrice
            }
          };
        });
        setJobParts(mockParts);

      } else {
        toast.error('Job not found in local data');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSaveDiagnosis = async () => {
    try {
      const { error } = await supabase
        .from('service_jobs')
        .update({ diagnosis_notes: diagnosisNotes })
        .eq('id', jobId);

      if (error) throw error;

      setJob({ ...job, diagnosis_notes: diagnosisNotes });
      setIsEditingDiagnosis(false);
      toast.success('Diagnosis notes saved successfully');
    } catch (error) {
      console.warn('Supabase update failed, using local mock update:', error);

      // Local Fallback
      const mockJobIndex = serviceJobs.findIndex(j => j.id === jobId);
      if (mockJobIndex >= 0) {
        serviceJobs[mockJobIndex].diagnosisNotes = diagnosisNotes;
        // Also update the local state to reflect change immediately
        setJob({ ...job, diagnosisNotes: diagnosisNotes, diagnosis_notes: diagnosisNotes });
        setIsEditingDiagnosis(false);
        toast.success('Diagnosis notes saved (Local)');
      } else {
        toast.error('Failed to save diagnosis notes');
      }
    }
  };

  const handleStatusUpdate = async () => {
    try {
      const { error } = await supabase
        .from('service_jobs')
        .update({ status: selectedStatus })
        .eq('id', jobId);

      if (error) throw error;

      setJob({ ...job, status: selectedStatus });

      // Auto-log the status change
      await supabase.from('work_logs').insert({
        job_id: jobId,
        action: `Status updated to ${selectedStatus}`,
        user_name: 'System',
        timestamp: new Date().toISOString()
      });

      fetchJobDetails(); // Refresh logs
      toast.success(`Job status updated to: ${selectedStatus}`);
    } catch (error) {
      console.warn('Supabase update failed, using local mock update:', error);

      // Local Fallback
      const mockJobIndex = serviceJobs.findIndex(j => j.id === jobId);
      if (mockJobIndex >= 0) {
        serviceJobs[mockJobIndex].status = selectedStatus;

        // Add mock log
        const newLog = {
          id: `wl-${Date.now()}`,
          jobId: jobId,
          userId: 'system',
          userName: 'System',
          action: `Status updated to ${selectedStatus}`,
          timestamp: new Date().toISOString()
        };
        workLogs.unshift(newLog); // Add to beginning of mock array

        setJob({ ...job, status: selectedStatus });
        // Refresh logs from modified mock data
        const currentLogs = workLogs
          .filter(l => l.jobId === jobId)
          .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
        setJobLogs(currentLogs);

        toast.success(`Job status updated to: ${selectedStatus} (Local)`);
      } else {
        toast.error('Failed to update status');
      }
    }
  };

  const handleMarkAsPaid = async () => {
    try {
      const { error } = await supabase
        .from('service_jobs')
        .update({ payment_status: 'paid' })
        .eq('id', jobId);

      if (error) throw error;

      setJob({ ...job, payment_status: 'paid' });
      toast.success('Marked as paid');
    } catch (error) {
      console.warn('Supabase update failed, using local mock update:', error);

      // Local Fallback
      const mockJobIndex = serviceJobs.findIndex(j => j.id === jobId);
      if (mockJobIndex >= 0) {
        serviceJobs[mockJobIndex].paymentStatus = 'paid';
        setJob({ ...job, paymentStatus: 'paid', payment_status: 'paid' });
        toast.success('Marked as paid (Local)');
      } else {
        toast.error('Failed to update payment status');
      }
    }
  };

  const handleAddWorkLog = async () => {
    if (!newWorkLog.trim()) return;

    try {
      const { error } = await supabase
        .from('work_logs')
        .insert({
          job_id: jobId,
          action: newWorkLog,
          user_name: 'Current User',
          timestamp: new Date().toISOString()
        });

      if (error) throw error;

      setNewWorkLog('');
      fetchJobDetails(); // Refresh logs
      toast.success('Work log added successfully');
    } catch (error) {
      console.warn('Supabase update failed, using local mock update:', error);

      // Local Fallback
      const newLog = {
        id: `wl-${Date.now()}`,
        jobId: jobId,
        userId: 'currentUser', // Mock ID
        userName: 'Current User',
        action: newWorkLog,
        timestamp: new Date().toISOString()
      };

      workLogs.unshift(newLog);

      setNewWorkLog('');

      // Update local state logs
      const currentLogs = workLogs
        .filter(l => l.jobId === jobId)
        .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
      setJobLogs(currentLogs);

      toast.success('Work log added successfully (Local)');
    }
  };

  const handleAddPart = async () => {
    if (!selectedPartId || partQuantity <= 0) {
      toast.error('Please select a part and valid quantity');
      return;
    }

    const selectedPart = spareParts.find(p => p.id === selectedPartId);
    if (!selectedPart) return;

    try {
      // 1. Add to parts_used
      const { error: partError } = await supabase
        .from('parts_used')
        .insert({
          job_id: jobId,
          part_id: selectedPartId,
          quantity: partQuantity,
          unit_price: selectedPart.unitPrice
        });

      if (partError) throw partError;

      // 2. Update Service Job Totals (Calculated on server usually, but we update locally)
      // For now just success message, refetching would handle totals if logic existed

      setIsAddingPart(false);
      setSelectedPartId('');
      setPartQuantity(1);
      fetchJobDetails(); // Refresh list
      toast.success('Part added successfully');

    } catch (error) {
      console.warn('Supabase update failed, using local mock update:', error);

      // Local Fallback
      const newPartUsed = {
        id: `pu-${Date.now()}`,
        jobId: jobId,
        partId: selectedPartId,
        quantity: partQuantity,
        unitPrice: selectedPart.unitPrice,
      };

      partsUsed.push(newPartUsed);

      // Update local state for immediate feedback
      setJobParts(prev => [
        ...prev,
        {
          ...newPartUsed,
          spare_parts: { name: selectedPart.name, unit_price: selectedPart.unitPrice }
        }
      ]);

      // Update costs on the main job object locally
      const additionalCost = selectedPart.unitPrice * partQuantity;
      setJob(prev => ({
        ...prev,
        partsCost: (prev.partsCost || 0) + additionalCost,
        totalCost: (prev.totalCost || 0) + additionalCost
      }));

      setIsAddingPart(false);
      setSelectedPartId('');
      setPartQuantity(1);
      toast.success('Part added successfully (Local)');
    }
  };

  if (loading) {
    return <div className="p-12 text-center text-slate-500">Loading job details...</div>;
  }

  if (!job || !vehicle || !customer || !mechanic) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-600">Service job not found or incomplete data.</p>
        <button onClick={() => window.location.reload()} className="text-blue-600 hover:underline mt-2">Retry</button>
      </div>
    );
  }

  const canEdit = userRole === 'owner' || (userRole === 'mechanic' && ['intake', 'diagnosed', 'in-progress', 'quality-check'].includes(job.status));

  // Determine display values (handling potential camelCase vs snake_case from DB)
  const jobStatus = job.status;
  const jobCreatedAt = job.createdAt || job.created_at;
  const jobUpdatedAt = job.updatedAt || job.updated_at;
  const jobCompletion = job.estimatedCompletion || job.estimated_completion;
  const jobLaborCost = job.laborCost || job.labor_cost || 0;
  const jobPartsCost = job.partsCost || job.parts_cost || 0;
  const jobTotalCost = job.totalCost || job.total_cost || 0;
  const jobPaymentStatus = job.paymentStatus || job.payment_status;

  return (
    <div className="space-y-6">
      <div>
        <button
          onClick={() => onNavigate('service-jobs')}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Service Jobs
        </button>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-slate-900 mb-2">Service Job {job.id.toUpperCase()}</h1>
            <p className="text-slate-600">Created on {new Date(jobCreatedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
          <span className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg ${jobStatus === 'completed' ? 'bg-green-100 text-green-800' :
            jobStatus === 'in-progress' ? 'bg-purple-100 text-purple-800' :
              jobStatus === 'waiting-parts' ? 'bg-yellow-100 text-yellow-800' :
                jobStatus === 'diagnosed' ? 'bg-blue-100 text-blue-800' :
                  jobStatus === 'intake' ? 'bg-slate-100 text-slate-800' :
                    'bg-indigo-100 text-indigo-800'
            }`}>
            {jobStatus?.split('-').map((w: string) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Main Information */}
        <div className="lg:col-span-2 space-y-6">
          {/* Vehicle & Customer Info */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-slate-200">
              <h2 className="text-slate-900">Vehicle & Customer Information</h2>
            </div>
            <div className="p-6 grid grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Car className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-slate-600 mb-1">Vehicle</p>
                    <p className="text-slate-900">{vehicle.plateNumber || vehicle.plate_number}</p>
                    <p className="text-slate-700">{vehicle.brand} {vehicle.model} ({vehicle.year})</p>
                    <button
                      onClick={() => onNavigate('vehicle-detail', vehicle.id)}
                      className="text-blue-600 hover:text-blue-700 mt-2"
                    >
                      View Vehicle History →
                    </button>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <User className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-slate-600 mb-1">Customer</p>
                    <p className="text-slate-900">{customer.name}</p>
                    <p className="text-slate-700">{customer.phone}</p>
                    <button
                      onClick={() => onNavigate('customer-detail', customer.id)}
                      className="text-blue-600 hover:text-blue-700 mt-2"
                    >
                      View Customer Profile →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Diagnosis Notes */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-slate-900">Diagnosis & Notes</h2>
              {canEdit && !isEditingDiagnosis && (
                <button
                  onClick={() => setIsEditingDiagnosis(true)}
                  className="flex items-center gap-2 text-blue-600 hover:text-blue-700"
                >
                  <Edit className="w-4 h-4" />
                  Edit
                </button>
              )}
            </div>
            <div className="p-6">
              {isEditingDiagnosis ? (
                <div>
                  <textarea
                    value={diagnosisNotes}
                    onChange={(e) => setDiagnosisNotes(e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent min-h-32"
                    placeholder="Enter diagnosis notes..."
                  />
                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={handleSaveDiagnosis}
                      className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                      <Save className="w-4 h-4" />
                      Save Notes
                    </button>
                    <button
                      onClick={() => {
                        setIsEditingDiagnosis(false);
                        setDiagnosisNotes(job.diagnosis_notes || job.diagnosisNotes || '');
                      }}
                      className="px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <p className="text-slate-700 whitespace-pre-wrap">{diagnosisNotes || 'No diagnosis notes.'}</p>
              )}
            </div>
          </div>

          {/* Spare Parts Used */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-slate-900">Spare Parts Used</h2>
              {canEdit && !isAddingPart && (
                <button
                  onClick={() => setIsAddingPart(true)}
                  className="text-blue-600 hover:text-blue-700"
                >
                  + Add Part
                </button>
              )}
            </div>

            {isAddingPart && (
              <div className="p-6 bg-slate-50 border-b border-slate-200">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="md:col-span-2">
                    <label className="block text-slate-700 mb-2">Select Part</label>
                    <select
                      value={selectedPartId}
                      onChange={(e) => setSelectedPartId(e.target.value)}
                      className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">-- Choose a part --</option>
                      {spareParts.map(part => (
                        <option key={part.id} value={part.id}>
                          {part.name} (${part.unitPrice.toFixed(2)}) - {part.stockQuantity} in stock
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-700 mb-2">Quantity</label>
                    <input
                      type="number"
                      min="1"
                      value={partQuantity}
                      onChange={(e) => setPartQuantity(parseInt(e.target.value) || 0)}
                      className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={handleAddPart}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Add Part
                  </button>
                  <button
                    onClick={() => {
                      setIsAddingPart(false);
                      setSelectedPartId('');
                      setPartQuantity(1);
                    }}
                    className="px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
            {jobParts.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-slate-700">Part Name</th>
                      <th className="px-6 py-3 text-left text-slate-700">Quantity</th>
                      <th className="px-6 py-3 text-left text-slate-700">Unit Price</th>
                      <th className="px-6 py-3 text-left text-slate-700">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {jobParts.map((part) => {
                      const partName = part.spare_parts?.name || 'Unknown Part';
                      const unitPrice = part.unitPrice || part.unit_price || part.spare_parts?.unit_price || 0;
                      return (
                        <tr key={part.id}>
                          <td className="px-6 py-4 text-slate-900">{partName}</td>
                          <td className="px-6 py-4 text-slate-900">{part.quantity}</td>
                          <td className="px-6 py-4 text-slate-900">${unitPrice.toFixed(2)}</td>
                          <td className="px-6 py-4 text-slate-900">${(part.quantity * unitPrice).toFixed(2)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-12 text-center">
                <Package className="w-12 h-12 text-slate-400 mx-auto mb-3" />
                <p className="text-slate-600">No parts used yet</p>
              </div>
            )}
          </div>

          {/* Work Log */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-slate-200">
              <h2 className="text-slate-900">Work Log & Updates</h2>
            </div>
            <div className="p-6">
              {canEdit && (
                <div className="mb-6 p-4 bg-slate-50 rounded-lg">
                  <label className="block text-slate-700 mb-2">Add Work Log Entry</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newWorkLog}
                      onChange={(e) => setNewWorkLog(e.target.value)}
                      placeholder="Describe the work completed..."
                      className="flex-1 px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <button
                      onClick={handleAddWorkLog}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                      Add Log
                    </button>
                  </div>
                </div>
              )}

              <div className="space-y-4">
                {jobLogs.map((log) => (
                  <div key={log.id} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                      <div className="w-0.5 h-full bg-slate-200 mt-2"></div>
                    </div>
                    <div className="flex-1 pb-4">
                      <p className="text-slate-900">{log.action}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <p className="text-slate-600">{log.userName || log.user_name}</p>
                        <span className="text-slate-400">•</span>
                        <p className="text-slate-600">
                          {new Date(log.timestamp).toLocaleString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            hour: 'numeric',
                            minute: '2-digit',
                          })}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Status & Costs */}
        <div className="space-y-6">
          {/* Job Status Control */}
          {canEdit && (
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b border-slate-200">
                <h2 className="text-slate-900">Update Status</h2>
              </div>
              <div className="p-6">
                <label className="block text-slate-700 mb-2">Job Status</label>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value as JobStatus)}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-4"
                >
                  <option value="intake">Intake</option>
                  <option value="diagnosed">Diagnosed</option>
                  <option value="waiting-parts">Waiting Parts</option>
                  <option value="in-progress">In Progress</option>
                  <option value="quality-check">Quality Check</option>
                  <option value="completed">Completed</option>
                  <option value="closed">Closed</option>
                </select>
                <button
                  onClick={handleStatusUpdate}
                  className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Update Status
                </button>
              </div>
            </div>
          )}

          {/* Assigned Mechanic */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-slate-200">
              <h2 className="text-slate-900">Assigned Mechanic</h2>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white">{mechanic.name?.charAt(0)}</span>
                </div>
                <div>
                  <p className="text-slate-900">{mechanic.name}</p>
                  <p className="text-slate-600">{mechanic.specialization}</p>
                </div>
              </div>
              <span className={`inline-flex items-center px-3 py-1 rounded-full ${mechanic.status === 'active' ? 'bg-green-100 text-green-800' :
                mechanic.status === 'on-break' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-slate-100 text-slate-800'
                }`}>
                {mechanic.status?.split('-').map((w: string) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
              </span>
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-slate-200">
              <h2 className="text-slate-900">Timeline</h2>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-slate-400" />
                <div>
                  <p className="text-slate-600">Created</p>
                  <p className="text-slate-900">
                    {new Date(jobCreatedAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-slate-400" />
                <div>
                  <p className="text-slate-600">Last Updated</p>
                  <p className="text-slate-900">
                    {new Date(jobUpdatedAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-slate-400" />
                <div>
                  <p className="text-slate-600">Est. Completion</p>
                  <p className="text-slate-900">
                    {jobCompletion ? new Date(jobCompletion).toLocaleDateString() : 'N/A'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Cost Breakdown */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-slate-200">
              <h2 className="text-slate-900">Cost Breakdown</h2>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-slate-400" />
                  <span className="text-slate-700">Labor Cost</span>
                </div>
                <span className="text-slate-900">${Number(jobLaborCost).toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Package className="w-5 h-5 text-slate-400" />
                  <span className="text-slate-700">Parts Cost</span>
                </div>
                <span className="text-slate-900">${Number(jobPartsCost).toFixed(2)}</span>
              </div>
              <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                <span className="text-slate-900">Total Cost</span>
                <span className="text-slate-900">${Number(jobTotalCost).toFixed(2)}</span>
              </div>
              <div className="pt-4 border-t border-slate-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-700">Payment Status</span>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full ${jobPaymentStatus === 'paid' ? 'bg-green-100 text-green-800' :
                    jobPaymentStatus === 'partial' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-slate-100 text-slate-800'
                    }`}>
                    {jobPaymentStatus ? (jobPaymentStatus.charAt(0).toUpperCase() + jobPaymentStatus.slice(1)) : 'Unknown'}
                  </span>
                </div>
                {userRole === 'owner' && jobPaymentStatus !== 'paid' && (
                  <button
                    onClick={handleMarkAsPaid}
                    className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 mt-2">
                    Mark as Paid
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
