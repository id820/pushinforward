import { ASSETS } from '../data';
import { Smartphone } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="main-footer"
      className="w-full bg-white/50 backdrop-blur-md py-6 border-t border-brand-pink-light"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 sm:gap-4">
          {/* Logo Section */}
          <div 
            className="flex items-center space-x-3 group cursor-pointer"
            onClick={scrollToTop}
          >
            <img
              src={ASSETS.logo}
              alt="Ambition Crush Logo"
              referrerPolicy="no-referrer"
              className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </div>

          {/* Copyright Notice */}
          <div className="text-sm font-sans text-gray-500 font-medium text-center">
            &copy; {new Date().getFullYear()} Ambition Crush. All rights reserved.
          </div>

          {/* CTA / Downloads Callout - Pointing directly to App Store */}
          <div>
            <a
              href={ASSETS.appStore}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center px-4 py-2 border-2 border-brand-pink-medium bg-white/40 backdrop-blur-xs text-xs font-bold uppercase tracking-widest rounded-xl text-brand-pink-medium hover:bg-white/80 transition-all duration-200 shadow-xs cursor-pointer"
            >
              <Smartphone className="w-4 h-4 mr-1.5" />
              Download App
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
