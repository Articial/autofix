import { ArrowRight, CheckCircle } from 'lucide-react';

interface HeroProps {
    onGetStarted: () => void;
}

export function Hero({ onGetStarted }: HeroProps) {
    return (
        <section className="relative overflow-hidden pt-16 pb-20 lg:pt-32 lg:pb-28 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="text-center lg:text-left">
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight mb-6">
                            Smarter Vehicle Repairs. <span className="text-blue-600">Zero Hassle.</span>
                        </h1>
                        <p className="text-lg sm:text-xl text-slate-600 mb-8 max-w-2xl mx-auto lg:mx-0">
                            Track your vehicle service, submit problems online, and get transparent repairs — all in one platform.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <button
                                onClick={onGetStarted}
                                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-full text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl translate-y-0 hover:-translate-y-1 transform transition-all duration-200"
                            >
                                Get Started
                                <ArrowRight className="ml-2 w-5 h-5" />
                            </button>
                            <button
                                onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
                                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-full text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
                            >
                                See How It Works
                            </button>
                        </div>
                        <div className="mt-8 flex items-center justify-center lg:justify-start gap-6 text-sm text-slate-500 font-medium">
                            <div className="flex items-center">
                                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                No Hidden Fees
                            </div>
                            <div className="flex items-center">
                                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                Real-time Tracking
                            </div>
                            <div className="flex items-center">
                                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                Trusted Mechanics
                            </div>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200 bg-slate-100 aspect-[4/3] flex items-center justify-center group">
                            {/* Abstract representation of a dashboard if image generation not used */}
                            <div className="absolute inset-0 bg-gradient-to-br from-slate-100 to-slate-200"></div>
                            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] bg-white rounded-xl shadow-lg p-6">
                                {/* Mock Dashboard UI */}
                                <div className="flex gap-4 mb-6">
                                    <div className="w-1/4 h-24 bg-blue-50 rounded-lg animate-pulse"></div>
                                    <div className="w-1/4 h-24 bg-green-50 rounded-lg animate-pulse delay-75"></div>
                                    <div className="w-1/4 h-24 bg-purple-50 rounded-lg animate-pulse delay-150"></div>
                                    <div className="w-1/4 h-24 bg-orange-50 rounded-lg animate-pulse delay-200"></div>
                                </div>
                                <div className="space-y-4">
                                    <div className="h-8 w-1/3 bg-slate-100 rounded"></div>
                                    <div className="h-4 w-full bg-slate-50 rounded"></div>
                                    <div className="h-4 w-5/6 bg-slate-50 rounded"></div>
                                    <div className="h-4 w-4/6 bg-slate-50 rounded"></div>
                                </div>
                            </div>

                            {/* Decorative elements */}
                            <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl"></div>
                            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
