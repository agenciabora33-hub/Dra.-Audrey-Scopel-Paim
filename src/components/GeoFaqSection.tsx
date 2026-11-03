import React, { useState } from 'react';
import { FAQ_LIST } from '../data/clinicData';
import { HelpCircle, ChevronDown, ChevronUp, Code2, Check, Sparkles } from 'lucide-react';

interface GeoFaqSectionProps {
  onOpenSchemaModal: () => void;
}

export const GeoFaqSection: React.FC<GeoFaqSectionProps> = ({ onOpenSchemaModal }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq-geo" className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-3 mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-emerald-700" />
            <span>GEO • Otimizado para Motores de Busca por IA</span>
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
            Perguntas Frequentes sobre Tratamentos
          </h2>
          <p className="text-slate-600 text-sm">
            Dúvidas respondidas de forma clara sobre Pilates, Taping, Hipopressivo e localização do consultório no Bairro Exposição em Caxias do Sul.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {FAQ_LIST.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-stone-50 rounded-2xl border border-stone-200 overflow-hidden transition-all shadow-2xs"
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full p-5 text-left font-semibold text-slate-900 text-sm sm:text-base flex items-center justify-between gap-4 hover:text-emerald-900"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-5 h-5 text-emerald-700 shrink-0" />
                    <span>{item.question}</span>
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-emerald-700 shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-700 leading-relaxed border-t border-stone-200/60 bg-white space-y-3">
                    <p>{item.answer}</p>
                    
                    {/* Keyword entity badges */}
                    <div className="pt-2 flex flex-wrap items-center gap-1.5">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Tags GEO:</span>
                      {item.keywords.map((kw, i) => (
                        <span key={i} className="text-[10px] bg-stone-100 text-slate-600 px-2 py-0.5 rounded border border-stone-200 font-mono">
                          #{kw}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Schema Inspection Trigger */}
        <div className="mt-8 text-center bg-stone-50 p-4 rounded-2xl border border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-left">
            <span className="block text-xs font-bold text-slate-900">Schema.org FAQPage Ativo</span>
            <span className="text-[11px] text-slate-500">Todas as respostas acima estão estruturadas em JSON-LD para indexação instantânea no Google AI Overviews.</span>
          </div>
          <button
            onClick={onOpenSchemaModal}
            className="px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-mono text-xs flex items-center gap-1.5 shrink-0 transition-colors"
          >
            <Code2 className="w-4 h-4 text-emerald-300" />
            <span>Inspecionar Schema JSON-LD</span>
          </button>
        </div>

      </div>
    </section>
  );
};
