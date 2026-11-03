import React from 'react';
import { Star, ShieldCheck, MessageSquare, ExternalLink, UserCheck } from 'lucide-react';
import { TESTIMONIALS_LIST, CLINIC_INFO } from '../data/clinicData';

export const GoogleReviewsSection: React.FC = () => {
  return (
    <section id="avaliacoes" className="py-16 bg-stone-50 border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider">
            <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
            <span>Google Business Profile • Avaliações Reais</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
            Aprovação Máxima das Pacientes em Caxias do Sul
          </h2>
          <p className="text-slate-600 text-base">
            Depoimentos verificados de quem vive a transformação no tratamento de dor, pilates e pós-operatório com a Dra. Audrey.
          </p>

          {/* Rating Badge */}
          <div className="pt-2 flex items-center justify-center gap-3">
            <span className="text-3xl font-bold text-slate-900 font-serif">5.0</span>
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400" />
              ))}
            </div>
            <span className="text-xs text-slate-600 font-medium">(128+ Avaliações no Google Meu Negócio)</span>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {TESTIMONIALS_LIST.map((t) => (
            <div
              key={t.id}
              className="bg-white p-6 rounded-2xl border border-stone-200 shadow-2xs flex flex-col justify-between space-y-4 relative"
            >
              <div className="space-y-3">
                {/* Rating Stars & Date */}
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] text-slate-400">{t.date}</span>
                </div>

                {/* Comment */}
                <p className="text-xs text-slate-700 leading-relaxed italic">
                  "{t.comment}"
                </p>
              </div>

              {/* Patient Info */}
              <div className="pt-3 border-t border-stone-100 space-y-1">
                <div className="flex items-center gap-1.5">
                  <UserCheck className="w-3.5 h-3.5 text-emerald-700" />
                  <span className="font-bold text-xs text-slate-900">{t.name}</span>
                </div>
                <span className="block text-[11px] text-emerald-800 font-medium">
                  {t.service}
                </span>
                <span className="block text-[10px] text-slate-500">
                  📍 {t.neighborhood}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Google Business Link Banner */}
        <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs max-w-2xl mx-auto text-center space-y-3">
          <p className="text-xs text-slate-700 font-medium">
            Você já é paciente da Dra. Audrey Scopel Paim? Sua opinião fortalece a autoridade de saúde em Caxias do Sul!
          </p>
          <a
            href={CLINIC_INFO.socials.googleSite}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 py-2.5 px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs shadow transition-colors"
          >
            <MessageSquare className="w-4 h-4 text-emerald-400" />
            <span>Ver Perfil e Avaliações no Google</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
};
