import { motion } from 'motion/react';
import { ASSETS } from '../data';

// Helper hand-drawn background icon outlines
const StarOutline = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const LightningOutline = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

const SquiggleOutline = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className}>
    <path d="M2 12c3-4 6-4 9 0s6 4 9 0" />
  </svg>
);

export default function DownloadSection() {
  return (
    <section
      id="download-section"
      className="relative min-h-[100vh] py-24 md:py-32 overflow-hidden border-t border-brand-pink-light flex items-center justify-center bg-[#0F1610]"
    >
      {/* Animated Gradient Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.7, 0.9, 0.7],
          x: [0, 50, 0],
          y: [0, -30, 0]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-brand-pink/30 rounded-full blur-3xl z-0 pointer-events-none"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.6, 0.8, 0.6],
          x: [0, -60, 0],
          y: [0, 40, 0]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/4 right-1/4 w-[250px] h-[250px] md:w-[450px] md:h-[450px] bg-brand-pink-medium/20 rounded-full blur-3xl z-0 pointer-events-none"
      />

      {/* Grid Pattern Overlay */}
      <div
        className="absolute inset-0 z-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(rgba(138, 80, 130, 0.3) 1.5px, transparent 1.5px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* Skewed Mesh Grid pattern on the right */}
      <div
        className="absolute right-0 top-0 w-1/3 h-full opacity-10 pointer-events-none z-0 hidden md:block"
        style={{
          backgroundImage: 'linear-gradient(rgba(138, 80, 130, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(138, 80, 130, 0.2) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          transform: 'skewY(-12deg) translateY(-20%)',
        }}
      />

      {/* Floating Outline Background Icons */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {/* Top-Left Star 1 */}
        <motion.div
          animate={{ y: [0, -10, 0], rotate: [0, 15, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[10%] left-[8%] text-brand-pink-medium/40 w-16 h-16 hidden md:block"
        >
          <StarOutline className="w-full h-full" />
        </motion.div>

        {/* Top-Left Star 2 (Smaller) */}
        <motion.div
          animate={{ y: [0, -6, 0], rotate: [0, -20, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute top-[15%] left-[14%] text-brand-pink-medium/30 w-10 h-10 hidden md:block"
        >
          <StarOutline className="w-full h-full" />
        </motion.div>

        {/* Top-Left Squiggle */}
        <motion.div
          animate={{ x: [0, 5, 0], y: [0, -5, 0], rotate: [-10, -5, -10] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[25%] left-[6%] text-brand-pink-medium/30 w-12 h-6 hidden md:block"
        >
          <SquiggleOutline className="w-full h-full" />
        </motion.div>

        {/* Top-Center Lightning */}
        <motion.div
          animate={{ y: [0, -12, 0], scale: [1, 1.05, 1], rotate: [12, 16, 12] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
          className="absolute top-[8%] right-[32%] text-brand-pink-medium/40 w-14 h-14"
        >
          <LightningOutline className="w-full h-full" />
        </motion.div>

        {/* Top-Right Squiggle */}
        <motion.div
          animate={{ x: [0, -8, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[18%] right-[10%] text-brand-pink-medium/30 w-14 h-8 hidden md:block"
        >
          <SquiggleOutline className="w-full h-full" />
        </motion.div>

        {/* Bottom-Left Squiggle */}
        <motion.div
          animate={{ x: [0, 6, 0], y: [0, 4, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[20%] left-[10%] text-brand-pink-medium/40 w-16 h-8"
        >
          <SquiggleOutline className="w-full h-full" />
        </motion.div>

        {/* Bottom-Left Star */}
        <motion.div
          animate={{ y: [0, -8, 0], rotate: [0, -15, 0] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
          className="absolute bottom-[10%] left-[22%] text-brand-pink-medium/30 w-12 h-12 hidden md:block"
        >
          <StarOutline className="w-full h-full" />
        </motion.div>

        {/* Bottom-Right Star */}
        <motion.div
          animate={{ y: [0, -10, 0], rotate: [0, 20, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[8%] right-[35%] text-brand-pink-medium/45 w-14 h-14"
        >
          <StarOutline className="w-full h-full" />
        </motion.div>

        {/* Bottom-Right Lightning */}
        <motion.div
          animate={{ y: [0, -8, 0], scale: [1, 1.03, 1], rotate: [-15, -10, -15] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.1 }}
          className="absolute bottom-[12%] right-[12%] text-brand-pink-medium/40 w-16 h-16"
        >
          <LightningOutline className="w-full h-full" />
        </motion.div>

        {/* Small Ambient Dots */}
        <div className="absolute top-[35%] left-[25%] w-2 h-2 rounded-full bg-brand-pink-medium/40 hidden md:block" />
        <div className="absolute top-[60%] right-[25%] w-3 h-3 rounded-full bg-brand-pink-medium/30 hidden md:block" />
        <div className="absolute bottom-[30%] left-[35%] w-2.5 h-2.5 rounded-full bg-brand-pink-medium/30 hidden md:block" />
      </div>

      {/* Content wrapper with relative z-10 */}
      <div className="relative z-10 w-full">
        {/* Desktop Layout (3-Column) */}
        <div className="hidden md:grid grid-cols-3 items-center justify-items-center max-w-6xl mx-auto px-6 relative">
          {/* Left Column: Google Play Button */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col items-center justify-center w-full relative min-h-[380px]"
          >
            {/* 3D Iridescent Android Mascot behind the button */}
            <motion.div
              animate={{
                y: [0, -10, 0],
                rotate: [-8, -6, -8]
              }}
              transition={{
                duration: 5.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -z-10 w-[380px] lg:w-[450px] h-auto pointer-events-none select-none"
            >
              <img
                src="./public/android-3d.png"
                alt="3D Android Mascot"
                className="w-full h-auto object-contain filter drop-shadow-[0_20px_20px_rgba(138,80,130,0.12)] mix-blend-screen"
              />
            </motion.div>

            {/* Tilted Handwritten Text */}
            <motion.div
              animate={{ y: [0, -4, 0], rotate: [-10, -8, -10] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[20%] left-[-10px] lg:left-[-30px] flex flex-col items-center pointer-events-none select-none z-10"
            >
              <span
                className="font-display font-black text-4xl lg:text-5xl text-white tracking-wide drop-shadow-[0_4px_6px_rgba(0,0,0,0.9)]"
              >
                get it for android
              </span>
              <svg className="w-12 h-8 text-brand-pink-medium/60 transform rotate-[30deg] mt-1" viewBox="0 0 50 30" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M10,5 Q30,10 40,25" />
                <path d="M32,24 L41,26 L42,16" />
              </svg>
            </motion.div>

            <a
              href={ASSETS.playStore}
              target="_blank"
              rel="noreferrer"
              className="group block transition-transform duration-300 hover:scale-105 hover:rotate-[-2deg] z-10"
            >
              <img
                src="./public/android.png"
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
              src="./public/phone.png"
              alt="Pushin' Forward Cellphone Mockup"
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
            className="flex flex-col items-center justify-center w-full relative min-h-[380px]"
          >
            {/* 3D Iridescent Apple Logo behind the button */}
            <motion.div
              animate={{
                y: [0, -10, 0],
                rotate: [8, 6, 8]
              }}
              transition={{
                duration: 5.7,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.3
              }}
              className="absolute -z-10 w-[320px] lg:w-[380px] h-auto pointer-events-none select-none"
            >
              <img
                src="./public/apple-3d.png"
                alt="3D Apple Logo"
                className="w-full h-auto object-contain filter drop-shadow-[0_20px_20px_rgba(138,80,130,0.12)] mix-blend-screen"
              />
            </motion.div>

            {/* Tilted Handwritten Text */}
            <motion.div
              animate={{ y: [0, -4, 0], rotate: [10, 8, 10] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
              className="absolute top-[20%] right-[-10px] lg:right-[-30px] flex flex-col items-center pointer-events-none select-none z-10"
            >
              <span
                className="font-display font-black text-4xl lg:text-5xl text-white tracking-wide drop-shadow-[0_4px_6px_rgba(0,0,0,0.9)]"
              >
                get it for iphone
              </span>
              <svg className="w-12 h-8 text-brand-pink-medium/60 transform -scale-x-100 rotate-[30deg] mt-1" viewBox="0 0 50 30" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M10,5 Q30,10 40,25" />
                <path d="M32,24 L41,26 L42,16" />
              </svg>
            </motion.div>

            <a
              href={ASSETS.appStore}
              target="_blank"
              rel="noreferrer"
              className="group block transition-transform duration-300 hover:scale-105 hover:rotate-[2deg] z-10"
            >
              <img
                src="./public/apple.png"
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
            className="relative justify-center w-full hidden"
          >
            <motion.img
              src="./public/phone.png"
              alt="Pushin' Forward Cellphone Mockup"
              className="w-56 sm:w-64 h-auto object-contain drop-shadow-[0_20px_25px_rgba(138,80,130,0.18)]"
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>

          {/* Store Buttons stacked vertically on mobile */}
          <div className="flex flex-col justify-center items-center gap-14 w-full max-w-xs relative z-20 mt-4">

            {/* Android Block */}
            <div className="flex flex-col items-center justify-center relative w-full gap-2">
              <motion.div
                animate={{ rotate: [-4, -2, -4] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="font-display font-black text-4xl text-white drop-shadow-[0_4px_6px_rgba(0,0,0,0.9)] select-none"
              >
                get it for android
              </motion.div>

              {/* 3D Android Mascot behind button on mobile */}
              <motion.div
                animate={{ y: [0, -6, 0], rotate: [-6, -4, -6] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -z-10 w-64 h-auto opacity-50 pointer-events-none select-none transform translateY(-5%)"
              >
                <img src="./public/android-3d.png" alt="" className="w-full h-auto object-contain mix-blend-screen" />
              </motion.div>
              <a
                href={ASSETS.playStore}
                target="_blank"
                rel="noreferrer"
                className="w-full max-w-[260px] transition-transform duration-300 hover:scale-105 active:scale-95 z-10 flex justify-center mx-auto"
              >
                <img
                  src="./public/android.png"
                  alt="Get it on Google Play"
                  className="w-full h-auto drop-shadow-xl"
                />
              </a>
            </div>

            {/* iPhone Block */}
            <div className="flex flex-col items-center justify-center relative w-full gap-2">
              <motion.div
                animate={{ rotate: [4, 2, 4] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                className="font-display font-black text-4xl text-white drop-shadow-[0_4px_6px_rgba(0,0,0,0.9)] select-none"
              >
                get it for iphone
              </motion.div>

              {/* 3D Apple Logo behind button on mobile */}
              <motion.div
                animate={{ y: [0, -6, 0], rotate: [6, 4, 6] }}
                transition={{ duration: 4.7, repeat: Infinity, ease: "easeInOut", delay: 0.25 }}
                className="absolute -z-10 w-56 h-auto opacity-50 pointer-events-none select-none transform translateY(-5%)"
              >
                <img src="./public/apple-3d.png" alt="" className="w-full h-auto object-contain mix-blend-screen" />
              </motion.div>
              <a
                href={ASSETS.appStore}
                target="_blank"
                rel="noreferrer"
                className="w-full max-w-[260px] transition-transform duration-300 hover:scale-105 active:scale-95 z-10 flex justify-center mx-auto"
              >
                <img
                  src="./public/apple.png"
                  alt="Download on the App Store"
                  className="w-full h-auto drop-shadow-xl"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
