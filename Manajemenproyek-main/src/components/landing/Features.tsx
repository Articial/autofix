import { Laptop, Clock, Calculator, History, Network } from 'lucide-react';

export function Features() {
    const features = [
        {
            icon: Laptop,
            title: 'Online Problem Submission',
            description: 'Submit vehicle issues from anywhere, anytime. Include photos and detailed descriptions.',
        },
        {
            icon: Clock,
            title: 'Real-Time Tracking',
            description: 'Know exactly what stage your repair is in, from diagnostics to completion.',
        },
        {
            icon: Calculator,
            title: 'Transparent estimates',
            description: 'Get clear, itemized cost estimates before any work begins. No surprises.',
        },
        {
            icon: History,
            title: 'Digital Service History',
            description: 'Access complete records of all past repairs and maintenance for every vehicle.',
        },
        {
            icon: Network,
            title: 'Professional Network',
            description: 'Connect with certified mechanics and workshops vetted for quality.',
        },
    ];

    return (
        <section id="features" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-slate-900 mb-4">Everything You Need</h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Comprehensive tools to manage your vehicle's health and maintenance.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="p-6 rounded-2xl border border-slate-100 hover:border-blue-100 hover:bg-blue-50/30 transition-colors group">
                            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                                <feature.icon className="w-6 h-6" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
                            <p className="text-slate-600">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
