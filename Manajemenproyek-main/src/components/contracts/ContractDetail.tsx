import { PageType } from '../../App';
import { contracts } from '../../data/mockData';
import { ArrowLeft, FileText, Calendar, Users, Edit, Download, CheckCircle } from 'lucide-react';

interface ContractDetailProps {
  contractId: string;
  onNavigate: (page: PageType, id?: string) => void;
}

export function ContractDetail({ contractId, onNavigate }: ContractDetailProps) {
  const contract = contracts.find(c => c.id === contractId);

  if (!contract) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-600">Contract not found</p>
      </div>
    );
  }

  const isExpiringSoon = () => {
    const daysUntilExpiry = Math.ceil((new Date(contract.expiryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
    return daysUntilExpiry <= 30 && daysUntilExpiry > 0;
  };

  const daysRemaining = Math.ceil((new Date(contract.expiryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));

  return (
    <div className="space-y-6">
      <div>
        <button
          onClick={() => onNavigate('contracts')}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Contracts
        </button>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-slate-900 mb-2">{contract.title}</h1>
            <p className="text-slate-600">Contract ID: {contract.id.toUpperCase()}</p>
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50">
              <Download className="w-4 h-4" />
              Download PDF
            </button>
            <button className="flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50">
              <Edit className="w-4 h-4" />
              Edit Contract
            </button>
          </div>
        </div>
      </div>

      {/* Status Alert */}
      {isExpiringSoon() && contract.status === 'active' && (
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 flex items-start gap-3">
          <Calendar className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-orange-900">Contract Expiring Soon</p>
            <p className="text-orange-700 mt-1">
              This contract will expire in {daysRemaining} days. Consider renewal or replacement.
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Main Information */}
        <div className="lg:col-span-2 space-y-6">
          {/* Contract Details */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-slate-200">
              <h2 className="text-slate-900">Contract Details</h2>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <p className="text-slate-600 mb-2">Parties Involved</p>
                <div className="space-y-2">
                  {contract.parties.map((party, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                      <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white">{party.charAt(0)}</span>
                      </div>
                      <p className="text-slate-900">{party}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-slate-600 mb-2">Contract Scope</p>
                <div className="p-4 bg-slate-50 rounded-lg">
                  <p className="text-slate-900 whitespace-pre-wrap">{contract.scope}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-slate-600 mb-2">Effective Date</p>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-slate-400" />
                    <p className="text-slate-900">
                      {new Date(contract.effectiveDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
                <div>
                  <p className="text-slate-600 mb-2">Expiry Date</p>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-slate-400" />
                    <p className={daysRemaining < 0 ? 'text-red-600' : daysRemaining <= 30 ? 'text-orange-600' : 'text-slate-900'}>
                      {new Date(contract.expiryDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Digital Signatures */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-slate-200">
              <h2 className="text-slate-900">Digital Signatures</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {contract.parties.map((party, index) => (
                  <div key={index} className="flex items-start justify-between p-4 border border-slate-200 rounded-lg">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <p className="text-slate-900">{party}</p>
                        <p className="text-slate-600">
                          Signed on {new Date(contract.effectiveDate).toLocaleDateString()}
                        </p>
                        <p className="text-slate-500 mt-1">Signature Hash: {Math.random().toString(36).substring(2, 15)}</p>
                      </div>
                    </div>
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 text-green-800">
                      Verified
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Attachments */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-slate-200">
              <h2 className="text-slate-900">Attachments</h2>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-4 p-4 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText className="w-6 h-6 text-red-600" />
                </div>
                <div className="flex-1">
                  <p className="text-slate-900">{contract.title}.pdf</p>
                  <p className="text-slate-600">Original signed contract document</p>
                </div>
                <button className="px-4 py-2 text-blue-600 hover:text-blue-700">
                  <Download className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Status & Metadata */}
        <div className="space-y-6">
          {/* Contract Status */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-slate-200">
              <h2 className="text-slate-900">Contract Status</h2>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <p className="text-slate-600 mb-2">Current Status</p>
                <span className={`inline-flex items-center px-3 py-1 rounded-full ${
                  contract.status === 'active' ? 'bg-green-100 text-green-800' :
                  contract.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-slate-100 text-slate-800'
                }`}>
                  {contract.status.charAt(0).toUpperCase() + contract.status.slice(1)}
                </span>
              </div>

              {contract.status === 'active' && (
                <>
                  <div className="pt-4 border-t border-slate-200">
                    <p className="text-slate-600 mb-2">Time Remaining</p>
                    <p className={daysRemaining <= 30 ? 'text-orange-600' : 'text-slate-900'}>
                      {daysRemaining > 0 
                        ? `${daysRemaining} days` 
                        : daysRemaining === 0 
                        ? 'Expires today' 
                        : 'Expired'}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-200">
                    <p className="text-slate-600 mb-2">Contract Duration</p>
                    <p className="text-slate-900">
                      {Math.ceil((new Date(contract.expiryDate).getTime() - new Date(contract.effectiveDate).getTime()) / (1000 * 60 * 60 * 24))} days
                    </p>
                  </div>
                </>
              )}

              {isExpiringSoon() && (
                <div className="pt-4 border-t border-slate-200">
                  <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    Renew Contract
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-slate-200">
              <h2 className="text-slate-900">Actions</h2>
            </div>
            <div className="p-6 space-y-2">
              <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                View Full Document
              </button>
              <button className="w-full px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50">
                Edit Contract Terms
              </button>
              <button className="w-full px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50">
                Send Reminder
              </button>
              {contract.status === 'active' && (
                <button className="w-full px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50">
                  Terminate Contract
                </button>
              )}
            </div>
          </div>

          {/* Related Information */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-slate-200">
              <h2 className="text-slate-900">Related Information</h2>
            </div>
            <div className="p-6 space-y-3">
              <div>
                <p className="text-slate-600 mb-1">Contract Type</p>
                <p className="text-slate-900">
                  {contract.title.includes('Supply') ? 'Supply Agreement' : 'Service Contract'}
                </p>
              </div>
              <div>
                <p className="text-slate-600 mb-1">Auto-Renewal</p>
                <p className="text-slate-900">Not enabled</p>
              </div>
              <div>
                <p className="text-slate-600 mb-1">Notice Period</p>
                <p className="text-slate-900">30 days</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
