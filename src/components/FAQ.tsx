import { useState } from 'react';
import { FAQ_DATA } from '../data';
import { HelpCircle, ChevronDown, ChevronUp, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-24 bg-gradient-to-b from-white via-brand-pink-soft/20 to-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Title */}
        <div className="text-center mb-16">
          <span className="font-sans text-xs font-black tracking-widest uppercase bg-brand-pink-soft px-4 py-1.5 rounded-full border border-brand-pink-light text-brand-pink-dark">
            Frequently Asked Questions
          </span>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-gray-950 mt-4 mb-5 uppercase tracking-tighter">
            Got Questions? We Have Answers
          </h2>
          <p className="font-sans text-gray-600 max-w-xl mx-auto text-base">
            Understand how our platform operates, why playing supports creative ambitions, and how to get the most out of your trivia sessions.
          </p>
        </div>

        {/* FAQ list */}
        <div className="space-y-4">
          {FAQ_DATA.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className={`bg-white rounded-[2rem] border border-brand-pink-soft overflow-hidden transition-all duration-300 ${
                  isOpen ? 'shadow-xl shadow-brand-pink-soft/20 ring-1 ring-brand-pink-light' : 'hover:bg-brand-pink-soft/10'
                }`}
              >
                {/* Accordion Trigger Header */}
                <button
                  onClick={() => toggleIndex(index)}
                  className="w-full text-left p-6 flex items-center justify-between gap-4 font-display font-extrabold text-gray-900 hover:text-brand-pink-medium transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-brand-pink-medium shrink-0" />
                    <span className="text-base sm:text-lg tracking-tight leading-snug">{item.question}</span>
                  </span>
                  
                  <span className={`p-1.5 rounded-full bg-brand-pink-soft text-brand-pink-dark transition-transform duration-300 ${isOpen ? 'rotate-180 bg-brand-pink-medium text-white' : ''}`}>
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>

                {/* Animated Accordion Body */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-gray-600 leading-relaxed border-t border-brand-pink-soft">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            );
          })}
        </div>

        {/* Contact/Support CTA block */}
        <div className="mt-16 text-center bg-white rounded-2xl p-6 border-2 border-brand-pink-soft text-sm font-sans flex flex-col sm:flex-row items-center justify-center gap-4">
          <div className="flex items-center gap-2.5 text-brand-pink-dark font-bold text-center sm:text-left">
            <MessageCircle className="w-5 h-5 text-brand-pink-medium" />
            Need specialized community integration help?
          </div>
          <a
            href="mailto:support@ambitioncrush.com"
            className="inline-flex items-center justify-center px-4 py-2.5 bg-brand-pink-medium hover:bg-brand-pink-dark text-white text-[10px] font-extrabold uppercase tracking-widest rounded-xl transition-colors cursor-pointer"
          >
            Contact Support
          </a>
        </div>

      </div>
    </section>
  );
}
