import React from 'react';
import { CLINIC_INFO } from '../data/clinicData';
import { MapPin, Phone, Clock, Instagram, Facebook, Globe, ShieldCheck, Code2 } from 'lucide-react';

interface FooterProps {
  onOpenSchemaModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenSchemaModal }) => {
  return (
    <footer 
      className="bg-slate-950 text-slate-300 pt-16 pb-24 sm:pb-12 border-t border-slate-800 text-xs"
      itemScope 
      itemType="http://schema.org/MedicalBusiness"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Column 1: Brand & EEAT */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-800 text-white flex items-center justify-center font-serif text-xl font-bold">
                A
              </div>
              <div>
                <span className="block font-serif text-base font-bold text-white" itemProp="name">
                  {CLINIC_INFO.name}
                </span>
                <span className="block text-[11px] text-emerald-400 font-medium">
                  {CLINIC_INFO.crefito}
                </span>
              </div>
            </div>

            <p className="text-slate-400 leading-relaxed" itemProp="description">
              Atendimento fisioterapêutico de excelência em Caxias do Sul. Especializada em Pilates, Taping pré e pós-cirúrgico, Método Hipopressivo, Saúde da Mulher e o exclusivo Método High Fitness®.
            </p>

            <div className="pt-1 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span className="text-[11px] text-slate-300 font-semibold">Atendimento Local Desde 2020</span>
            </div>
          </div>

          {/* Column 2: NAP Address & Local SEO */}
          <div className="space-y-3">
            <h3 className="font-serif text-sm font-bold text-white uppercase tracking-wider text-emerald-400">
              Endereço e Contato (NAP)
            </h3>

            <div className="space-y-2 text-slate-300" itemProp="address" itemScope itemType="http://schema.org/PostalAddress">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span itemProp="streetAddress">{CLINIC_INFO.address.street}, {CLINIC_INFO.address.number}, {CLINIC_INFO.address.room}</span><br />
                  <span>Bairro <strong itemProp="addressLocality">{CLINIC_INFO.address.neighborhood}</strong></span><br />
                  <span>{CLINIC_INFO.address.city} - <span itemProp="addressRegion">{CLINIC_INFO.address.state}</span>, CEP <span itemProp="postalCode">{CLINIC_INFO.address.zipCode}</span></span>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={CLINIC_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-300 font-semibold text-white" itemProp="telephone">
                  {CLINIC_INFO.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Column 3: Working Hours */}
          <div className="space-y-3">
            <h3 className="font-serif text-sm font-bold text-white uppercase tracking-wider text-emerald-400">
              Horário de Funcionamento
            </h3>

            <div className="space-y-2 text-slate-300">
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p><strong>Segunda a Quinta:</strong><br />08:00 às 20:00</p>
                  <p><strong>Sexta-feira:</strong><br />08:00 às 19:00</p>
                  <p className="text-slate-500"><strong>Sábado e Domingo:</strong> Fechado</p>
                </div>
              </div>
            </div>
          </div>

          {/* Column 4: Redes Sociais & Links Oficiais */}
          <div className="space-y-3">
            <h3 className="font-serif text-sm font-bold text-white uppercase tracking-wider text-emerald-400">
              Canais Oficiais
            </h3>

            <div className="space-y-2">
              <a
                href={CLINIC_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 transition-colors"
              >
                <Instagram className="w-4 h-4 text-emerald-400" />
                <span>Instagram Oficial (@dra.audrey.fisio)</span>
              </a>

              <a
                href={CLINIC_INFO.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 transition-colors"
              >
                <Facebook className="w-4 h-4 text-emerald-400" />
                <span>Página no Facebook</span>
              </a>

              <a
                href={CLINIC_INFO.socials.googleSite}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 transition-colors"
              >
                <Globe className="w-4 h-4 text-emerald-400" />
                <span>Perfil no Google Meu Negócio</span>
              </a>
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenSchemaModal}
                className="w-full py-2 px-3 rounded-lg bg-emerald-950 border border-emerald-800 text-emerald-300 font-mono text-[11px] flex items-center justify-center gap-1.5 hover:bg-emerald-900 transition-colors"
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>Ver Schema JSON-LD Completo</span>
              </button>
            </div>
          </div>

        </div>

        {/* Local Neighborhoods SEO Footprint */}
        <div className="pt-8 border-t border-slate-900 space-y-2 text-[11px] text-slate-400">
          <p className="font-bold text-slate-300">
            Regiões Atendidas em Caxias do Sul - RS:
          </p>
          <div className="flex flex-wrap gap-2 text-slate-400">
            <span>• Fisioterapia e Pilates no Bairro Exposição</span>
            <span>• Atendimento no Centro de Caxias do Sul</span>
            <span>• Fisioterapia no Bairro Panazzolo</span>
            <span>• Taping e Reabilitação em Nossa Senhora de Lourdes</span>
            <span>• Atendimento no Bairro Cristo Redentor</span>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© {new Date().getFullYear()} Dra. Audrey Scopel Paim. Todos os direitos reservados.</p>
          <p className="text-emerald-400 font-medium">
            Site Otimizado para SEO Local, GEO (Generative Engine Optimization) e Padrão EEAT
          </p>
        </div>

      </div>
    </footer>
  );
};
