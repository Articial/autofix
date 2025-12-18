import { Star } from 'lucide-react';

export function Testimonials() {
    const reviews = [
        {
            name: 'Sarah Chen',
            role: 'Vehicle Owner',
            content: "Finally a way to keep track of my car maintenance without a folder full of messy receipts. Autofix is a game changer.",
            rating: 5,
        },
        {
            name: 'Michael Ross',
            role: 'Fleet Manager',
            content: "Managing 5 company vans used to be a nightmare. Now I can see exactly what's happening with each repair in real-time.",
            rating: 5,
        },
        {
            name: 'David Miller',
            role: 'Car Enthusiast',
            content: "The transparency is what sold me. I know exactly what I'm paying for before work starts. Highly recommended.",
            rating: 4,
        },
    ];

    return (
        <section id="testimonials" className="py-20 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-slate-900 mb-4">Trusted by Drivers</h2>
                    <div className="flex items-center justify-center gap-2 mb-4">
                        <div className="flex text-yellow-400">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} className="w-5 h-5 fill-current" />
                            ))}
                        </div>
                        <span className="text-slate-600 font-medium">4.9/5 from over 1,000+ users</span>
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {reviews.map((review, index) => (
                        <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                            <div className="flex text-yellow-400 mb-4">
                                {[...Array(review.rating)].map((_, i) => (
                                    <Star key={i} className="w-4 h-4 fill-current" />
                                ))}
                            </div>
                            <p className="text-slate-700 mb-6 italic">"{review.content}"</p>
                            <div>
                                <h4 className="font-bold text-slate-900">{review.name}</h4>
                                <p className="text-sm text-slate-500">{review.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
