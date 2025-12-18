import { useState } from 'react';
import { activityLog } from '../../data/mockData';
import { Search, Filter, Calendar, User, Package, Wrench, FileText, ShoppingCart } from 'lucide-react';

export function ActivityLog() {
  const [searchTerm, setSearchTerm] = useState('');
  const [entityFilter, setEntityFilter] = useState<string>('all');
  const [dateFilter, setDateFilter] = useState<string>('all');

  const entities = ['all', ...Array.from(new Set(activityLog.map(log => log.entity)))];

  const filteredLogs = activityLog.filter(log => {
    const matchesSearch = 
      log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.details.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.entity.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesEntity = entityFilter === 'all' || log.entity === entityFilter;
    
    const logDate = new Date(log.timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const lastWeek = new Date(today);
    lastWeek.setDate(lastWeek.getDate() - 7);
    
    let matchesDate = true;
    if (dateFilter === 'today') {
      matchesDate = logDate.toDateString() === today.toDateString();
    } else if (dateFilter === 'yesterday') {
      matchesDate = logDate.toDateString() === yesterday.toDateString();
    } else if (dateFilter === 'week') {
      matchesDate = logDate >= lastWeek;
    }
    
    return matchesSearch && matchesEntity && matchesDate;
  });

  const getEntityIcon = (entity: string) => {
    switch (entity) {
      case 'Service Job':
        return <Wrench className="w-5 h-5 text-blue-600" />;
      case 'Inventory':
        return <Package className="w-5 h-5 text-green-600" />;
      case 'Procurement':
        return <ShoppingCart className="w-5 h-5 text-orange-600" />;
      case 'Customer':
        return <User className="w-5 h-5 text-purple-600" />;
      case 'Contract':
        return <FileText className="w-5 h-5 text-indigo-600" />;
      default:
        return <Calendar className="w-5 h-5 text-slate-600" />;
    }
  };

  const getEntityColor = (entity: string) => {
    switch (entity) {
      case 'Service Job':
        return 'bg-blue-100';
      case 'Inventory':
        return 'bg-green-100';
      case 'Procurement':
        return 'bg-orange-100';
      case 'Customer':
        return 'bg-purple-100';
      case 'Contract':
        return 'bg-indigo-100';
      default:
        return 'bg-slate-100';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-slate-900 mb-2">Activity Log</h1>
        <p className="text-slate-600">Track all system activities for accountability and transparency</p>
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-slate-200 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search activities by action, user, or details..."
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
              value={entityFilter}
              onChange={(e) => setEntityFilter(e.target.value)}
              className="px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {entities.map(entity => (
                <option key={entity} value={entity}>
                  {entity === 'all' ? 'All Entities' : entity}
                </option>
              ))}
            </select>

            <div className="flex gap-2">
              <button
                onClick={() => setDateFilter('all')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  dateFilter === 'all'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                All Time
              </button>
              <button
                onClick={() => setDateFilter('today')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  dateFilter === 'today'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Today
              </button>
              <button
                onClick={() => setDateFilter('yesterday')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  dateFilter === 'yesterday'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Yesterday
              </button>
              <button
                onClick={() => setDateFilter('week')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  dateFilter === 'week'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Last 7 Days
              </button>
            </div>
          </div>
        </div>

        <div className="p-6">
          {filteredLogs.length > 0 ? (
            <div className="space-y-4">
              {filteredLogs.map((log, index) => {
                const isLast = index === filteredLogs.length - 1;
                
                return (
                  <div key={log.id} className="relative">
                    {!isLast && (
                      <div className="absolute left-5 top-12 bottom-0 w-0.5 bg-slate-200"></div>
                    )}
                    <div className="flex gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${getEntityColor(log.entity)}`}>
                        {getEntityIcon(log.entity)}
                      </div>
                      <div className="flex-1 pb-6">
                        <div className="bg-slate-50 rounded-lg p-4">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                              <p className="text-slate-900 mb-1">{log.action}</p>
                              <p className="text-slate-700">{log.details}</p>
                            </div>
                            <span className="inline-flex items-center px-3 py-1 rounded-full bg-slate-100 text-slate-700 ml-4 flex-shrink-0">
                              {log.entity}
                            </span>
                          </div>
                          <div className="flex items-center gap-4 mt-3 pt-3 border-t border-slate-200">
                            <div className="flex items-center gap-2">
                              <User className="w-4 h-4 text-slate-400" />
                              <span className="text-slate-600">{log.userName}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4 text-slate-400" />
                              <span className="text-slate-600">
                                {new Date(log.timestamp).toLocaleString('en-US', {
                                  month: 'short',
                                  day: 'numeric',
                                  year: 'numeric',
                                  hour: 'numeric',
                                  minute: '2-digit'
                                })}
                              </span>
                            </div>
                            <button className="text-blue-600 hover:text-blue-700 ml-auto">
                              View Details →
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-12 text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-slate-400" />
              </div>
              <p className="text-slate-900 mb-2">No activities found</p>
              <p className="text-slate-600">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-slate-600 mb-1">Total Activities</p>
          <p className="text-slate-900">{activityLog.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-slate-600 mb-1">Today</p>
          <p className="text-slate-900">
            {activityLog.filter(log => 
              new Date(log.timestamp).toDateString() === new Date().toDateString()
            ).length}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-slate-600 mb-1">This Week</p>
          <p className="text-slate-900">
            {activityLog.filter(log => {
              const logDate = new Date(log.timestamp);
              const weekAgo = new Date();
              weekAgo.setDate(weekAgo.getDate() - 7);
              return logDate >= weekAgo;
            }).length}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-slate-600 mb-1">Active Users</p>
          <p className="text-slate-900">
            {new Set(activityLog.map(log => log.userId)).size}
          </p>
        </div>
      </div>
    </div>
  );
}
