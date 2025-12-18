import { useState } from 'react';
import { Login } from './components/auth/Login';
import { LandingPage } from './components/landing/LandingPage';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { OwnerDashboard } from './components/dashboard/OwnerDashboard';
import { CustomerList } from './components/customers/CustomerList';
import { CustomerDetail } from './components/customers/CustomerDetail';
import { VehicleDetail } from './components/customers/VehicleDetail';
import { ServiceJobList } from './components/service/ServiceJobList';
import { ServiceJobDetail } from './components/service/ServiceJobDetail';
import { MechanicDashboard } from './components/mechanics/MechanicDashboard';
import { InventoryList } from './components/inventory/InventoryList';
import { InventoryDetail } from './components/inventory/InventoryDetail';
import { ProcurementList } from './components/procurement/ProcurementList';
import { ProcurementDetail } from './components/procurement/ProcurementDetail';
import { ContractList } from './components/contracts/ContractList';
import { ContractDetail } from './components/contracts/ContractDetail';
import { ActivityLog } from './components/audit/ActivityLog';

// Customer Components
import { CustomerDashboard } from './components/customer/CustomerDashboard';
import { MyVehicles } from './components/customer/MyVehicles';
import { SubmitProblem } from './components/customer/SubmitProblem';
import { ServiceHistory } from './components/customer/ServiceHistory';
import { Profile } from './components/customer/Profile';



export type UserRole = 'owner' | 'mechanic' | 'supplier' | 'customer';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export type PageType =
  | 'dashboard'
  | 'customers'
  | 'customer-detail'
  | 'vehicle-detail'
  | 'service-jobs'
  | 'service-job-detail'
  | 'inventory'
  | 'inventory-detail'
  | 'procurement'
  | 'procurement-detail'
  | 'contracts'
  | 'contract-detail'
  | 'activity-log'
  // Customer Pages
  | 'my-vehicles'
  | 'submit-problem'
  | 'service-history'
  | 'profile';

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [showLogin, setShowLogin] = useState(false);

  const [currentPage, setCurrentPage] = useState<PageType>('dashboard');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    if (user.role === 'mechanic') {
      setCurrentPage('dashboard');
    } else if (user.role === 'supplier') {
      setCurrentPage('procurement');
    } else if (user.role === 'customer') {
      setCurrentPage('dashboard');
    } else {
      setCurrentPage('dashboard');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentPage('dashboard');
    setSelectedId(null);
    setShowLogin(false); // Reset to landing page on logout
  };

  const handleNavigate = (page: PageType, id?: string) => {
    setCurrentPage(page);
    setSelectedId(id || null);
  };

  if (!currentUser) {
    if (showLogin) {
      return <Login onLogin={handleLogin} />;
    }
    return (
      <LandingPage
        onLoginClick={() => setShowLogin(true)}
        onRegisterClick={() => setShowLogin(true)}
      />
    );
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        if (currentUser.role === 'mechanic') {
          return <MechanicDashboard mechanicId={currentUser.id} onNavigate={handleNavigate} />;
        }
        if (currentUser.role === 'customer') {
          return <CustomerDashboard onNavigate={handleNavigate} />;
        }
        return <OwnerDashboard onNavigate={handleNavigate} />;

      case 'customers':
        return <CustomerList onNavigate={handleNavigate} />;

      case 'customer-detail':
        return <CustomerDetail customerId={selectedId!} onNavigate={handleNavigate} />;

      case 'vehicle-detail':
        return <VehicleDetail vehicleId={selectedId!} onNavigate={handleNavigate} />;

      case 'service-jobs':
        return <ServiceJobList onNavigate={handleNavigate} userRole={currentUser.role} />;

      case 'service-job-detail':
        return <ServiceJobDetail jobId={selectedId!} onNavigate={handleNavigate} userRole={currentUser.role} />;

      case 'inventory':
        return <InventoryList onNavigate={handleNavigate} />;

      case 'inventory-detail':
        return <InventoryDetail partId={selectedId!} onNavigate={handleNavigate} />;

      case 'procurement':
        return <ProcurementList onNavigate={handleNavigate} userRole={currentUser.role} />;

      case 'procurement-detail':
        return <ProcurementDetail requestId={selectedId!} onNavigate={handleNavigate} userRole={currentUser.role} />;

      case 'contracts':
        return <ContractList onNavigate={handleNavigate} />;

      case 'contract-detail':
        return <ContractDetail contractId={selectedId!} onNavigate={handleNavigate} />;

      case 'activity-log':
        return <ActivityLog />;

      // Customer Pages
      case 'my-vehicles':
        return <MyVehicles onNavigate={handleNavigate} />;
      case 'submit-problem':
        return <SubmitProblem onNavigate={handleNavigate} />;
      case 'service-history':
        return <ServiceHistory onNavigate={handleNavigate} />;
      case 'profile':
        return <Profile onNavigate={handleNavigate} />;

      default:
        return <OwnerDashboard onNavigate={handleNavigate} />;
    }
  };

  return (
    <DashboardLayout
      currentUser={currentUser}
      currentPage={currentPage}
      onNavigate={handleNavigate}
      onLogout={handleLogout}
    >
      {renderPage()}
    </DashboardLayout>
  );
}
