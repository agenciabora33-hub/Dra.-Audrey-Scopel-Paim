import React, { useState } from 'react';
import { Phone, MapPin, Clock, MessageCircle, Menu, X, ShieldCheck, Code2 } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface HeaderProps {
  onOpenLeadModal: (serviceName?: string) => void;
  onOpenSchemaModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenLeadModal, onOpenSchemaModal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-emerald-950/10 shadow-xs transition-all">
      {/* Top NAP Bar (Name, Address, Phone) for Local SEO & Instant Contact */}
      <div className="hidden bg-emerald-900 text-emerald-50 py-2 px-4 text-xs">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex flex-wrap items-center gap-4 text-emerald-100">
            <span className="flex items-center gap-1.5 font-medium">
              <MapPin className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
              <span>{CLINIC_INFO.address.street}, {CLINIC_INFO.address.number}, {CLINIC_INFO.address.room} – Bairro {CLINIC_INFO.address.neighborhood}, Caxias do Sul - RS</span>
            </span>
            <span className="hidden md:flex items-center gap-1.5 border-l border-emerald-800 pl-4 text-emerald-200">
              <Clock className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
              <span>Seg–Qui 08h–20h | Sex 08h–19h</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenSchemaModal}
              className="flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-800/80 hover:bg-emerald-700 text-emerald-100 text-[11px] font-mono transition-colors"
              title="Inspecionar dados de SEO, GEO e Schema.org em tempo real"
            >
              <Code2 className="w-3 h-3 text-emerald-300" />
              <span>GEO & Schema JSON-LD</span>
            </button>
            <a
              href={CLINIC_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 font-semibold text-emerald-200 hover:text-white transition-colors"
            >
              <Phone className="w-3 h-3 text-emerald-300" />
              <span>{CLINIC_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        {/* Logo & Branding */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-emerald-800 text-emerald-50 flex items-center justify-center font-serif text-xl font-bold shadow-xs">
            A
          </div>
          <div>
            <span className="block font-serif text-lg font-bold text-slate-900 leading-tight">
              Dra. Audrey Scopel Paim
            </span>
            <span className="block text-xs font-sans text-emerald-800 font-medium tracking-wide">
              Fisioterapia • Pilates • Taping • Caxias do Sul
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-700">
          <button onClick={() => scrollToSection('servicos')} className="hover:text-emerald-800 transition-colors">
            Serviços
          </button>
          <button onClick={() => scrollToSection('eeat-sobre')} className="hover:text-emerald-800 transition-colors flex items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-emerald-700" />
            <span>Sobre & Autoridade</span>
          </button>
          <button onClick={() => scrollToSection('high-fitness')} className="hover:text-emerald-800 transition-colors font-semibold text-emerald-900">
            Método High Fitness
          </button>
          <button onClick={() => scrollToSection('triagem')} className="hover:text-emerald-800 transition-colors">
            Triagem Online
          </button>
          <button onClick={() => scrollToSection('bairros')} className="hover:text-emerald-800 transition-colors">
            Atendimento em Caxias
          </button>
          <button onClick={() => scrollToSection('avaliacoes')} className="hover:text-emerald-800 transition-colors">
            Avaliações
          </button>
          <button onClick={() => scrollToSection('faq-geo')} className="hover:text-emerald-800 transition-colors">
            Dúvidas (FAQ)
          </button>
        </nav>

        {/* CTA Button */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={() => onOpenLeadModal()}
            className="px-4 py-2.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white font-medium text-sm shadow-sm hover:shadow transition-all flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Agendar Consulta</span>
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-slate-700 hover:text-emerald-800 rounded-lg hover:bg-slate-100"
          aria-label="Abrir Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-100 bg-white px-4 pt-3 pb-6 space-y-3">
          <button
            onClick={() => scrollToSection('servicos')}
            className="block w-full text-left py-2 px-3 text-slate-800 font-medium hover:bg-emerald-50 rounded-md"
          >
            Tratamentos e Serviços
          </button>
          <button
            onClick={() => scrollToSection('eeat-sobre')}
            className="block w-full text-left py-2 px-3 text-slate-800 font-medium hover:bg-emerald-50 rounded-md"
          >
            Sobre a Dra. Audrey & Qualificações
          </button>
          <button
            onClick={() => scrollToSection('high-fitness')}
            className="block w-full text-left py-2 px-3 text-emerald-900 font-semibold hover:bg-emerald-50 rounded-md"
          >
            Método High Fitness (Emagrecimento)
          </button>
          <button
            onClick={() => scrollToSection('triagem')}
            className="block w-full text-left py-2 px-3 text-slate-800 font-medium hover:bg-emerald-50 rounded-md"
          >
            Triagem Virtual de Sintomas
          </button>
          <button
            onClick={() => scrollToSection('bairros')}
            className="block w-full text-left py-2 px-3 text-slate-800 font-medium hover:bg-emerald-50 rounded-md"
          >
            Bairros Atendidos em Caxias do Sul
          </button>
          <button
            onClick={() => scrollToSection('avaliacoes')}
            className="block w-full text-left py-2 px-3 text-slate-800 font-medium hover:bg-emerald-50 rounded-md"
          >
            Avaliações do Google (5.0★)
          </button>
          <button
            onClick={() => scrollToSection('faq-geo')}
            className="block w-full text-left py-2 px-3 text-slate-800 font-medium hover:bg-emerald-50 rounded-md"
          >
            Perguntas Frequentes & SEO
          </button>

          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenLeadModal();
              }}
              className="w-full py-3 bg-emerald-800 text-white font-medium rounded-lg text-center shadow flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Agendar via WhatsApp</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSchemaModal();
              }}
              className="w-full py-2 bg-slate-100 text-slate-700 font-mono text-xs rounded-lg text-center flex items-center justify-center gap-1.5"
            >
              <Code2 className="w-4 h-4 text-emerald-700" />
              <span>Painel de Inspecão SEO / Schema</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
