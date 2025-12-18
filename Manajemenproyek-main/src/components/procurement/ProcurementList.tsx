import { useState } from 'react';
import { PageType, UserRole } from '../../App';
import { procurementRequests, spareParts } from '../../data/mockData';
import { Search, Plus, ShoppingCart, Package, Filter } from 'lucide-react';

interface ProcurementListProps {
  onNavigate: (page: PageType, id?: string) => void;
  userRole: UserRole;
}

export function ProcurementList({ onNavigate, userRole }: ProcurementListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const getPartById = (id: string) => spareParts.find(p => p.id === id);

  const filteredRequests = procurementRequests.filter(request => {
    const part = getPartById(request.partId);
    const matchesSearch = 
      request.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      part?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.requestedBy.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || request.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-slate-900 mb-2">Procurement</h1>
          <p className="text-slate-600">
            {userRole === 'supplier' 
              ? 'View and manage supply requests' 
              : 'Manage spare parts procurement and supplier orders'}
          </p>
        </div>
        {userRole === 'owner' && (
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Plus className="w-4 h-4" />
            New Procurement Request
          </button>
        )}
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-slate-200 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search by request ID, part name, or requester..."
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
                onClick={() => setStatusFilter('requested')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  statusFilter === 'requested'
                    ? 'bg-yellow-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Requested
              </button>
              <button
                onClick={() => setStatusFilter('ordered')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  statusFilter === 'ordered'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Ordered
              </button>
              <button
                onClick={() => setStatusFilter('received')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  statusFilter === 'received'
                    ? 'bg-green-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Received
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-slate-700">Request ID</th>
                <th className="px-6 py-3 text-left text-slate-700">Part Name</th>
                <th className="px-6 py-3 text-left text-slate-700">Quantity</th>
                <th className="px-6 py-3 text-left text-slate-700">Supplier</th>
                <th className="px-6 py-3 text-left text-slate-700">Status</th>
                <th className="px-6 py-3 text-left text-slate-700">Requested By</th>
                <th className="px-6 py-3 text-left text-slate-700">Request Date</th>
                <th className="px-6 py-3 text-left text-slate-700">Expected Delivery</th>
                <th className="px-6 py-3 text-left text-slate-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredRequests.map((request) => {
                const part = getPartById(request.partId);
                
                return (
                  <tr key={request.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4 text-slate-900">{request.id.toUpperCase()}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Package className="w-4 h-4 text-slate-400" />
                        <span className="text-slate-900">{part?.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-900">{request.quantity} units</td>
                    <td className="px-6 py-4 text-slate-900">{part?.supplier}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full ${
                        request.status === 'received' ? 'bg-green-100 text-green-800' :
                        request.status === 'ordered' ? 'bg-blue-100 text-blue-800' :
                        request.status === 'cancelled' ? 'bg-slate-100 text-slate-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-900">{request.requestedBy}</td>
                    <td className="px-6 py-4 text-slate-900">
                      {new Date(request.requestedAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-slate-900">
                      {request.expectedDelivery 
                        ? new Date(request.expectedDelivery).toLocaleDateString()
                        : '-'}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => onNavigate('procurement-detail', request.id)}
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

        {filteredRequests.length === 0 && (
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShoppingCart className="w-8 h-8 text-slate-400" />
            </div>
            <p className="text-slate-900 mb-2">No procurement requests found</p>
            <p className="text-slate-600">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}
