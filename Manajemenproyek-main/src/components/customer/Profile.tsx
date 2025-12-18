import { useState } from 'react';
import { User, Mail, Phone, MapPin, Save, Edit2 } from 'lucide-react';
import { toast } from 'sonner';

interface ProfileProps {
    onNavigate: (page: any, id?: string) => void;
}

export function Profile({ onNavigate }: ProfileProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [profile, setProfile] = useState({
        name: 'Sarah Connor',
        email: 'customer@autofix.com',
        phone: '+1 (555) 123-4567',
        address: '123 Tech Blvd, Los Angeles, CA 90001'
    });

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        setIsEditing(false);
        toast.success('Profile updated successfully');
    };

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-slate-900">My Profile</h1>
                <button
                    onClick={() => isEditing ? document.getElementById('profile-form')?.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true })) : setIsEditing(true)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${isEditing
                            ? 'bg-blue-600 text-white hover:bg-blue-700 hidden' // Hide trigger button in edit mode, use form submit
                            : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
                        }`}
                >
                    <Edit2 className="w-4 h-4" />
                    Edit Profile
                </button>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-8 border-b border-slate-200 flex flex-col items-center">
                    <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-4">
                        <User className="w-12 h-12" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900">{profile.name}</h2>
                    <p className="text-slate-500">Customer Account</p>
                </div>

                <div className="p-8">
                    <form id="profile-form" onSubmit={handleSave} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-slate-700 font-medium mb-2 flex items-center gap-2">
                                    <User className="w-4 h-4 text-slate-400" />
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    value={profile.name}
                                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                                    disabled={!isEditing}
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-slate-50 disabled:text-slate-500"
                                />
                            </div>

                            <div>
                                <label className="block text-slate-700 font-medium mb-2 flex items-center gap-2">
                                    <Mail className="w-4 h-4 text-slate-400" />
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    value={profile.email}
                                    disabled={true} // Email usually immutable
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg bg-slate-50 text-slate-500 cursor-not-allowed"
                                />
                            </div>

                            <div>
                                <label className="block text-slate-700 font-medium mb-2 flex items-center gap-2">
                                    <Phone className="w-4 h-4 text-slate-400" />
                                    Phone Number
                                </label>
                                <input
                                    type="tel"
                                    value={profile.phone}
                                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                                    disabled={!isEditing}
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-slate-50 disabled:text-slate-500"
                                />
                            </div>

                            <div>
                                <label className="block text-slate-700 font-medium mb-2 flex items-center gap-2">
                                    <MapPin className="w-4 h-4 text-slate-400" />
                                    Address
                                </label>
                                <input
                                    type="text"
                                    value={profile.address}
                                    onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                                    disabled={!isEditing}
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-slate-50 disabled:text-slate-500"
                                />
                            </div>
                        </div>

                        {isEditing && (
                            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                                <button
                                    type="button"
                                    onClick={() => setIsEditing(false)}
                                    className="px-6 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 font-medium"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium flex items-center gap-2"
                                >
                                    <Save className="w-4 h-4" />
                                    Save Changes
                                </button>
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
}
