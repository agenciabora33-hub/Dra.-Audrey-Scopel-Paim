import React, { useState } from 'react';
import { SERVICES_LIST, CLINIC_INFO } from '../data/clinicData';
import { ServiceItem } from '../types';
import { Activity, Bandage, HeartPulse, Zap, Stethoscope, Sparkles, ShieldCheck, Flame, ChevronRight, MessageCircle, CheckCircle2, Info, X } from 'lucide-react';

interface ServicesGridProps {
  onOpenLeadModal: (serviceName?: string) => void;
}

const iconMap: Record<string, React.ReactNode> = {
  Activity: <Activity className="w-6 h-6 text-emerald-700" />,
  Bandage: <Bandage className="w-6 h-6 text-emerald-700" />,
  HeartPulse: <HeartPulse className="w-6 h-6 text-emerald-700" />,
  Zap: <Zap className="w-6 h-6 text-emerald-700" />,
  Stethoscope: <Stethoscope className="w-6 h-6 text-emerald-700" />,
  Sparkles: <Sparkles className="w-6 h-6 text-emerald-700" />,
  ShieldCheck: <ShieldCheck className="w-6 h-6 text-emerald-700" />,
  Flame: <Flame className="w-6 h-6 text-emerald-700" />,
};

export const ServicesGrid: React.FC<ServicesGridProps> = ({ onOpenLeadModal }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');
  const [activeModalService, setActiveModalService] = useState<ServiceItem | null>(null);

  const filteredServices = selectedCategory === 'todos'
    ? SERVICES_LIST
    : SERVICES_LIST.filter(s => s.category === selectedCategory);

  const getWhatsAppServiceUrl = (serviceTitle: string) => {
    const text = encodeURIComponent(`Olá Dra. Audrey! Gostaria de agendar uma consulta/avaliação para o tratamento de ${serviceTitle} em Caxias do Sul.`);
    return `${CLINIC_INFO.whatsappUrl}?text=${text}`;
  };

  return (
    <section id="servicos" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            Tratamentos Fisioterapêuticos em Caxias do Sul
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
            Serviços & Especialidades da Dra. Audrey
          </h2>
          <p className="text-slate-600 text-base">
            Procedimentos modernos com avaliação individualizada e rigor científico para dor, estética corporal, reabilitação e bem-estar.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          <button
            onClick={() => setSelectedCategory('todos')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
              selectedCategory === 'todos'
                ? 'bg-emerald-800 text-white shadow-sm'
                : 'bg-stone-100 text-slate-700 hover:bg-stone-200'
            }`}
          >
            Todos os Serviços ({SERVICES_LIST.length})
          </button>
          <button
            onClick={() => setSelectedCategory('pilates')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
              selectedCategory === 'pilates'
                ? 'bg-emerald-800 text-white shadow-sm'
                : 'bg-stone-100 text-slate-700 hover:bg-stone-200'
            }`}
          >
            Estúdio de Pilates
          </button>
          <button
            onClick={() => setSelectedCategory('fisioterapia')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
              selectedCategory === 'fisioterapia'
                ? 'bg-emerald-800 text-white shadow-sm'
                : 'bg-stone-100 text-slate-700 hover:bg-stone-200'
            }`}
          >
            Fisioterapia & Dor
          </button>
          <button
            onClick={() => setSelectedCategory('saude_mulher')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
              selectedCategory === 'saude_mulher'
                ? 'bg-emerald-800 text-white shadow-sm'
                : 'bg-stone-100 text-slate-700 hover:bg-stone-200'
            }`}
          >
            Saúde da Mulher & Hipopressivo
          </button>
          <button
            onClick={() => setSelectedCategory('reabilitacao')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
              selectedCategory === 'reabilitacao'
                ? 'bg-emerald-800 text-white shadow-sm'
                : 'bg-stone-100 text-slate-700 hover:bg-stone-200'
            }`}
          >
            Taping & Pós-Cirúrgico
          </button>
          <button
            onClick={() => setSelectedCategory('estetica')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
              selectedCategory === 'estetica'
                ? 'bg-emerald-800 text-white shadow-sm'
                : 'bg-stone-100 text-slate-700 hover:bg-stone-200'
            }`}
          >
            High Fitness® & Estética
          </button>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="bg-stone-50/60 rounded-2xl p-6 border border-stone-200 hover:border-emerald-600/60 transition-all shadow-2xs hover:shadow-md flex flex-col justify-between group"
            >
              <div className="space-y-4">
                {/* Badge & Icon */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-white border border-stone-200 flex items-center justify-center shadow-2xs group-hover:bg-emerald-50 transition-colors">
                    {iconMap[service.iconName] || <Activity className="w-6 h-6 text-emerald-700" />}
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100/80 px-2.5 py-1 rounded-md">
                    {service.badge}
                  </span>
                </div>

                {/* Service Title */}
                <h3 className="font-serif text-lg font-bold text-slate-900 group-hover:text-emerald-900 transition-colors">
                  {service.title}
                </h3>

                {/* Short Description */}
                <p className="text-xs text-slate-600 leading-relaxed">
                  {service.description}
                </p>

                {/* Top Benefits Checklist preview */}
                <ul className="space-y-1.5 pt-2 text-[11px] text-slate-700">
                  {service.benefits.slice(0, 2).map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Actions */}
              <div className="pt-6 space-y-2 border-t border-stone-200/80 mt-6">
                <button
                  onClick={() => setActiveModalService(service)}
                  className="w-full py-2 px-3 rounded-lg bg-white border border-stone-300 hover:border-emerald-700 text-slate-800 hover:text-emerald-900 font-medium text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Info className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Ver Detalhes & Indicações</span>
                </button>

                <a
                  href={getWhatsAppServiceUrl(service.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-3 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white font-medium text-xs flex items-center justify-center gap-1.5 transition-colors shadow-2xs"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Agendar no WhatsApp</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Detailed View */}
        {activeModalService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
            <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto shadow-2xl relative border border-stone-200">
              
              {/* Modal Close Button */}
              <button
                onClick={() => setActiveModalService(null)}
                className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-stone-100"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Header */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center">
                  {iconMap[activeModalService.iconName]}
                </div>
                <div>
                  <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
                    {activeModalService.badge}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-slate-900">
                    {activeModalService.title}
                  </h3>
                </div>
              </div>

              {/* Long Description */}
              <div className="space-y-3 text-slate-700 text-sm leading-relaxed">
                <h4 className="font-semibold text-slate-900">Sobre este Tratamento:</h4>
                <p>{activeModalService.longDescription}</p>
              </div>

              {/* Benefits */}
              <div className="space-y-2">
                <h4 className="font-semibold text-slate-900 text-sm">Principais Benefícios Comprovados:</h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                  {activeModalService.benefits.map((b, i) => (
                    <li key={i} className="flex items-center gap-2 bg-stone-50 p-2.5 rounded-lg border border-stone-200/60">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Indications */}
              <div className="space-y-2">
                <h4 className="font-semibold text-slate-900 text-sm">Indicado Especialmente Para:</h4>
                <div className="flex flex-wrap gap-2">
                  {activeModalService.indications.map((ind, i) => (
                    <span key={i} className="px-3 py-1 bg-emerald-50 text-emerald-900 rounded-full text-xs font-medium border border-emerald-200">
                      • {ind}
                    </span>
                  ))}
                </div>
              </div>

              {/* Local SEO note */}
              <div className="p-3 bg-amber-50/80 border border-amber-200/80 rounded-xl text-xs text-amber-900 flex items-center gap-2">
                <Info className="w-4 h-4 text-amber-700 shrink-0" />
                <span>Atendimento presencial no consultório do Bairro Exposição em Caxias do Sul - RS.</span>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={getWhatsAppServiceUrl(activeModalService.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow transition-all"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Agendar {activeModalService.title} via WhatsApp</span>
                </a>
                <button
                  onClick={() => {
                    setActiveModalService(null);
                    onOpenLeadModal(activeModalService.title);
                  }}
                  className="py-3 px-4 rounded-xl bg-stone-100 hover:bg-stone-200 text-slate-800 font-medium text-sm transition-colors"
                >
                  Enviar Mensagem no Site
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
