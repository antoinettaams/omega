import React, { useState } from 'react';
import { FAQ_LIST } from '../data/productData';
import { ChevronDown, HelpCircle } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-10 sm:py-14 bg-white border-t border-slate-200" id="faq">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-8">
          <span className="text-amber-700 font-bold uppercase text-xs tracking-wider bg-amber-50 px-3 py-1 rounded-full border border-amber-200 inline-flex items-center gap-1">
            <HelpCircle className="w-3.5 h-3.5" /> Questions Fréquentes
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-slate-950 mt-2">
            Tout Ce Que Vous Devez Savoir
          </h2>
        </div>

        <div className="space-y-3">
          {FAQ_LIST.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="border border-slate-200 rounded-2xl overflow-hidden bg-slate-50/50 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-3 font-bold text-slate-900 text-sm sm:text-base cursor-pointer hover:text-amber-700 transition-colors"
                  id={`faq-toggle-${idx}`}
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-amber-600' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 pb-5 pt-1 sm:px-5 text-xs sm:text-sm text-slate-600 border-t border-slate-100 leading-relaxed bg-white">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
