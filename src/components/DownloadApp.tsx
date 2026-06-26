import { ASSETS } from '../data';
import { Download, Smartphone, Sparkles, CheckCircle, Apple, Play } from 'lucide-react';
import { motion } from 'motion/react';

export default function DownloadApp() {
  return (
    <section id="download-section" className="py-24 bg-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Mockup Showcase Column (Left on Desktop, or switch to right) */}
          <div className="lg:col-span-6 order-2 lg:order-1 flex justify-center">
            
            {/* Visual Phone Frame Simulator Container */}
            <div className="relative w-64 h-128 sm:w-72 sm:h-144 bg-gray-950 rounded-[45px] border-4 border-gray-901 p-2.5 shadow-2xl shadow-brand-pink-soft/50 flex flex-col overflow-hidden">
              
              {/* Dynamic camera punchhole decoration */}
              <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-16 h-4 bg-gray-950 rounded-full z-20 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-blue-950/80 mr-2"></div>
                <div className="w-1 h-1 rounded-full bg-blue-900/50"></div>
              </div>
 
              {/* Status Bar simulation */}
              <div className="flex items-center justify-between px-6 pt-5 pb-2 text-[10px] text-gray-500 font-bold z-10 w-full shrink-0">
                <span>09:41</span>
                <div className="flex items-center gap-1">
                  <span>5G</span>
                  <span>100%</span>
                </div>
              </div>
 
              {/* Screen Content Wrapper */}
              <div className="flex-1 bg-gradient-to-b from-brand-pink-soft to-white rounded-[32px] overflow-hidden p-5 flex flex-col relative">
                
                {/* Simulated Game Interface Background Elements */}
                <div className="absolute inset-0 bg-radial-gradient from-brand-pink-medium/10 via-transparent opacity-40"></div>
                
                {/* Simulated In-Game Logo */}
                <div className="flex items-center gap-2 mb-4 relative z-10">
                  <img
                    src={ASSETS.logo}
                    alt="Logo"
                    className="w-7 h-7 object-contain"
                    referrerPolicy="no-referrer"
                  />
                  <span className="font-display font-black text-xs text-gray-900 tracking-tight">
                    Ambition <span className="text-brand-pink-medium">Crush</span>
                  </span>
                </div>
 
                {/* Simulated In-Game Card */}
                <div className="bg-white/90 backdrop-blur-md rounded-2xl border border-brand-pink-light p-4 shadow-xs relative z-10 text-center mb-4 flex-1 flex flex-col justify-between overflow-hidden">
                  <div>
                    <span className="inline-block text-[9px] font-bold text-brand-pink-dark bg-brand-pink-soft px-2 py-0.5 rounded-full mb-2 uppercase">
                      In-Game Challenge
                    </span>
                    <h4 className="font-display font-bold text-xs sm:text-sm text-gray-950 leading-tight">
                      What is the chemical symbol for Dopamine's core precursor?
                    </h4>
                  </div>
 
                  {/* MCQ choices simulation inside phone */}
                  <div className="space-y-2 my-3">
                    <div className="p-2 text-[9px] font-bold text-brand-pink-dark bg-brand-pink-soft/80 border border-brand-pink-light rounded-lg text-left">
                      ✓ L-DOPA (C9H11NO4)
                    </div>
                    <div className="p-2 text-[9.5px] font-medium text-gray-655 border border-gray-100 rounded-lg text-left bg-white">
                      Tyramine
                    </div>
                    <div className="p-2 text-[9.5px] font-medium text-gray-655 border border-gray-100 rounded-lg text-left bg-white">
                      Ephedrine
                    </div>
                  </div>
 
                  {/* Support tracker feedback in simulated UI */}
                  <div className="bg-gradient-to-r from-brand-pink-medium to-brand-pink-dark p-3 rounded-xl text-white text-center">
                    <div className="text-[12px] font-black tracking-tight font-mono">
                      +120 SUPPORT CREDITS
                    </div>
                    <div className="text-[7px] text-brand-pink-light leading-none mt-0.5 tracking-wider uppercase font-bold">
                      DIRECT CREATOR BOOST REWARD
                    </div>
                  </div>
                </div>
 
                {/* Bottom App Bar navigation simulation */}
                <div className="flex justify-around items-center pt-2.5 border-t border-brand-pink-soft w-full text-[9px] font-mono font-bold text-gray-400">
                  <span className="text-brand-pink-medium font-sans">Play</span>
                  <span>Store</span>
                  <span>Ranks</span>
                  <span>Invite</span>
                </div>
 
              </div>
 
            </div>
 
          </div>
 
          {/* Slogans & Instructions column */}
          <div className="lg:col-span-6 order-1 lg:order-2 text-center lg:text-left">
            <span className="font-sans text-xs font-black tracking-widest uppercase bg-brand-pink-soft px-4 py-1.5 rounded-full border border-brand-pink-light inline-flex items-center gap-1.5 mb-6 text-brand-pink-dark">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              Available Worldwide
            </span>
            
            <h2 className="font-display font-black text-3xl sm:text-5xl text-gray-950 mb-6 leading-none uppercase tracking-tighter">
              Test Focus, Fuel Innovation Today
            </h2>
 
            <p className="font-sans text-base sm:text-lg text-gray-600 mb-8 leading-relaxed">
              Ambition Crush couples advanced brain challenges with direct funding support mechanisms. Skip mindless scroll states, activate your mental focus, and participate in authentic daily trivia battles.
            </p>
 
            {/* Core Checklists */}
            <div className="space-y-4 mb-10 text-left max-w-lg mx-auto lg:mx-0">
              <div className="flex items-start gap-4">
                <CheckCircle className="w-5 h-5 text-brand-pink-medium mt-0.5 shrink-0" />
                <div>
                  <h4 className="font-display font-extrabold text-gray-950 text-base uppercase tracking-tight">100% Secure Creator Support</h4>
                  <p className="font-sans text-xs sm:text-sm text-gray-500">Every ad impression or support package fuels our independent development budgets directly.</p>
                </div>
              </div>
 
              <div className="flex items-start gap-4">
                <CheckCircle className="w-5 h-5 text-brand-pink-medium mt-0.5 shrink-0" />
                <div>
                  <h4 className="font-display font-extrabold text-gray-950 text-base uppercase tracking-tight">Over 1,500 Curated Packs</h4>
                  <p className="font-sans text-xs sm:text-sm text-gray-500">Play from categorized sections like Tech startups, Artistry mechanics, Global History, and motivational neuro-chemistry.</p>
                </div>
              </div>
 
              <div className="flex items-start gap-4">
                <CheckCircle className="w-5 h-5 text-brand-pink-medium mt-0.5 shrink-0" />
                <div>
                  <h4 className="font-display font-extrabold text-gray-950 text-base uppercase tracking-tight">Real Desktop Cross-Sync</h4>
                  <p className="font-sans text-xs sm:text-sm text-gray-500">Connect desktop streams, scan mobile badges, and take your rankings universally.</p>
                </div>
              </div>
            </div>
 
            {/* Platform Badges Container */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center lg:justify-start">
              
              <a
                href={ASSETS.appStore}
                target="_blank"
                rel="noreferrer"
                className="group w-full sm:w-auto inline-flex items-center justify-center border-2 border-brand-pink bg-white hover:bg-brand-pink-soft/45 font-bold rounded-2xl px-6 py-4.5 transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer"
              >
                <Apple className="w-7 h-7 text-brand-pink-medium mr-3" />
                <div className="text-left font-sans text-xs">
                  <div className="text-slate-400 text-[10px] font-bold uppercase tracking-wider leading-none">Get it on iOS</div>
                  <div className="text-sm font-extrabold mt-1 text-gray-980">App Store download</div>
                </div>
              </a>
 
              <a
                href={ASSETS.playStore}
                target="_blank"
                rel="noreferrer"
                className="group w-full sm:w-auto inline-flex items-center justify-center border-2 border-brand-pink bg-white hover:bg-brand-pink-soft/45 font-bold rounded-2xl px-6 py-4.5 transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer"
              >
                <Play className="w-7 h-7 text-brand-pink-medium mr-3 fill-brand-pink-medium" />
                <div className="text-left font-sans text-xs">
                  <div className="text-slate-400 text-[10px] font-bold uppercase tracking-wider leading-none">Get it on Android</div>
                  <div className="text-sm font-extrabold mt-1 text-gray-980">Google Play store</div>
                </div>
              </a>
 
            </div>
 
          </div>
 
        </div>
      </div>
    </section>
  );
}
