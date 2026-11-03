import React, { useState } from 'react';
import { X, MessageCircle, CheckCircle2, Calendar, Phone, User, MapPin } from 'lucide-react';
import { SERVICES_LIST, CLINIC_INFO } from '../data/clinicData';
import { LeadFormData } from '../types';

interface LeadCaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
}

export const LeadCaptureModal: React.FC<LeadCaptureModalProps> = ({
  isOpen,
  onClose,
  preselectedService
}) => {
  const [formData, setFormData] = useState<LeadFormData>({
    name: '',
    phone: '',
    service: preselectedService || 'Pilates Clássico & Contemporâneo',
    neighborhood: 'Exposição',
    preferredTime: 'Manhã (08h às 12h)',
    notes: ''
  });

  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct pre-filled WhatsApp message
    const message = encodeURIComponent(
      `Olá Dra. Audrey! Gostaria de agendar uma consulta via site:\n\n` +
      `• *Nome:* ${formData.name}\n` +
      `• *WhatsApp:* ${formData.phone}\n` +
      `• *Serviço de Interesse:* ${formData.service}\n` +
      `• *Bairro:* ${formData.neighborhood}\n` +
      `• *Turno Preferencial:* ${formData.preferredTime}\n` +
      (formData.notes ? `• *Observação:* ${formData.notes}\n` : '') +
      `\nAguardo confirmação dos horários disponíveis no Bairro Exposição.`
    );

    window.open(`${CLINIC_INFO.whatsappUrl}?text=${message}`, '_blank');
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto shadow-2xl relative border border-stone-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-stone-100"
        >
          <X className="w-6 h-6" />
        </button>

        {!submitted ? (
          <>
            <div className="space-y-2 border-b border-stone-100 pb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md">
                Agendamento Rápido de Consulta
              </span>
              <h3 className="font-serif text-2xl font-bold text-slate-900">
                Fale com a Dra. Audrey
              </h3>
              <p className="text-xs text-slate-600">
                Preencha os dados abaixo para direcionar seu atendimento personalizado no Bairro Exposição em Caxias do Sul.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Name */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-800 flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Seu Nome Completo:</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Maria Rossi"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full p-3 rounded-xl border border-stone-300 text-xs text-slate-800 font-medium focus:ring-2 focus:ring-emerald-600 focus:outline-none bg-stone-50"
                />
              </div>

              {/* Phone */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-800 flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-emerald-700" />
                  <span>WhatsApp com DDD:</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder="(54) 99999-9999"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full p-3 rounded-xl border border-stone-300 text-xs text-slate-800 font-medium focus:ring-2 focus:ring-emerald-600 focus:outline-none bg-stone-50"
                />
              </div>

              {/* Service Select */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-800">
                  Serviço de Interesse:
                </label>
                <select
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full p-3 rounded-xl border border-stone-300 text-xs text-slate-800 font-medium focus:ring-2 focus:ring-emerald-600 focus:outline-none bg-stone-50"
                >
                  {SERVICES_LIST.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="Método High Fitness® (Emagrecimento)">Método High Fitness® (Emagrecimento)</option>
                  <option value="Outro Tratamento Fisioterapêutico">Outro Tratamento / Dúvida Geral</option>
                </select>
              </div>

              {/* Neighborhood & Preferred Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-800 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Seu Bairro em Caxias:</span>
                  </label>
                  <select
                    value={formData.neighborhood}
                    onChange={(e) => setFormData({ ...formData, neighborhood: e.target.value })}
                    className="w-full p-3 rounded-xl border border-stone-300 text-xs text-slate-800 font-medium focus:ring-2 focus:ring-emerald-600 focus:outline-none bg-stone-50"
                  >
                    <option value="Exposição">Exposição</option>
                    <option value="Centro">Centro</option>
                    <option value="Panazzolo">Panazzolo</option>
                    <option value="Nossa Sra. de Lourdes">Nossa Sra. de Lourdes</option>
                    <option value="Cristo Redentor">Cristo Redentor</option>
                    <option value="Outro Bairro em Caxias">Outro Bairro</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-800 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Turno Preferencial:</span>
                  </label>
                  <select
                    value={formData.preferredTime}
                    onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                    className="w-full p-3 rounded-xl border border-stone-300 text-xs text-slate-800 font-medium focus:ring-2 focus:ring-emerald-600 focus:outline-none bg-stone-50"
                  >
                    <option value="Manhã (08h às 12h)">Manhã (08h às 12h)</option>
                    <option value="Tarde (13h às 17h)">Tarde (13h às 17h)</option>
                    <option value="Noite (17h às 20h)">Noite (17h às 20h)</option>
                  </select>
                </div>
              </div>

              {/* Notes */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-800">
                  Descreva brevemente suas dores ou necessidade (Opcional):
                </label>
                <textarea
                  rows={2}
                  placeholder="Ex: Sinto dor lombar ao sentar, ou quero iniciar pós-operatório..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full p-3 rounded-xl border border-stone-300 text-xs text-slate-800 font-medium focus:ring-2 focus:ring-emerald-600 focus:outline-none bg-stone-50"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full py-3.5 px-4 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5 text-emerald-300" />
                <span>Enviar e Abrir no WhatsApp Oficial</span>
              </button>

            </form>
          </>
        ) : (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10 text-emerald-700" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-slate-900">
              Solicitação Enviada com Sucesso!
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed max-w-sm mx-auto">
              O WhatsApp oficial da Dra. Audrey Scopel Paim foi aberto com as suas informações. Caso não tenha aberto automaticamente, clique no botão abaixo.
            </p>

            <a
              href={CLINIC_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 py-3 px-6 bg-emerald-800 text-white font-bold text-xs rounded-xl shadow"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Reabrir WhatsApp ({CLINIC_INFO.phone})</span>
            </a>

            <div className="pt-4">
              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="text-xs text-slate-500 hover:text-slate-800 underline"
              >
                Fechar esta Janela
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
