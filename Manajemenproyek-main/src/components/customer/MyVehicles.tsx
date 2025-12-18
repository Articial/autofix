import { useState } from 'react';
import { Car, Plus, X } from 'lucide-react';
import { vehicles } from '../../data/mockData';
import { toast } from 'sonner';
import { supabase } from '../../supabase/client';

interface MyVehiclesProps {
    onNavigate: (page: any, id?: string) => void;
}

export function MyVehicles({ onNavigate }: MyVehiclesProps) {
    // Mock filtering for demo user
    const [myVehicles, setMyVehicles] = useState(vehicles.filter(v => ['v1', 'v2'].includes(v.id)));
    const [isAdding, setIsAdding] = useState(false);
    const [formData, setFormData] = useState({
        plateNumber: '',
        brand: '',
        model: '',
        year: new Date().getFullYear(),
        vin: ''
    });

    const handleAddVehicle = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            // In a real app, we'd save to Supabase here
            /*
            const { data, error } = await supabase.from('vehicles').insert({
              plate_number: formData.plateNumber,
              brand: formData.brand,
              model: formData.model,
              year: formData.year,
              vin: formData.vin,
              customer_id: 'current-user-id'
            }).select().single();
            */

            // Simulating success
            const newVehicle = {
                id: `v-${Date.now()}`,
                plateNumber: formData.plateNumber,
                brand: formData.brand,
                model: formData.model,
                year: formData.year,
                vin: formData.vin,
                customerId: '4', // Mock 'Sarah Connor'
                status: 'active' as const
            };

            setMyVehicles([...myVehicles, newVehicle]);
            setIsAdding(false);
            setFormData({ plateNumber: '', brand: '', model: '', year: new Date().getFullYear(), vin: '' });
            toast.success('Vehicle added successfully');

        } catch (error) {
            toast.error('Failed to add vehicle');
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">My Vehicles</h1>
                    <p className="text-slate-600">Manage your registered vehicles.</p>
                </div>
                <button
                    onClick={() => setIsAdding(true)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2"
                >
                    <Plus className="w-4 h-4" />
                    Add Vehicle
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {myVehicles.map(vehicle => (
                    <div key={vehicle.id} className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
                        <div className="p-6">
                            <div className="flex items-start justify-between mb-4">
                                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600">
                                    <Car className="w-6 h-6" />
                                </div>
                                <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full uppercase">
                                    Active
                                </span>
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 mb-1">
                                {vehicle.brand} {vehicle.model}
                            </h3>
                            <p className="text-slate-500 mb-4">{vehicle.year} • {vehicle.plateNumber}</p>

                            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                                <button
                                    onClick={() => onNavigate('vehicle-detail', vehicle.id)}
                                    className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                                >
                                    View Details
                                </button>
                                <button
                                    onClick={() => onNavigate('service-history')}
                                    className="text-slate-500 hover:text-slate-700 text-sm"
                                >
                                    History
                                </button>
                            </div>
                        </div>
                    </div>
                ))}

                {/* Add Vehicle Empty State Card / Button */}
                <button
                    onClick={() => setIsAdding(true)}
                    className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-slate-300 rounded-lg hover:border-blue-500 hover:bg-slate-50 transition-all group h-full min-h-[200px]"
                >
                    <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 group-hover:bg-blue-100 group-hover:text-blue-600 mb-3 transition-colors">
                        <Plus className="w-6 h-6" />
                    </div>
                    <p className="text-slate-900 font-medium">Add Another Vehicle</p>
                    <p className="text-slate-500 text-sm mt-1">Register a new car</p>
                </button>
            </div>

            {/* Add Vehicle Modal */}
            {isAdding && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
                        <div className="flex items-center justify-between p-6 border-b border-slate-200">
                            <h2 className="text-xl font-bold text-slate-900">Add New Vehicle</h2>
                            <button
                                onClick={() => setIsAdding(false)}
                                className="text-slate-400 hover:text-slate-600"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleAddVehicle} className="p-6 space-y-4">
                            <div>
                                <label className="block text-slate-700 font-medium mb-1">License Plate</label>
                                <input
                                    type="text"
                                    value={formData.plateNumber}
                                    onChange={e => setFormData({ ...formData, plateNumber: e.target.value })}
                                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="e.g. B 1234 CD"
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-slate-700 font-medium mb-1">Brand</label>
                                    <input
                                        type="text"
                                        value={formData.brand}
                                        onChange={e => setFormData({ ...formData, brand: e.target.value })}
                                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="Toyota"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-slate-700 font-medium mb-1">Model</label>
                                    <input
                                        type="text"
                                        value={formData.model}
                                        onChange={e => setFormData({ ...formData, model: e.target.value })}
                                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="Camry"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-slate-700 font-medium mb-1">Year</label>
                                    <input
                                        type="number"
                                        value={formData.year}
                                        onChange={e => setFormData({ ...formData, year: parseInt(e.target.value) })}
                                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        min="1900"
                                        max={new Date().getFullYear() + 1}
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-slate-700 font-medium mb-1">VIN (Optional)</label>
                                    <input
                                        type="text"
                                        value={formData.vin}
                                        onChange={e => setFormData({ ...formData, vin: e.target.value })}
                                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="Vehicle ID Number"
                                    />
                                </div>
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setIsAdding(false)}
                                    className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                                >
                                    Add Vehicle
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
