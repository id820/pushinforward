import { motion } from 'motion/react';
import { ASSETS } from '../data';

export default function DownloadSection() {
  return (
    <section id="download-section" className="relative py-24 md:py-32 bg-smooth-gradient overflow-hidden border-t border-brand-pink-light">
      {/* Visual background glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-brand-pink-soft/80 rounded-full blur-3xl -z-10 pointer-events-none"></div>
      
      {/* Desktop Layout (3-Column) */}
      <div className="hidden md:grid grid-cols-3 items-center justify-items-center max-w-6xl mx-auto px-6 relative">
        {/* Left Column: Google Play Button */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center w-full"
        >
          <a
            href={ASSETS.playStore}
            target="_blank"
            rel="noreferrer"
            className="group block transition-transform duration-300 hover:scale-105 hover:rotate-[-2deg]"
          >
            <img
              src="/android.png"
              alt="Get it on Google Play"
              className="w-56 lg:w-64 h-auto drop-shadow-xl transition-all duration-300 group-hover:drop-shadow-2xl"
            />
          </a>
        </motion.div>

        {/* Center Column: Floating Cellphone */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative flex justify-center z-10 w-full"
        >
          <motion.img
            src="/phone.png"
            alt="Ambition Crush Cellphone Mockup"
            className="w-72 lg:w-85 h-auto object-contain drop-shadow-[0_35px_40px_rgba(138,80,130,0.22)]"
            animate={{ y: [0, -20, 0] }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>

        {/* Right Column: App Store Button */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center w-full"
        >
          <a
            href={ASSETS.appStore}
            target="_blank"
            rel="noreferrer"
            className="group block transition-transform duration-300 hover:scale-105 hover:rotate-[2deg]"
          >
            <img
              src="/apple.png"
              alt="Download on the App Store"
              className="w-56 lg:w-64 h-auto drop-shadow-xl transition-all duration-300 group-hover:drop-shadow-2xl"
            />
          </a>
        </motion.div>
      </div>

      {/* Mobile Layout (Stacked/Centered) */}
      <div className="flex flex-col md:hidden items-center justify-center gap-10 px-6">
        {/* Cellphone at the top */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative flex justify-center w-full"
        >
          <motion.img
            src="/phone.png"
            alt="Ambition Crush Cellphone Mockup"
            className="w-56 sm:w-64 h-auto object-contain drop-shadow-[0_20px_25px_rgba(138,80,130,0.18)]"
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>

        {/* Store Buttons side-by-side below */}
        <div className="flex flex-row justify-center items-center gap-4 w-full max-w-sm">
          <a
            href={ASSETS.playStore}
            target="_blank"
            rel="noreferrer"
            className="flex-1 transition-transform duration-300 hover:scale-105 active:scale-95"
          >
            <img
              src="/android.png"
              alt="Get it on Google Play"
              className="w-full h-auto drop-shadow-md"
            />
          </a>
          <a
            href={ASSETS.appStore}
            target="_blank"
            rel="noreferrer"
            className="flex-1 transition-transform duration-300 hover:scale-105 active:scale-95"
          >
            <img
              src="/apple.png"
              alt="Download on the App Store"
              className="w-full h-auto drop-shadow-md"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
