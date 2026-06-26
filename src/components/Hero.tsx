import { useEffect, useState } from 'react';
import { ASSETS } from '../data';
import { CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  const [currentUrl, setCurrentUrl] = useState('https://id820.net');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setCurrentUrl(window.location.href);
    }
  }, []);

  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&color=8a5082&data=${encodeURIComponent(
    currentUrl
  )}`;

  return (
    <section id="hero" className="relative min-h-screen lg:h-screen lg:overflow-hidden pt-20 pb-10 flex items-center justify-center">
      {/* Background Image Layer: Anchored to the right and blended with fine gradients */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src={ASSETS.background}
          alt="Ambition Crush Context Background"
          referrerPolicy="no-referrer"
          className="absolute right-0 top-0 h-full w-full lg:w-2/3 object-cover object-[right_center] opacity-30 select-none pointer-events-none"
        />
        {/* Custom gradient masking for visual smoothness */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent"></div>
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white via-white/60 to-transparent"></div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white via-white/60 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full" style={{ paddingTop: '2em' }}>
        {/* Interactive Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Core Typography block */}
          <div className="lg:col-span-8 flex flex-col items-center lg:items-start text-center lg:text-left">
            
            {/* Mega Bold Typography Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-display font-black text-6xl sm:text-8xl lg:text-[7.5rem] xl:text-[8.5rem] leading-[0.8] text-gray-950 uppercase mb-4 text-left"
            >
              CRUSH YOUR <br />
              <span className="text-brand-pink-medium">AMBITION.</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="font-sans text-base sm:text-lg text-gray-600 max-w-xl font-medium mb-6 leading-relaxed text-left"
            >
              Play Trivia to directly support <span className="font-bold text-brand-pink-dark border-b-2 border-brand-pink-light">Ambition Crush</span>. Tested designs that amplify creators while expanding mental focus.
            </motion.p>

            {/* Store CTA action group and compact QR code */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center gap-6 w-full lg:w-auto"
            >
              {/* Column for downloads */}
              <div className="flex flex-col gap-3 w-full sm:w-56">
                {/* Apple App Store */}
                <a
                  href={ASSETS.appStore}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative w-full inline-flex items-center justify-center bg-gray-950 text-white font-medium rounded-2xl px-5 py-3 transition-all duration-300 hover:bg-gray-900 hover:shadow-xl hover:-translate-y-0.5"
                >
                  <div className="flex items-center text-left">
                    <svg className="w-5 h-5 mr-3 fill-current text-white" viewBox="0 0 24 24">
                      <path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,22C14.32,22.05 13.89,21.24 12.37,21.24C10.84,21.24 10.37,21.97 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.1,16.67C20.08,16.74 19.67,18.11 18.71,19.5M15.97,4.17C16.63,3.37 17.07,2.28 16.95,1C16,1.04 14.9,1.6 14.24,2.38C13.68,3.04 13.19,4.14 13.34,5.39C14.39,5.47 15.4,4.88 15.97,4.17Z" />
                    </svg>
                    <div>
                      <span className="block text-[8px] font-bold tracking-widest text-gray-400 uppercase leading-none">Download on the</span>
                      <span className="block text-sm font-extrabold mt-0.5">App Store</span>
                    </div>
                  </div>
                </a>

                {/* Google Play Store */}
                <a
                  href={ASSETS.playStore}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative w-full inline-flex items-center justify-center bg-gray-900 text-white font-medium rounded-2xl px-5 py-3 transition-all duration-300 hover:bg-gray-800 hover:shadow-xl hover:-translate-y-0.5"
                >
                  <div className="flex items-center text-left">
                    <svg className="w-5 h-5 mr-3 fill-current text-white" viewBox="0 0 24 24">
                      <path d="M3,5.27V18.73L16.55,12L3,5.27M17.87,11.33L19.42,12.1L17.87,12.87L3.87,19.83L16.55,12L3.87,4.17L17.87,11.33Z" />
                    </svg>
                    <div>
                      <span className="block text-[8px] font-bold tracking-widest text-gray-400 uppercase leading-none">Get it on</span>
                      <span className="block text-sm font-extrabold mt-0.5">Google Play</span>
                    </div>
                  </div>
                </a>
              </div>

              {/* Compact QR Code Card right next to CTAs */}
              <div className="hidden sm:block bg-white/80 p-3.5 rounded-2xl border border-brand-pink-light shadow-md relative max-w-[190px] w-full text-center hover:shadow-brand-pink-soft/50 transition-shadow duration-300">
                <div className="absolute -top-2 left-6 right-6 bg-brand-pink-medium text-white text-[8px] font-bold tracking-widest uppercase py-0.5 rounded-full shadow-xs">
                  Scan to Play
                </div>
                
                <div className="bg-brand-pink-soft/50 p-2 rounded-xl mb-2 flex items-center justify-center border border-brand-pink-light/60">
                  <img
                    src={qrCodeUrl}
                    alt="Scan to Play QR Code"
                    className="w-20 h-20 object-contain mix-blend-multiply"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <p className="font-mono text-[8px] bg-brand-pink-soft/80 text-brand-pink-medium py-1 rounded-md select-all overflow-hidden text-ellipsis whitespace-nowrap px-2 border border-brand-pink-light/40 font-medium">
                  {currentUrl}
                </p>
              </div>
            </motion.div>

            {/* Value trust indicators */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mt-6 flex flex-wrap justify-center lg:justify-start gap-y-2 gap-x-6 text-xs text-gray-500"
            >
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle className="w-3.5 h-3.5 text-brand-pink-medium" />
                No Account Required
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle className="w-3.5 h-3.5 text-brand-pink-medium" />
                Daily Free Packs
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle className="w-3.5 h-3.5 text-brand-pink-medium" />
                100% Secure Flow
              </span>
            </motion.div>
          </div>

          {/* Cellphone Mockup Section (Desktop on right side, responsive display) */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="relative w-full max-w-[280px] sm:max-w-[320px] lg:max-w-full transition-transform duration-500 hover:scale-[1.02] flex justify-center"
            >
              <img
                src="https://id820.net/misc/clientes/ambitioncrush/assets/phone.png"
                alt="Ambition Crush Mobile App Mockup"
                className="w-full h-auto object-contain filter drop-shadow-[0_20px_40px_rgba(138,80,130,0.25)] select-none pointer-events-none"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
