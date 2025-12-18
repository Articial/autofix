import { User, PageType } from '../../App';
import { LayoutDashboard, Users, Wrench, Package, ShoppingCart, FileText, Activity, Car, AlertTriangle, History, User as UserIcon } from 'lucide-react';

interface SidebarProps {
  currentUser: User;
  currentPage: PageType;
  onNavigate: (page: PageType) => void;
}

interface NavItem {
  id: PageType;
  label: string;
  icon: React.ReactNode;
  roles: ('owner' | 'mechanic' | 'supplier' | 'customer')[];
}

const NAV_ITEMS: NavItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: <LayoutDashboard className="w-5 h-5" />,
    roles: ['owner', 'mechanic', 'customer'],
  },
  {
    id: 'my-vehicles',
    label: 'My Vehicles',
    icon: <Car className="w-5 h-5" />,
    roles: ['customer'],
  },
  {
    id: 'submit-problem',
    label: 'Submit Problem',
    icon: <AlertTriangle className="w-5 h-5" />,
    roles: ['customer'],
  },
  {
    id: 'service-history',
    label: 'Service History',
    icon: <History className="w-5 h-5" />,
    roles: ['customer'],
  },
  {
    id: 'profile',
    label: 'My Profile',
    icon: <UserIcon className="w-5 h-5" />,
    roles: ['customer'],
  },
  {
    id: 'customers',
    label: 'Customers',
    icon: <Users className="w-5 h-5" />,
    roles: ['owner'],
  },
  {
    id: 'service-jobs',
    label: 'Service Jobs',
    icon: <Wrench className="w-5 h-5" />,
    roles: ['owner'],
  },
  {
    id: 'inventory',
    label: 'Inventory',
    icon: <Package className="w-5 h-5" />,
    roles: ['owner'],
  },
  {
    id: 'procurement',
    label: 'Procurement',
    icon: <ShoppingCart className="w-5 h-5" />,
    roles: ['owner', 'supplier'],
  },
  {
    id: 'contracts',
    label: 'Contracts',
    icon: <FileText className="w-5 h-5" />,
    roles: ['owner'],
  },
  {
    id: 'activity-log',
    label: 'Activity Log',
    icon: <Activity className="w-5 h-5" />,
    roles: ['owner'],
  },
];

export function Sidebar({ currentUser, currentPage, onNavigate }: SidebarProps) {
  const visibleItems = NAV_ITEMS.filter(item => item.roles.includes(currentUser.role));

  return (
    <aside className="w-64 bg-slate-900 text-white fixed top-0 left-0 h-full flex flex-col">
      <div className="p-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <div>
            <h2 className="text-white">Autofix</h2>
            <p className="text-slate-400">Management</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-1">
          {visibleItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => onNavigate(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="bg-slate-800 rounded-lg p-4">
          <p className="text-slate-400 mb-1">Logged in as</p>
          <p className="text-white">{currentUser.name}</p>
          <p className="text-slate-400 capitalize mt-1">{currentUser.role}</p>
        </div>
      </div>
    </aside>
  );
}
