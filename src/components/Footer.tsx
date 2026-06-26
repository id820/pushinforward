import { useState, FormEvent } from 'react';
import { ASSETS } from '../data';
import { Heart, Send, Globe, Github, Info, ArrowUp, Check } from 'lucide-react';

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => {
        setSubscribed(false);
      }, 4000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-950 text-gray-300 py-16 border-t border-brand-pink-dark/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper grid panel */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-gray-900">
          
          {/* Logo Brand Segment */}
          <div className="md:col-span-5 flex flex-col items-start space-y-4">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={scrollToTop}>
              <img
                src={ASSETS.logo}
                alt="Ambition Crush Logo"
                className="h-10 w-auto object-contain filter brightness-125"
                referrerPolicy="no-referrer"
              />
              <span className="font-display font-black text-lg text-white tracking-tighter uppercase">
                Ambition <span className="text-brand-pink">Crush</span>
              </span>
            </div>
            
            <p className="font-sans text-sm text-gray-400 max-w-sm leading-relaxed">
              Play Trivia to directly support Ambition Crush. Build knowledge, push limits, and empower global creators with daily trivia action.
            </p>

            {/* Newsletter simulated input (High fidelity fallback) */}
            <form onSubmit={handleSubscribe} className="w-full max-w-sm pt-2">
              <span className="block text-2xs font-bold uppercase tracking-widest text-slate-500 mb-2">
                Stay updated on daily packs
              </span>
              <div className="flex rounded-xl overflow-hidden border border-gray-800 bg-gray-900/50 p-1">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="bg-transparent text-sm w-full py-2 px-3 focus:outline-none text-white placeholder-gray-600 font-sans"
                />
                <button 
                  type="submit"
                  className="bg-brand-pink-medium hover:bg-brand-pink-dark text-white rounded-lg p-2.5 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              
              {subscribed && (
                <div className="mt-3 text-2xs font-bold uppercase tracking-widest text-brand-pink-medium flex items-center gap-1.5 animate-pulse">
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  Successfully subscribed! Daily packs on their way.
                </div>
              )}
            </form>
          </div>

          {/* Quick Menu column */}
          <div className="md:col-span-3 flex flex-col space-y-3.5">
            <h4 className="font-display font-black text-sm text-gray-100 tracking-wider uppercase">
              Download App
            </h4>
            <ul className="space-y-2.5 text-sm font-sans">
              <li>
                <a
                  href={ASSETS.appStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-pink transition-colors inline-flex items-center gap-1.5"
                >
                  iOS App Store
                </a>
              </li>
              <li>
                <a
                  href={ASSETS.playStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-pink transition-colors inline-flex items-center gap-1.5"
                >
                  Android Play Store
                </a>
              </li>
              <li>
                <a
                  href="#interactive-play"
                  className="hover:text-brand-pink transition-colors"
                >
                  Interactive Browser Demo
                </a>
              </li>
            </ul>
          </div>

          {/* Guidelines Links column */}
          <div className="md:col-span-2 flex flex-col space-y-3.5">
            <h4 className="font-display font-black text-sm text-gray-100 tracking-wider uppercase">
              Sitemap
            </h4>
            <ul className="space-y-2.5 text-sm font-sans">
              <li>
                <a href="#features" className="hover:text-brand-pink transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-brand-pink transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#hero" className="hover:text-brand-pink transition-colors">
                  Top of Page
                </a>
              </li>
            </ul>
          </div>

          {/* Social connections column */}
          <div className="md:col-span-2 flex flex-col space-y-3.5">
            <h4 className="font-display font-black text-sm text-gray-100 tracking-wider uppercase">
              Community
            </h4>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full bg-gray-901 border border-gray-800 text-gray-400 hover:text-white hover:bg-gray-800 transition-all shadow-xs shrink-0"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full bg-gray-901 border border-gray-800 text-gray-400 hover:text-white hover:bg-gray-800 transition-all shadow-xs shrink-0"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Lower copyright row */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 text-xs text-gray-500 gap-4">
          <div className="flex items-center gap-1.5 leading-none font-sans">
            <span>© {new Date().getFullYear()} Ambition Crush. Developed with</span>
            <Heart className="w-3.5 h-3.5 text-brand-pink-medium fill-brand-pink-medium" />
            <span>for direct creator support.</span>
          </div>
          
          <div className="flex items-center gap-1.5 bg-gray-900/60 border border-gray-800/80 px-4 py-2 rounded-full">
            <Info className="w-3.5 h-3.5 text-brand-pink" />
            <span className="font-bold text-gray-400 uppercase tracking-wider text-[8px]">Direct creator supports are calculated in local credits</span>
          </div>

          <button
            onClick={scrollToTop}
            className="group inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors cursor-pointer"
          >
            Back to top
            <span className="p-1 rounded-full bg-gray-900 border border-gray-800 group-hover:bg-gray-800 group-hover:translate-y-[-2px] transition-all">
              <ArrowUp className="w-3 h-3" />
            </span>
          </button>
        </div>

      </div>
    </footer>
  );
}
