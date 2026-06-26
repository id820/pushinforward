import { FEATURES_DATA } from '../data';
import { Heart, Brain, Trophy, Smartphone, ShieldCheck, Zap, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

const IC_MAP: { [key: string]: any } = {
  Heart: Heart,
  Brain: Brain,
  Trophy: Trophy,
  Smartphone: Smartphone
};

export default function Features() {
  return (
    <section id="features" className="py-24 bg-white relative overflow-hidden">
      {/* Absolute decorative glow element to feel high-craft */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-brand-pink-soft rounded-full mix-blend-multiply filter blur-3xl opacity-50 -translate-y-1/2 -z-0"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="font-sans text-xs font-black tracking-widest uppercase bg-brand-pink-soft px-4 py-1.5 rounded-full border border-brand-pink-light text-brand-pink-dark inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            Designed For High Achievers
          </span>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-gray-950 mt-4 mb-5 leading-none uppercase tracking-tighter">
            How Ambition Crush Transforms Trivia Play
          </h2>
          <p className="font-sans text-gray-600 text-base sm:text-lg">
            We've redesigned the standard trivia dynamic. Spend your active screen time answering mentally stimulating questions that directly elevate independent creator platforms.
          </p>
        </div>

        {/* Features Bento/Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES_DATA.map((feat, index) => {
            const IconComponent = IC_MAP[feat.icon] || Zap;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative bg-white p-7 rounded-[2rem] border border-brand-pink-soft hover:border-brand-pink shadow-md hover:shadow-2xl hover:shadow-brand-pink-soft/60 hover:-translate-y-1 transition-all duration-300 flex flex-col items-start"
              >
                {/* Icon wrapper badge */}
                <div className="p-3.5 rounded-2xl bg-brand-pink-soft text-brand-pink-medium mb-6 group-hover:bg-brand-pink-medium group-hover:text-white transition-all duration-300">
                  <IconComponent className="w-6 h-6 stroke-[2]" />
                </div>

                {/* Info Text */}
                <h3 className="font-display font-black text-lg text-gray-950 mb-3 uppercase tracking-tight group-hover:text-brand-pink-medium transition-colors">
                  {feat.title}
                </h3>
                
                <p className="font-sans text-sm text-gray-600 leading-relaxed mb-4">
                  {feat.description}
                </p>

                {/* Sub-indicator */}
                <div className="mt-auto pt-4 border-t border-brand-pink-soft w-full flex items-center justify-between text-[8px] font-mono font-bold tracking-widest uppercase text-slate-400">
                  <span>SECURE CONNECTED</span>
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Inline Support Callout Card */}
        <div className="mt-20 bg-gradient-to-br from-brand-pink-soft/40 via-white to-brand-pink-soft/10 rounded-[3rem] p-8 sm:p-12 border border-brand-pink-light text-center relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 p-8 text-brand-pink-soft">
            <ShieldCheck className="w-24 h-24 stroke-[1] pointer-events-none" />
          </div>

          <div className="relative z-10 max-w-2xl mx-auto">
            <h3 className="font-display font-black text-xl sm:text-3xl text-gray-950 mb-3 uppercase tracking-tighter">
              Direct Contribution Model
            </h3>
            <p className="font-sans text-sm sm:text-base text-gray-600 leading-relaxed mb-6">
              When you download the app and challenge your mind, ad shares and premium tiers provide real platform contributions. We keep trivia clean, honest, and filled with genuine ambition.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-xs font-bold text-brand-pink-dark font-sans">
              <span className="bg-white/85 border border-brand-pink-light px-4 py-2 rounded-full shadow-xs">✓ 100% Client Ads Privacy</span>
              <span className="bg-white/85 border border-brand-pink-light px-4 py-2 rounded-full shadow-xs">✓ Independent Dev Support</span>
              <span className="bg-white/85 border border-brand-pink-light px-4 py-2 rounded-full shadow-xs">✓ Secure App Sandboxes</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
