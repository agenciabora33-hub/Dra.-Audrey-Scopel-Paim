import React, { useState } from 'react';
import { generateStructuredDataSchema, CLINIC_INFO } from '../data/clinicData';
import { X, Code2, Copy, Check, ShieldCheck, Search, Globe, CheckCircle2 } from 'lucide-react';

interface GeoSchemaViewerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GeoSchemaViewer: React.FC<GeoSchemaViewerProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const schemaObj = generateStructuredDataSchema();
  const schemaJsonString = JSON.stringify(schemaObj, null, 2);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(schemaJsonString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs">
      <div className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto shadow-2xl relative border border-stone-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-stone-100"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Title */}
        <div className="flex items-center gap-3 border-b border-stone-200 pb-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-800 text-white flex items-center justify-center font-mono">
            <Code2 className="w-5 h-5 text-emerald-300" />
          </div>
          <div>
            <h3 className="font-serif text-xl font-bold text-slate-900">
              Painel Técnico GEO & SEO (Schema JSON-LD)
            </h3>
            <p className="text-xs text-slate-500">
              Inspecione os metadados de marcação estruturada gerados para impulsionar a autoridade no Google Meu Negócio e buscas de IA.
            </p>
          </div>
        </div>

        {/* Local SEO Signal Status Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-950 space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-emerald-900">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              <span>NAP 100% Consistente</span>
            </div>
            <p className="text-[11px] text-emerald-800">
              Nome, Endereço e Telefone idênticos ao perfil oficial do Google Business.
            </p>
          </div>

          <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-950 space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-emerald-900">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <span>Entidade Médica EEAT</span>
            </div>
            <p className="text-[11px] text-emerald-800">
              Marcação de Pós-graduação, CREFITO e autoria da Dra. Audrey Scopel Paim.
            </p>
          </div>

          <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-950 space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-emerald-900">
              <Search className="w-4 h-4 text-emerald-700" />
              <span>GEO & AI Overviews</span>
            </div>
            <p className="text-[11px] text-emerald-800">
              Formatado em Schema @graph com LocalBusiness, Physiotherapy e MedicalBusiness.
            </p>
          </div>
        </div>

        {/* JSON Code Box */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-700">
              Schema.org JSON-LD (Injetado dinamicamente no &lt;head&gt;):
            </span>
            <button
              onClick={handleCopy}
              className="px-3 py-1 bg-stone-100 hover:bg-stone-200 text-slate-800 font-mono text-xs rounded-lg flex items-center gap-1.5 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5 text-slate-600" />}
              <span>{copied ? 'Copiado!' : 'Copiar Código'}</span>
            </button>
          </div>

          <pre className="bg-slate-950 text-emerald-300 p-4 rounded-2xl font-mono text-xs overflow-x-auto max-h-64 border border-slate-800 leading-relaxed">
            {schemaJsonString}
          </pre>
        </div>

        {/* Verification Footer */}
        <div className="pt-2 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
          <span>
            <strong>Localidade:</strong> Caxias do Sul - RS (Bairro Exposição)
          </span>
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2 bg-slate-900 text-white rounded-xl font-medium text-xs hover:bg-slate-800 transition-colors"
          >
            Fechar Painel
          </button>
        </div>

      </div>
    </div>
  );
};
