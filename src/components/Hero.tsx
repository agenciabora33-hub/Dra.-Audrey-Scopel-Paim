import React from 'react';
import { ShieldCheck, Star, MapPin, Calendar, Award, MessageCircle, ArrowRight, Activity, CheckCircle2 } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface HeroProps {
  onOpenLeadModal: (serviceName?: string) => void;
  onScrollToSection: (id: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenLeadModal, onScrollToSection }) => {
  return (
    <section className="relative bg-gradient-to-b from-emerald-50/70 via-stone-50 to-white pt-8 pb-16 lg:py-20 overflow-hidden">
      {/* Decorative background grid and soft glow */}
      <div className="absolute inset-0 bg-[radial-gradient(#047857_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.03] pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-200/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Copy & Local SEO Authority */}
          <div className="lg:col-span-7 space-y-6">
            

            {/* Main SEO/GEO Heading H1 */}
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              Fisioterapia, Pilates e Taping em <span className="text-emerald-800 underline decoration-emerald-300 underline-offset-4">Caxias do Sul</span>
            </h1>

            {/* Subtitle with EEAT expertise statement */}
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Atendimento fisioterapêutico especializado conduzido por <strong className="text-slate-900 font-semibold">Dra. Audrey Scopel Paim</strong>. Pós-graduada em Saúde da Mulher e Dermato-Funcional. Referência em Pilates, Taping pré e pós-cirúrgico, Método Abdominal Hipopressivo e o exclusivo <span className="text-emerald-900 font-bold bg-emerald-100/60 px-1 rounded">Método High Fitness®</span>.
            </p>

            {/* Core Value Checklist for conversion */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm text-slate-800">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>Atendimento individual e personalizado</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>Especialista em cirurgia plástica & pós-parto</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>Alívio imediato de dores musculares e coluna</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>Estúdio completo na Rua Santos Dumont</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              <a
                href={CLINIC_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-base shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Agendar no WhatsApp ({CLINIC_INFO.phone})</span>
              </a>

              <button
                onClick={() => onScrollToSection('triagem')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-slate-300 hover:border-emerald-700 text-slate-800 hover:text-emerald-900 font-medium text-base shadow-2xs hover:bg-emerald-50/50 transition-all"
              >
                <Activity className="w-5 h-5 text-emerald-700" />
                <span>Triagem de Sintomas Grátis</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Local NAP Verification Bar for Google Local Ranking */}
            <div className="pt-6 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-700" />
                <span><strong>Endereço:</strong> {CLINIC_INFO.address.street}, {CLINIC_INFO.address.number}, {CLINIC_INFO.address.room}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-emerald-700" />
                <span><strong>Desde 2020:</strong> +5 Anos de Atuação Contínua</span>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Portrait & Trust Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Decorative Frame */}
              <div className="absolute -inset-2 bg-gradient-to-r from-emerald-600 to-teal-500 rounded-3xl blur-lg opacity-20 transform rotate-1" />
              
              {/* Image Container */}
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-xl">
                <img
                  src="https://lh3.googleusercontent.com/fCn9-cbH1H3gD044QE-zEuUY9bFfikdxWCJMOBlvRVRcaW-nLjROWBJmlhEdNSauL4Q7YnHvv1_n40DxSw=w2026"
                  alt="Dra. Audrey Scopel Paim - Fisioterapeuta em Caxias do Sul"
                  className="w-full h-[420px] object-cover object-top"
                  referrerPolicy="no-referrer"
                />

                {/* Overlaid Floating Trust Card */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-xl border border-slate-100 shadow-lg space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                      Qualificação EEAT Garantida
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded">
                      <Award className="w-3.5 h-3.5" />
                      CREFITO Ativo
                    </span>
                  </div>

                  <p className="text-xs text-slate-700 leading-snug">
                    <strong>Pós-Graduação:</strong> Saúde da Mulher e Dermato-Funcional. Formada em Pilates Clássico/Contemporâneo e Taping Avançado.
                  </p>

                  <div className="pt-1 flex items-center justify-between text-[11px] text-slate-500 border-t border-slate-100">
                    <span>Atendimento com Hora Marcada</span>
                    <span className="font-semibold text-emerald-800">Caxias do Sul - RS</span>
                  </div>
                </div>
              </div>

              {/* Floating Badge (Years of Experience) */}
              <div className="absolute -top-4 -left-4 bg-emerald-900 text-white p-3 rounded-2xl shadow-lg border border-emerald-700 flex items-center gap-3">
                <div className="p-2 bg-emerald-800 rounded-xl">
                  <Award className="w-6 h-6 text-emerald-300" />
                </div>
                <div>
                  <span className="block font-bold text-lg leading-none">+5 ANOS</span>
                  <span className="text-[11px] text-emerald-200">De Autoridade Local</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
