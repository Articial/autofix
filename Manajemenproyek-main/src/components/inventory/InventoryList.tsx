import { useState } from 'react';
import { PageType } from '../../App';
import { spareParts } from '../../data/mockData';
import { Search, AlertTriangle, Package, Plus, Filter } from 'lucide-react';

interface InventoryListProps {
  onNavigate: (page: PageType, id?: string) => void;
}

export function InventoryList({ onNavigate }: InventoryListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [stockFilter, setStockFilter] = useState<string>('all');

  const categories = ['all', ...Array.from(new Set(spareParts.map(p => p.category)))];

  const filteredParts = spareParts.filter(part => {
    const matchesSearch = 
      part.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      part.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      part.supplier.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = categoryFilter === 'all' || part.category === categoryFilter;
    
    const isLowStock = part.stockQuantity <= part.minThreshold;
    const matchesStock = 
      stockFilter === 'all' ||
      (stockFilter === 'low' && isLowStock) ||
      (stockFilter === 'normal' && !isLowStock);
    
    return matchesSearch && matchesCategory && matchesStock;
  });

  const lowStockCount = spareParts.filter(p => p.stockQuantity <= p.minThreshold).length;
  const outOfStockCount = spareParts.filter(p => p.stockQuantity === 0).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-slate-900 mb-2">Inventory Management</h1>
          <p className="text-slate-600">Manage spare parts and stock levels</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <Plus className="w-4 h-4" />
          Add Part
        </button>
      </div>

      {/* Stock Alerts */}
      {lowStockCount > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {lowStockCount > 0 && (
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-orange-900">Low Stock Alert</p>
                <p className="text-orange-700 mt-1">
                  {lowStockCount} part{lowStockCount > 1 ? 's' : ''} at or below minimum threshold
                </p>
              </div>
            </div>
          )}
          {outOfStockCount > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-red-900">Out of Stock</p>
                <p className="text-red-700 mt-1">
                  {outOfStockCount} part{outOfStockCount > 1 ? 's are' : ' is'} completely out of stock
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-slate-200 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search parts by name, category, or supplier..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-slate-600" />
              <span className="text-slate-700">Filters:</span>
            </div>
            
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>
                  {cat === 'all' ? 'All Categories' : cat}
                </option>
              ))}
            </select>

            <div className="flex gap-2">
              <button
                onClick={() => setStockFilter('all')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  stockFilter === 'all'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                All Stock
              </button>
              <button
                onClick={() => setStockFilter('low')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  stockFilter === 'low'
                    ? 'bg-orange-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Low Stock
              </button>
              <button
                onClick={() => setStockFilter('normal')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  stockFilter === 'normal'
                    ? 'bg-green-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Normal Stock
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-slate-700">Part Name</th>
                <th className="px-6 py-3 text-left text-slate-700">Category</th>
                <th className="px-6 py-3 text-left text-slate-700">Stock Qty</th>
                <th className="px-6 py-3 text-left text-slate-700">Min Threshold</th>
                <th className="px-6 py-3 text-left text-slate-700">Status</th>
                <th className="px-6 py-3 text-left text-slate-700">Unit Price</th>
                <th className="px-6 py-3 text-left text-slate-700">Supplier</th>
                <th className="px-6 py-3 text-left text-slate-700">Location</th>
                <th className="px-6 py-3 text-left text-slate-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredParts.map((part) => {
                const isLowStock = part.stockQuantity <= part.minThreshold;
                const isOutOfStock = part.stockQuantity === 0;
                
                return (
                  <tr 
                    key={part.id} 
                    className={`hover:bg-slate-50 ${isOutOfStock ? 'bg-red-50' : isLowStock ? 'bg-orange-50' : ''}`}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {isLowStock && <AlertTriangle className="w-4 h-4 text-orange-600" />}
                        <span className="text-slate-900">{part.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-slate-100 text-slate-800">
                        {part.category}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={isLowStock ? 'text-orange-600' : 'text-slate-900'}>
                        {part.stockQuantity}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-700">{part.minThreshold}</td>
                    <td className="px-6 py-4">
                      {isOutOfStock ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100 text-red-800">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          Out of Stock
                        </span>
                      ) : isLowStock ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-800">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          Low Stock
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 text-green-800">
                          Normal
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-slate-900">${part.unitPrice.toFixed(2)}</td>
                    <td className="px-6 py-4 text-slate-700">{part.supplier}</td>
                    <td className="px-6 py-4 text-slate-700">{part.location}</td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => onNavigate('inventory-detail', part.id)}
                        className="text-blue-600 hover:text-blue-700"
                      >
                        Details
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredParts.length === 0 && (
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package className="w-8 h-8 text-slate-400" />
            </div>
            <p className="text-slate-900 mb-2">No parts found</p>
            <p className="text-slate-600">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}
