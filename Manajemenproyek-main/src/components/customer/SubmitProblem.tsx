import { useState } from 'react';
import { AlertTriangle, Camera, Upload } from 'lucide-react';
import { vehicles, serviceJobs } from '../../data/mockData';
import { toast } from 'sonner';

interface SubmitProblemProps {
    onNavigate: (page: any, id?: string) => void;
}

export function SubmitProblem({ onNavigate }: SubmitProblemProps) {
    const [selectedVehicleId, setSelectedVehicleId] = useState('');
    const [category, setCategory] = useState('engine');
    const [description, setDescription] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Mock filtering for demo user
    const myVehicles = vehicles.filter(v => ['v1', 'v2'].includes(v.id));

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!selectedVehicleId) {
            toast.error('Please select a vehicle');
            return;
        }

        if (!description.trim()) {
            toast.error('Please describe the problem');
            return;
        }

        setIsSubmitting(true);

        try {
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Local fallback creation
            const newJob = {
                id: `sj-${String(Date.now()).slice(-4)}`,
                vehicleId: selectedVehicleId,
                customerId: '4',
                status: 'intake' as const,
                description: description,
                category: category,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
                diagnosisNotes: '',
                estimatedCompletion: '',
                actualCompletion: '',
                laborCost: 0,
                partsCost: 0,
                totalCost: 0,
                paymentStatus: 'pending' as const,
                assignedMechanicId: '',
                notes: []
            };

            serviceJobs.unshift(newJob);

            toast.success('Problem reported successfully! We will review it shortly.');
            onNavigate('service-history');

        } catch (error) {
            toast.error('Failed to submit report');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full mb-4">
                    <AlertTriangle className="w-8 h-8" />
                </div>
                <h1 className="text-3xl font-bold text-slate-900">Report a Problem</h1>
                <p className="text-slate-600 mt-2">Describe the issue and we'll schedule a diagnostic.</p>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Vehicle Selection */}
                    <div>
                        <label className="block text-slate-700 font-medium mb-2">Which vehicle is having trouble?</label>
                        <select
                            value={selectedVehicleId}
                            onChange={(e) => setSelectedVehicleId(e.target.value)}
                            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                            required
                        >
                            <option value="">-- Select Vehicle --</option>
                            {myVehicles.map(v => (
                                <option key={v.id} value={v.id}>
                                    {v.brand} {v.model} ({v.plateNumber})
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Category Selection */}
                    <div>
                        <label className="block text-slate-700 font-medium mb-2">Problem Category</label>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                            {[
                                { id: 'engine', label: 'Engine' },
                                { id: 'brakes', label: 'Brakes' },
                                { id: 'electrical', label: 'Electrical' },
                                { id: 'tires', label: 'Tires / Wheels' },
                                { id: 'body', label: 'Body / Glass' },
                                { id: 'other', label: 'Other/Unknown' }
                            ].map(cat => (
                                <button
                                    key={cat.id}
                                    type="button"
                                    onClick={() => setCategory(cat.id)}
                                    className={`px-4 py-3 rounded-lg border text-sm font-medium transition-all ${category === cat.id
                                            ? 'border-blue-500 bg-blue-50 text-blue-700'
                                            : 'border-slate-200 text-slate-600 hover:border-slate-300'
                                        }`}
                                >
                                    {cat.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-slate-700 font-medium mb-2">Describe the Issue</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[150px]"
                            placeholder="e.g. Asking for a friend, but my engine is making a weird clicking sound when I accelerate..."
                            required
                        />
                    </div>

                    {/* Photo Upload (Mock) */}
                    <div>
                        <label className="block text-slate-700 font-medium mb-2">Photos (Optional)</label>
                        <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:bg-slate-50 transition-colors cursor-pointer">
                            <div className="inline-flex items-center justify-center w-12 h-12 bg-slate-100 rounded-full mb-3 text-slate-400">
                                <Camera className="w-6 h-6" />
                            </div>
                            <p className="text-slate-600 font-medium">Click to upload photos</p>
                            <p className="text-sm text-slate-400 mt-1">JPG, PNG up to 5MB</p>
                        </div>
                    </div>

                    <div className="pt-4">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className={`w-full py-3.5 rounded-lg text-white font-bold text-lg shadow-lg hover:shadow-xl transition-all ${isSubmitting ? 'bg-slate-400 cursor-not-allowed' : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 transform hover:-translate-y-0.5'
                                }`}
                        >
                            {isSubmitting ? 'Submitting...' : 'Submit Request'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
