import { useState } from 'react';
import { User, UserRole } from '../../App';
import { AlertCircle } from 'lucide-react';

interface LoginProps {
  onLogin: (user: User) => void;
}

// Mock users for demo
const MOCK_USERS = {
  'owner@autofix.com': { id: '1', name: 'John Smith', role: 'owner' as UserRole, password: 'owner123' },
  'mechanic@autofix.com': { id: '2', name: 'Mike Johnson', role: 'mechanic' as UserRole, password: 'mechanic123' },
  'supplier@autofix.com': { id: '3', name: 'Parts Supply Co', role: 'supplier' as UserRole, password: 'supplier123' },
  'customer@autofix.com': { id: '4', name: 'Sarah Connor', role: 'customer' as UserRole, password: 'customer123' },
};

export function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const user = MOCK_USERS[email as keyof typeof MOCK_USERS];

    if (!user || user.password !== password) {
      setError('Invalid email or password');
      return;
    }

    onLogin({
      id: user.id,
      name: user.name,
      email,
      role: user.role,
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-lg mb-4">
              <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h1 className="text-slate-900">Autofix Management System</h1>
            <p className="text-slate-600 mt-2">Sign in to your account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-start gap-2">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <p className="text-red-800">{error}</p>
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-slate-700 mb-2">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="you@example.com"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-slate-700 mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2.5 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Sign In
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-slate-200">
            <p className="text-slate-600 text-center mb-3">Demo Accounts:</p>
            <div className="space-y-2">
              <div className="bg-slate-50 rounded p-3">
                <p className="text-slate-900">Owner: owner@autofix.com</p>
                <p className="text-slate-600">Password: owner123</p>
              </div>
              <div className="bg-slate-50 rounded p-3">
                <p className="text-slate-900">Mechanic: mechanic@autofix.com</p>
                <p className="text-slate-600">Password: mechanic123</p>
              </div>
              <div className="bg-slate-50 rounded p-3">
                <p className="text-slate-900">Supplier: supplier@autofix.com</p>
                <p className="text-slate-600">Password: supplier123</p>
              </div>
              <div className="bg-slate-50 rounded p-3">
                <p className="text-slate-900">Customer: customer@autofix.com</p>
                <p className="text-slate-600">Password: customer123</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
