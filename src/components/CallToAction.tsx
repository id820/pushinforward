import { motion } from 'motion/react';
import { ASSETS } from '../data';

export default function CallToAction() {
  return (
    <section className="relative py-24 px-6 md:py-32 overflow-hidden bg-smooth-gradient flex justify-center items-center">
      {/* Background ambient orbs to match the theme */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3], x: [0, 40, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] left-[-10%] w-[400px] h-[400px] bg-brand-pink-medium/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.4, 0.2], y: [0, -30, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-brand-pink/30 rounded-full blur-3xl"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 max-w-4xl w-full mx-auto"
      >
        <div className="flex flex-col items-center justify-center p-10 md:p-16 rounded-[2rem] bg-white/40 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_rgba(138,80,130,0.1)] relative overflow-hidden group">
          {/* Subtle iridescent hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-brand-pink-soft/20 via-transparent to-brand-pink-light/40 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-display font-black text-5xl md:text-7xl text-brand-pink-dark drop-shadow-sm mb-4 text-center tracking-wide"
          >
            Game For Good
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="font-sans text-xl md:text-3xl font-semibold text-gray-800 text-center max-w-2xl mb-10 md:mb-12 leading-relaxed"
          >
            Play Games to Directly Support Your Favorite Organization.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row justify-center items-center gap-6 w-full max-w-lg mx-auto"
          >
            <a
              href={ASSETS.playStore}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto flex justify-center transition-all duration-300 hover:scale-105 active:scale-95 group/btn relative"
            >
              <div className="absolute inset-0 bg-brand-pink/30 blur-xl rounded-full opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300" />
              <img
                src="/android.png"
                alt="Get it on Google Play"
                className="w-56 md:w-64 h-auto drop-shadow-lg relative z-10"
              />
            </a>
            
            <a
              href={ASSETS.appStore}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto flex justify-center transition-all duration-300 hover:scale-105 active:scale-95 group/btn relative"
            >
              <div className="absolute inset-0 bg-brand-pink/30 blur-xl rounded-full opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300" />
              <img
                src="/apple.png"
                alt="Download on the App Store"
                className="w-56 md:w-64 h-auto drop-shadow-lg relative z-10"
              />
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
