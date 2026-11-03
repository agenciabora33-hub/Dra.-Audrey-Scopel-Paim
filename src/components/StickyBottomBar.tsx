import React from 'react';
import { Phone, MessageCircle, Calendar } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface StickyBottomBarProps {
  onOpenLeadModal: () => void;
}

export const StickyBottomBar: React.FC<StickyBottomBarProps> = ({ onOpenLeadModal }) => {
  return (
    <div className="fixed bottom-0 inset-x-0 z-40 sm:hidden bg-white/95 backdrop-blur-md border-t border-stone-200 p-2.5 shadow-2xl">
      <div className="grid grid-cols-2 gap-2">
        
        <a
          href={CLINIC_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="py-2.5 px-3 rounded-xl bg-emerald-800 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm active:scale-95 transition-all"
        >
          <MessageCircle className="w-4 h-4 text-emerald-300 shrink-0" />
          <span>WhatsApp Direct</span>
        </a>

        <button
          onClick={onOpenLeadModal}
          className="py-2.5 px-3 rounded-xl bg-slate-900 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm active:scale-95 transition-all"
        >
          <Calendar className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Agendar Consulta</span>
        </button>

      </div>
    </div>
  );
};
