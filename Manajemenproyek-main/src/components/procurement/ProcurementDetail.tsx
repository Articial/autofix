import { useState } from 'react';
import { PageType, UserRole } from '../../App';
import { procurementRequests, spareParts, ProcurementStatus } from '../../data/mockData';
import { ArrowLeft, Package, Calendar, User, FileText } from 'lucide-react';
import { supabase } from '../../supabase/client';
import { toast } from 'sonner';

interface ProcurementDetailProps {
  requestId: string;
  onNavigate: (page: PageType, id?: string) => void;
  userRole: UserRole;
}

export function ProcurementDetail({ requestId, onNavigate, userRole }: ProcurementDetailProps) {
  // Initialize state from mock data
  const [request, setRequest] = useState(() => procurementRequests.find(r => r.id === requestId));
  const part = request ? spareParts.find(p => p.id === request.partId) : null;

  const [selectedStatus, setSelectedStatus] = useState<ProcurementStatus>(request?.status || 'requested');
  const [expectedDelivery, setExpectedDelivery] = useState(request?.expectedDelivery || '');

  if (!request || !part) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-600">Procurement request not found</p>
      </div>
    );
  }

  const canEdit = userRole === 'owner' || userRole === 'supplier';
  const estimatedCost = request.quantity * part.unitPrice;

  const handleUpdateStatus = async () => {
    try {
      if (!request) return;

      const updates: any = { status: selectedStatus };
      if (selectedStatus === 'ordered' || selectedStatus === 'received') {
        updates.expected_delivery = expectedDelivery;
      }

      const { error } = await supabase
        .from('procurement_requests')
        .update(updates)
        .eq('id', requestId);

      if (error) throw error;

      // Update local state on success
      setRequest(prev => prev ? {
        ...prev,
        status: selectedStatus,
        expectedDelivery: (selectedStatus === 'ordered' || selectedStatus === 'received') ? expectedDelivery : prev.expectedDelivery
      } : prev);

      toast.success(`Procurement request updated to: ${selectedStatus}`);
    } catch (error) {
      console.warn('Supabase update failed, using local mock update:', error);

      // Local Fallback
      if (request) {
        // 1. Update Persistent Mock Data
        const mockRequestIndex = procurementRequests.findIndex(r => r.id === requestId);
        if (mockRequestIndex >= 0) {
          procurementRequests[mockRequestIndex].status = selectedStatus;
          if (selectedStatus === 'ordered' || selectedStatus === 'received') {
            procurementRequests[mockRequestIndex].expectedDelivery = expectedDelivery;
          }
        }

        // 2. Update Component State (triggers re-render)
        setRequest(prev => prev ? {
          ...prev,
          status: selectedStatus,
          expectedDelivery: (selectedStatus === 'ordered' || selectedStatus === 'received') ? expectedDelivery : prev.expectedDelivery
        } : prev);

        toast.success(`Procurement request updated to: ${selectedStatus} (Local)`);
      } else {
        toast.error('Failed to update request');
      }
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <button
          onClick={() => onNavigate('procurement')}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Procurement
        </button>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-slate-900 mb-2">Procurement Request {request.id.toUpperCase()}</h1>
            <p className="text-slate-600">
              Requested on {new Date(request.requestedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
          <span className={`inline-flex items-center px-4 py-2 rounded-lg ${request.status === 'received' ? 'bg-green-100 text-green-800' :
            request.status === 'ordered' ? 'bg-blue-100 text-blue-800' :
              request.status === 'cancelled' ? 'bg-slate-100 text-slate-800' :
                'bg-yellow-100 text-yellow-800'
            }`}>
            {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Main Information */}
        <div className="lg:col-span-2 space-y-6">
          {/* Part Details */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-slate-200">
              <h2 className="text-slate-900">Part Details</h2>
            </div>
            <div className="p-6">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Package className="w-8 h-8 text-slate-600" />
                </div>
                <div className="flex-1">
                  <p className="text-slate-900 mb-1">{part.name}</p>
                  <p className="text-slate-600 mb-2">{part.category}</p>
                  <button
                    onClick={() => onNavigate('inventory-detail', part.id)}
                    className="text-blue-600 hover:text-blue-700"
                  >
                    View in Inventory →
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-slate-600 mb-1">Quantity Requested</p>
                  <p className="text-slate-900">{request.quantity} units</p>
                </div>
                <div>
                  <p className="text-slate-600 mb-1">Unit Price</p>
                  <p className="text-slate-900">${part.unitPrice.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-slate-600 mb-1">Current Stock</p>
                  <p className="text-slate-900">{part.stockQuantity} units</p>
                </div>
                <div>
                  <p className="text-slate-600 mb-1">Minimum Threshold</p>
                  <p className="text-slate-900">{part.minThreshold} units</p>
                </div>
                <div>
                  <p className="text-slate-600 mb-1">Storage Location</p>
                  <p className="text-slate-900">{part.location}</p>
                </div>
                <div>
                  <p className="text-slate-600 mb-1">Estimated Cost</p>
                  <p className="text-slate-900">${estimatedCost.toFixed(2)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Request Information */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-slate-200">
              <h2 className="text-slate-900">Request Information</h2>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <User className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-slate-600 mb-1">Requested By</p>
                    <p className="text-slate-900">{request.requestedBy}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-slate-600 mb-1">Request Date</p>
                    <p className="text-slate-900">
                      {new Date(request.requestedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>

              {request.notes && (
                <div className="pt-6 border-t border-slate-200">
                  <div className="flex items-start gap-3">
                    <FileText className="w-5 h-5 text-slate-400 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-slate-600 mb-1">Notes</p>
                      <p className="text-slate-900 whitespace-pre-wrap">{request.notes}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Supplier Information */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-slate-200">
              <h2 className="text-slate-900">Supplier Information</h2>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white">{part.supplier.charAt(0)}</span>
                </div>
                <div>
                  <p className="text-slate-900">{part.supplier}</p>
                  <p className="text-slate-600">Authorized Supplier</p>
                </div>
              </div>
              {userRole !== 'supplier' && (
                <div className="pt-4 border-t border-slate-200">
                  <p className="text-slate-600 mb-2">Supplier Contact</p>
                  <p className="text-slate-900">supplier@{part.supplier.toLowerCase().replace(/\s+/g, '')}.com</p>
                  <p className="text-slate-900">+1-555-SUPPLY</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column - Status & Actions */}
        <div className="space-y-6">
          {/* Status Update */}
          {canEdit && (
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b border-slate-200">
                <h2 className="text-slate-900">Update Status</h2>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-slate-700 mb-2">Status</label>
                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value as ProcurementStatus)}
                    className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="requested">Requested</option>
                    <option value="ordered">Ordered</option>
                    <option value="received">Received</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>

                {(selectedStatus === 'ordered' || selectedStatus === 'received') && (
                  <div>
                    <label className="block text-slate-700 mb-2">Expected Delivery</label>
                    <input
                      type="date"
                      value={expectedDelivery}
                      onChange={(e) => setExpectedDelivery(e.target.value)}
                      className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                )}

                <button
                  onClick={handleUpdateStatus}
                  className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Update Status
                </button>
              </div>
            </div>
          )}

          {/* Timeline */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-slate-200">
              <h2 className="text-slate-900">Timeline</h2>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-yellow-600 rounded-full mt-2"></div>
                <div>
                  <p className="text-slate-900">Request Created</p>
                  <p className="text-slate-600">
                    {new Date(request.requestedAt).toLocaleDateString()}
                  </p>
                </div>
              </div>

              {request.status !== 'requested' && (
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                  <div>
                    <p className="text-slate-900">Order Placed</p>
                    <p className="text-slate-600">Status updated to ordered</p>
                  </div>
                </div>
              )}

              {request.expectedDelivery && (
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-slate-300 rounded-full mt-2"></div>
                  <div>
                    <p className="text-slate-900">Expected Delivery</p>
                    <p className="text-slate-600">
                      {new Date(request.expectedDelivery).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              )}

              {request.status === 'received' && (
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                  <div>
                    <p className="text-slate-900">Order Received</p>
                    <p className="text-slate-600">Delivery completed</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Cost Summary */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-slate-200">
              <h2 className="text-slate-900">Cost Summary</h2>
            </div>
            <div className="p-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-slate-700">Quantity</span>
                <span className="text-slate-900">{request.quantity} units</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-700">Unit Price</span>
                <span className="text-slate-900">${part.unitPrice.toFixed(2)}</span>
              </div>
              <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
                <span className="text-slate-900">Estimated Total</span>
                <span className="text-slate-900">${estimatedCost.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          {userRole === 'owner' && request.status === 'received' && (
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b border-slate-200">
                <h2 className="text-slate-900">Actions</h2>
              </div>
              <div className="p-6">
                <button
                  onClick={() => onNavigate('inventory-detail', part.id)}
                  className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 mb-2"
                >
                  Add to Inventory
                </button>
                <button className="w-full px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50">
                  Download Invoice
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
