import { Hero } from './Hero';
import { HowItWorks } from './HowItWorks';
import { Features } from './Features';
import { Comparison } from './Comparison';
import { Testimonials } from './Testimonials';
import { Footer } from './Footer';

interface LandingPageProps {
  onLoginClick: () => void;
  onRegisterClick: () => void;
}

export function LandingPage({ onLoginClick, onRegisterClick }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="fixed w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl mr-3">
                A
              </div>
              <span className="font-bold text-2xl text-slate-900">Autofix</span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#features" className="text-slate-600 hover:text-blue-600 font-medium">Features</a>
              <a href="#how-it-works" className="text-slate-600 hover:text-blue-600 font-medium">How it Works</a>
              <a href="#testimonials" className="text-slate-600 hover:text-blue-600 font-medium">Testimonials</a>
            </nav>
            <div className="flex item-center space-x-4">
              <button 
                onClick={onLoginClick}
                className="text-slate-600 hover:text-blue-600 font-medium px-4 py-2"
              >
                Login
              </button>
              <button 
                onClick={onRegisterClick}
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2 rounded-full transition-colors"
              >
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="pt-16">
        <Hero onGetStarted={onRegisterClick} />
        <HowItWorks />
        <Features />
        <Comparison />
        <Testimonials />
      </main>

      <Footer onLoginClick={onLoginClick} onRegisterClick={onRegisterClick} />
    </div>
  );
}
