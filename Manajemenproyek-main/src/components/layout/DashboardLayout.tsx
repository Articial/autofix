import { User, PageType } from '../../App';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

interface DashboardLayoutProps {
  currentUser: User;
  currentPage: PageType;
  onNavigate: (page: PageType, id?: string) => void;
  onLogout: () => void;
  children: React.ReactNode;
}

export function DashboardLayout({
  currentUser,
  currentPage,
  onNavigate,
  onLogout,
  children,
}: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar
        currentUser={currentUser}
        currentPage={currentPage}
        onNavigate={onNavigate}
      />
      <div className="flex-1 flex flex-col ml-64">
        <TopBar currentUser={currentUser} onLogout={onLogout} />
        <main className="flex-1 p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
