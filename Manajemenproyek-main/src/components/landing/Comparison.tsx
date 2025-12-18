import { Check, X } from 'lucide-react';

export function Comparison() {
    return (
        <section className="py-20 bg-slate-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-bold mb-6">Why Choose Autofix?</h2>
                        <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                            Traditional workshops often leave you in the dark about costs and timeline.
                            Autofix puts you back in control with complete transparency and digital convenience.
                        </p>
                        <div className="space-y-4">
                            <div className="flex items-start">
                                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center mt-1">
                                    <Check className="w-4 h-4 text-white" />
                                </div>
                                <div className="ml-4">
                                    <h4 className="text-lg font-semibold text-white">Total Transparency</h4>
                                    <p className="text-slate-400">See parts costs, labor rates, and timeline updates.</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center mt-1">
                                    <Check className="w-4 h-4 text-white" />
                                </div>
                                <div className="ml-4">
                                    <h4 className="text-lg font-semibold text-white">Digital Records</h4>
                                    <p className="text-slate-400">Never lose a service receipt again. Everything is stored online.</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center mt-1">
                                    <Check className="w-4 h-4 text-white" />
                                </div>
                                <div className="ml-4">
                                    <h4 className="text-lg font-semibold text-white">Efficient Communication</h4>
                                    <p className="text-slate-400">Direct messaging and updates without playing phone tag.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl p-8 text-slate-900 shadow-xl max-w-md mx-auto w-full">
                        <h3 className="text-xl font-bold mb-6 text-center">The Autofix Difference</h3>

                        <div className="space-y-6">
                            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                                <span className="font-medium text-slate-500">Traditional Workshop</span>
                                <span className="font-bold text-blue-600">Autofix</span>
                            </div>

                            <div className="flex items-center justify-between">
                                <div className="flex items-center text-slate-500 text-sm">
                                    <X className="w-4 h-4 text-red-500 mr-2" />
                                    Paper receipts
                                </div>
                                <div className="flex items-center text-slate-900 font-medium text-sm">
                                    <Check className="w-4 h-4 text-green-500 mr-2" />
                                    Digital History
                                </div>
                            </div>

                            <div className="flex items-center justify-between">
                                <div className="flex items-center text-slate-500 text-sm">
                                    <X className="w-4 h-4 text-red-500 mr-2" />
                                    Phone updates
                                </div>
                                <div className="flex items-center text-slate-900 font-medium text-sm">
                                    <Check className="w-4 h-4 text-green-500 mr-2" />
                                    Real-time Dashboard
                                </div>
                            </div>

                            <div className="flex items-center justify-between">
                                <div className="flex items-center text-slate-500 text-sm">
                                    <X className="w-4 h-4 text-red-500 mr-2" />
                                    Opaque pricing
                                </div>
                                <div className="flex items-center text-slate-900 font-medium text-sm">
                                    <Check className="w-4 h-4 text-green-500 mr-2" />
                                    Itemized Quotes
                                </div>
                            </div>

                            <div className="pt-6 mt-6 border-t border-slate-100">
                                <div className="text-center">
                                    <p className="text-sm text-slate-500 mb-2">Ready to switch?</p>
                                    <button className="w-full py-3 bg-slate-900 text-white font-bold rounded-lg hover:bg-slate-800 transition-colors">
                                        Join Autofix
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
