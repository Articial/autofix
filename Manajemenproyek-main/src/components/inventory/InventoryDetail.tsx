import { PageType } from '../../App';
import { spareParts, stockMovements, procurementRequests, partsUsed, serviceJobs } from '../../data/mockData';
import { ArrowLeft, Package, TrendingUp, TrendingDown, Edit, ShoppingCart } from 'lucide-react';

interface InventoryDetailProps {
  partId: string;
  onNavigate: (page: PageType, id?: string) => void;
}

export function InventoryDetail({ partId, onNavigate }: InventoryDetailProps) {
  const part = spareParts.find(p => p.id === partId);
  const movements = stockMovements.filter(m => m.partId === partId).sort((a, b) => 
    new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );
  const procurement = procurementRequests.filter(pr => pr.partId === partId);
  const usage = partsUsed.filter(pu => pu.partId === partId);

  if (!part) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-600">Part not found</p>
      </div>
    );
  }

  const isLowStock = part.stockQuantity <= part.minThreshold;
  const isOutOfStock = part.stockQuantity === 0;
  const totalValue = part.stockQuantity * part.unitPrice;

  return (
    <div className="space-y-6">
      <div>
        <button
          onClick={() => onNavigate('inventory')}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Inventory
        </button>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-slate-900 mb-2">{part.name}</h1>
            <p className="text-slate-600">{part.category}</p>
          </div>
          <div className="flex gap-2">
            {(isLowStock || isOutOfStock) && (
              <button 
                onClick={() => onNavigate('procurement')}
                className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700"
              >
                <ShoppingCart className="w-4 h-4" />
                Create Procurement Request
              </button>
            )}
            <button className="flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50">
              <Edit className="w-4 h-4" />
              Edit Part
            </button>
          </div>
        </div>
      </div>

      {/* Part Information */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-slate-200">
              <h2 className="text-slate-900">Part Information</h2>
            </div>
            <div className="p-6 grid grid-cols-2 gap-6">
              <div>
                <p className="text-slate-600 mb-1">Part Name</p>
                <p className="text-slate-900">{part.name}</p>
              </div>
              <div>
                <p className="text-slate-600 mb-1">Category</p>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-slate-100 text-slate-800">
                  {part.category}
                </span>
              </div>
              <div>
                <p className="text-slate-600 mb-1">Supplier</p>
                <p className="text-slate-900">{part.supplier}</p>
              </div>
              <div>
                <p className="text-slate-600 mb-1">Storage Location</p>
                <p className="text-slate-900">{part.location}</p>
              </div>
              <div>
                <p className="text-slate-600 mb-1">Unit Price</p>
                <p className="text-slate-900">${part.unitPrice.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-slate-600 mb-1">Total Value</p>
                <p className="text-slate-900">${totalValue.toFixed(2)}</p>
              </div>
            </div>
          </div>

          {/* Stock Movement History */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-slate-200">
              <h2 className="text-slate-900">Stock Movement History</h2>
            </div>
            {movements.length > 0 ? (
              <div className="p-6">
                <div className="space-y-4">
                  {movements.map((movement) => (
                    <div key={movement.id} className="flex gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                        movement.type === 'in' ? 'bg-green-100' :
                        movement.type === 'out' ? 'bg-red-100' :
                        'bg-blue-100'
                      }`}>
                        {movement.type === 'in' ? (
                          <TrendingUp className="w-5 h-5 text-green-600" />
                        ) : movement.type === 'out' ? (
                          <TrendingDown className="w-5 h-5 text-red-600" />
                        ) : (
                          <Package className="w-5 h-5 text-blue-600" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="text-slate-900">
                              {movement.type === 'in' ? 'Added' : movement.type === 'out' ? 'Removed' : 'Adjusted'} {Math.abs(movement.quantity)} unit{Math.abs(movement.quantity) !== 1 ? 's' : ''}
                            </p>
                            <p className="text-slate-600 mt-1">{movement.reason}</p>
                          </div>
                          <span className={`px-3 py-1 rounded-full ${
                            movement.type === 'in' ? 'bg-green-100 text-green-800' :
                            movement.type === 'out' ? 'bg-red-100 text-red-800' :
                            'bg-blue-100 text-blue-800'
                          }`}>
                            {movement.type === 'in' ? '+' : movement.type === 'out' ? '-' : '±'}{movement.quantity}
                          </span>
                        </div>
                        <p className="text-slate-500 mt-2">
                          {new Date(movement.timestamp).toLocaleString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                            hour: 'numeric',
                            minute: '2-digit'
                          })}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="p-12 text-center">
                <Package className="w-12 h-12 text-slate-400 mx-auto mb-3" />
                <p className="text-slate-600">No stock movements recorded</p>
              </div>
            )}
          </div>

          {/* Usage History */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-slate-200">
              <h2 className="text-slate-900">Usage in Service Jobs</h2>
            </div>
            {usage.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-slate-700">Job ID</th>
                      <th className="px-6 py-3 text-left text-slate-700">Quantity Used</th>
                      <th className="px-6 py-3 text-left text-slate-700">Unit Price</th>
                      <th className="px-6 py-3 text-left text-slate-700">Total</th>
                      <th className="px-6 py-3 text-left text-slate-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {usage.map((u) => (
                      <tr key={u.id} className="hover:bg-slate-50">
                        <td className="px-6 py-4 text-slate-900">{u.jobId.toUpperCase()}</td>
                        <td className="px-6 py-4 text-slate-900">{u.quantity}</td>
                        <td className="px-6 py-4 text-slate-900">${u.unitPrice.toFixed(2)}</td>
                        <td className="px-6 py-4 text-slate-900">${(u.quantity * u.unitPrice).toFixed(2)}</td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => onNavigate('service-job-detail', u.jobId)}
                            className="text-blue-600 hover:text-blue-700"
                          >
                            View Job
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-12 text-center">
                <p className="text-slate-600">This part hasn't been used in any jobs yet</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Stock Status & Procurement */}
        <div className="space-y-6">
          {/* Stock Status */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-slate-200">
              <h2 className="text-slate-900">Stock Status</h2>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <p className="text-slate-600 mb-2">Current Stock</p>
                <p className="text-slate-900">{part.stockQuantity} units</p>
              </div>
              <div>
                <p className="text-slate-600 mb-2">Minimum Threshold</p>
                <p className="text-slate-900">{part.minThreshold} units</p>
              </div>
              <div className="pt-4 border-t border-slate-200">
                <p className="text-slate-600 mb-2">Status</p>
                {isOutOfStock ? (
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-red-100 text-red-800">
                    Out of Stock
                  </span>
                ) : isLowStock ? (
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-orange-100 text-orange-800">
                    Low Stock
                  </span>
                ) : (
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 text-green-800">
                    Normal Stock
                  </span>
                )}
              </div>
              {isLowStock && (
                <div className="pt-4 border-t border-slate-200 bg-orange-50 rounded-lg p-4 -mx-6 -mb-6 mt-4">
                  <p className="text-orange-900 mb-2">Action Required</p>
                  <p className="text-orange-700 mb-3">Stock is at or below minimum threshold</p>
                  <button 
                    onClick={() => onNavigate('procurement')}
                    className="w-full px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700"
                  >
                    Order More Stock
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Procurement History */}
          {procurement.length > 0 && (
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b border-slate-200">
                <h2 className="text-slate-900">Procurement Logs</h2>
              </div>
              <div className="divide-y divide-slate-200">
                {procurement.map((pr) => (
                  <div key={pr.id} className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <p className="text-slate-900">{pr.quantity} units</p>
                      <span className={`px-3 py-1 rounded-full ${
                        pr.status === 'received' ? 'bg-green-100 text-green-800' :
                        pr.status === 'ordered' ? 'bg-blue-100 text-blue-800' :
                        pr.status === 'cancelled' ? 'bg-slate-100 text-slate-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {pr.status.charAt(0).toUpperCase() + pr.status.slice(1)}
                      </span>
                    </div>
                    <p className="text-slate-600 mb-1">Requested by: {pr.requestedBy}</p>
                    <p className="text-slate-500">
                      {new Date(pr.requestedAt).toLocaleDateString()}
                    </p>
                    {pr.expectedDelivery && (
                      <p className="text-slate-500 mt-1">
                        Expected: {new Date(pr.expectedDelivery).toLocaleDateString()}
                      </p>
                    )}
                    <button
                      onClick={() => onNavigate('procurement-detail', pr.id)}
                      className="text-blue-600 hover:text-blue-700 mt-2"
                    >
                      View Details →
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
