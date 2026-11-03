import React from 'react';
import { Award, GraduationCap, ShieldCheck, Heart, Sparkles, Building2, Calendar, CheckCircle } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

export const EeatCredentials: React.FC = () => {
  return (
    <section id="eeat-sobre" className="py-16 bg-stone-50 border-y border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4 text-emerald-700" />
            <span>Padrão EEAT & Autoridade Profissional</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
            Conheça a Dra. Audrey Scopel Paim
          </h2>
          <p className="text-slate-600 text-base">
            Ciência, empatia e capacitação pós-graduada para garantir o melhor diagnóstico e cuidado fisioterapêutico em Caxias do Sul.
          </p>
        </div>

        {/* EEAT 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          
          {/* Experience */}
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-2xs space-y-3 relative overflow-hidden group hover:border-emerald-500 transition-all">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center font-bold">
              <Calendar className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-lg font-bold text-slate-900">1. Experiência Clínica</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Atuação ininterrupta em Caxias do Sul desde <strong className="text-slate-900">2 de março de 2020</strong>. Centenas de pacientes reabilitados e acompanhados com protocolo individualizado.
            </p>
            <div className="pt-2 text-[11px] font-semibold text-emerald-800 flex items-center gap-1">
              <CheckCircle className="w-3.5 h-3.5" />
              <span>+5 Anos em Caxias do Sul</span>
            </div>
          </div>

          {/* Expertise */}
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-2xs space-y-3 relative overflow-hidden group hover:border-emerald-500 transition-all">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center font-bold">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-lg font-bold text-slate-900">2. Especialização</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Pós-graduação em <strong className="text-slate-900">Saúde da Mulher</strong> e <strong className="text-slate-900">Dermato-Funcional</strong>. Formação completa em Pilates Clássico, Contemporâneo e Taping avançado.
            </p>
            <div className="pt-2 text-[11px] font-semibold text-emerald-800 flex items-center gap-1">
              <CheckCircle className="w-3.5 h-3.5" />
              <span>Titulada e Certificada</span>
            </div>
          </div>

          {/* Authoritativeness */}
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-2xs space-y-3 relative overflow-hidden group hover:border-emerald-500 transition-all">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center font-bold">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-lg font-bold text-slate-900">3. Método Próprio</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Desenvolvedora exclusiva do <strong className="text-emerald-900">Método High Fitness®</strong>, aliando estímulo metabólico e ciência biomecânica para emagrecimento duradouro sem lesões.
            </p>
            <div className="pt-2 text-[11px] font-semibold text-emerald-800 flex items-center gap-1">
              <CheckCircle className="w-3.5 h-3.5" />
              <span>Pioneirismo em Caxias</span>
            </div>
          </div>

          {/* Trustworthiness */}
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-2xs space-y-3 relative overflow-hidden group hover:border-emerald-500 transition-all">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center font-bold">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-lg font-bold text-slate-900">4. Transparência & Ética</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Consultório regulamentado no CREFITO-5. Registro ativo, localização física auditável no Bairro Exposição e avaliações reais 5 estrelas no Google.
            </p>
            <div className="pt-2 text-[11px] font-semibold text-emerald-800 flex items-center gap-1">
              <CheckCircle className="w-3.5 h-3.5" />
              <span>Google Business 5.0★</span>
            </div>
          </div>

        </div>

        {/* Detailed Professional Credentials Box */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900">
                Formação Acadêmica & Técnicas Dominadas
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                A Dra. Audrey Scopel Paim dedica-se continuamente ao aprimoramento técnico para oferecer aos seus pacientes de Caxias do Sul tratamentos fundamentados na fisioterapia baseada em evidências.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-800 pt-2">
                <div className="p-3 rounded-xl bg-stone-50 border border-stone-200/80">
                  <strong className="block font-semibold text-emerald-900 mb-0.5">Pós-Graduação em Saúde da Mulher</strong>
                  <span>Especializada no acompanhamento pré e pós-parto, incontinência pélvica e gestação sem dores.</span>
                </div>
                <div className="p-3 rounded-xl bg-stone-50 border border-stone-200/80">
                  <strong className="block font-semibold text-emerald-900 mb-0.5">Pós-Graduação Dermato-Funcional</strong>
                  <span>Taping avançado para pré, intra e pós-cirurgia plástica e protocolo de eliminação de fibroses.</span>
                </div>
                <div className="p-3 rounded-xl bg-stone-50 border border-stone-200/80">
                  <strong className="block font-semibold text-emerald-900 mb-0.5">Formação em Pilates Clássico & Contemporâneo</strong>
                  <span>Domínio integral de aparelhos como Reformer, Cadillac, Chair e Barrel.</span>
                </div>
                <div className="p-3 rounded-xl bg-stone-50 border border-stone-200/80">
                  <strong className="block font-semibold text-emerald-900 mb-0.5">Método Abdominal Hipopressivo</strong>
                  <span>Certificação no tratamento da diástase abdominal, vácuo e reabilitação do assoalho pélvico.</span>
                </div>
              </div>
            </div>

            {/* Right side Location & Contact proof */}
            <div className="lg:col-span-4 bg-emerald-900 text-white p-6 rounded-2xl space-y-4">
              <div className="flex items-center gap-2 text-emerald-300 font-semibold text-xs tracking-wider uppercase">
                <Building2 className="w-4 h-4" />
                <span>Localização Física Auditada</span>
              </div>

              <div className="space-y-2 text-xs text-emerald-100">
                <p className="font-bold text-white text-sm">
                  {CLINIC_INFO.name}
                </p>
                <p>{CLINIC_INFO.address.formatted}</p>
                <p className="pt-2 text-emerald-200 border-t border-emerald-800">
                  <strong>Horários:</strong><br />
                  {CLINIC_INFO.workingHours.weekdays}<br />
                  {CLINIC_INFO.workingHours.friday}
                </p>
              </div>

              <a
                href={CLINIC_INFO.address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block w-full py-2.5 px-4 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-medium text-xs text-center transition-colors"
              >
                Ver no Google Maps (Rota Oficial)
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
