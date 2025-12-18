import { Car, ClipboardPen, Activity } from 'lucide-react';

export function HowItWorks() {
    const steps = [
        {
            icon: Car,
            title: 'Add Your Vehicle',
            description: 'Enter your vehicle details once. We keep track of your history and specs.',
            color: 'bg-blue-100 text-blue-600',
        },
        {
            icon: ClipboardPen,
            title: 'Submit a Problem',
            description: 'Describe the issue or book a service online. No more phone tag.',
            color: 'bg-green-100 text-green-600',
        },
        {
            icon: Activity,
            title: 'Track Repair Progress',
            description: 'Get real-time updates on your repair status and estimated completion.',
            color: 'bg-purple-100 text-purple-600',
        },
    ];

    return (
        <section id="how-it-works" className="py-20 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-slate-900 mb-4">How Autofix Works</h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        We've simplified the entire repair process into three easy steps.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {steps.map((step, index) => (
                        <div key={index} className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow relative overflow-hidden group">
                            <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${step.color}`}>
                                <step.icon className="w-7 h-7" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                            <p className="text-slate-600 leading-relaxed">
                                {step.description}
                            </p>

                            {/* Step Number Background */}
                            <div className="absolute -bottom-6 -right-6 text-9xl font-bold text-slate-50 opacity-50 select-none pointer-events-none group-hover:text-slate-100 transition-colors">
                                {index + 1}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
