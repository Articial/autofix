import { Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

interface FooterProps {
    onLoginClick: () => void;
    onRegisterClick: () => void;
}

export function Footer({ onLoginClick, onRegisterClick }: FooterProps) {
    return (
        <footer className="bg-white border-t border-slate-200">
            {/* Pre-footer CTA */}
            <div className="bg-blue-600 py-16">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold text-white mb-6">Ready to Experience Smarter Repairs?</h2>
                    <p className="text-blue-100 text-lg mb-8">Join thousands of vehicle owners who have switched to Autofix for a better service experience.</p>
                    <button
                        onClick={onRegisterClick}
                        className="bg-white text-blue-600 font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-xl hover:bg-slate-50 transition-all transform hover:-translate-y-1"
                    >
                        Create Your Free Account Today
                    </button>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

                    {/* Brand */}
                    <div className="space-y-4">
                        <div className="flex items-center">
                            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold mr-2">
                                A
                            </div>
                            <span className="font-bold text-xl text-slate-900">Autofix</span>
                        </div>
                        <p className="text-slate-500 text-sm leading-relaxed">
                            Making vehicle maintenance transparent, efficient, and hassle-free for everyone.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors"><Facebook className="w-5 h-5" /></a>
                            <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors"><Twitter className="w-5 h-5" /></a>
                            <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors"><Instagram className="w-5 h-5" /></a>
                            <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors"><Linkedin className="w-5 h-5" /></a>
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="font-bold text-slate-900 mb-6">Product</h4>
                        <ul className="space-y-3 text-sm text-slate-600">
                            <li><a href="#features" className="hover:text-blue-600">Features</a></li>
                            <li><a href="#how-it-works" className="hover:text-blue-600">How It Works</a></li>
                            <li><a href="#testimonials" className="hover:text-blue-600">Testimonials</a></li>
                            <li><a href="#" className="hover:text-blue-600">For Mechanics</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-slate-900 mb-6">Company</h4>
                        <ul className="space-y-3 text-sm text-slate-600">
                            <li><a href="#" className="hover:text-blue-600">About Us</a></li>
                            <li><a href="#" className="hover:text-blue-600">Careers</a></li>
                            <li><a href="#" className="hover:text-blue-600">Blog</a></li>
                            <li><a href="#" className="hover:text-blue-600">Privacy Policy</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-bold text-slate-900 mb-6">Contact</h4>
                        <ul className="space-y-3 text-sm text-slate-600">
                            <li className="flex items-start">
                                <MapPin className="w-5 h-5 mr-3 text-blue-600 flex-shrink-0" />
                                <span>123 Innovation Dr,<br />Tech City, TC 90210</span>
                            </li>
                            <li className="flex items-center">
                                <Mail className="w-5 h-5 mr-3 text-blue-600 flex-shrink-0" />
                                <span>support@autofix.com</span>
                            </li>
                            <li className="flex items-center">
                                <Phone className="w-5 h-5 mr-3 text-blue-600 flex-shrink-0" />
                                <span>+1 (555) 123-4567</span>
                            </li>
                        </ul>
                    </div>

                </div>

                <div className="border-t border-slate-100 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
                    <p>&copy; {new Date().getFullYear()} Autofix. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <button onClick={onLoginClick} className="hover:text-blue-600">Log In</button>
                        <button onClick={onRegisterClick} className="hover:text-blue-600">Sign Up</button>
                    </div>
                </div>
            </div>
        </footer>
    );
}
