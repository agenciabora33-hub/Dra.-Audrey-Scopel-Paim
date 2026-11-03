import React, { useState } from 'react';
import { MapPin, Navigation, Clock, Building, Compass, ExternalLink } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

export const LocalGeoCoverage: React.FC = () => {
  const [selectedNeighborhood, setSelectedNeighborhood] = useState(CLINIC_INFO.coverageAreas[0]);

  return (
    <section id="bairros" className="py-16 bg-white border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            Região de Atendimento & GEO Local
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
            Atendimento Estratégico em Caxias do Sul - RS
          </h2>
          <p className="text-slate-600 text-base">
            Consultório estrategicamente localizado no <strong className="text-slate-900">Bairro Exposição</strong>, com fácil acesso e estacionamento para moradoras de todas as regiões centrais.
          </p>
        </div>

        {/* Interactive Neighborhood Tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Neighborhood Selector List */}
          <div className="lg:col-span-5 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Selecione seu bairro em Caxias do Sul:
            </h3>

            {CLINIC_INFO.coverageAreas.map((area) => (
              <button
                key={area.name}
                onClick={() => setSelectedNeighborhood(area)}
                className={`w-full p-4 rounded-2xl text-left border transition-all flex items-center justify-between ${
                  selectedNeighborhood.name === area.name
                    ? 'bg-emerald-900 text-white border-emerald-800 shadow-md'
                    : 'bg-stone-50 text-slate-800 border-stone-200 hover:bg-stone-100'
                }`}
              >
                <div>
                  <span className="block font-bold text-base">{area.name}</span>
                  <span className={`text-xs ${selectedNeighborhood.name === area.name ? 'text-emerald-200' : 'text-slate-500'}`}>
                    Distância do Estúdio: {area.distanceFromStudio}
                  </span>
                </div>
                <div className={`p-2 rounded-xl ${selectedNeighborhood.name === area.name ? 'bg-emerald-800 text-emerald-200' : 'bg-white text-emerald-800'}`}>
                  <Navigation className="w-4 h-4" />
                </div>
              </button>
            ))}
          </div>

          {/* Details & Location Map Card */}
          <div className="lg:col-span-7 bg-stone-50 p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-sm space-y-6">
            
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-4">
              <div>
                <span className="text-xs text-emerald-800 font-bold uppercase tracking-wide">
                  Atendimento Regional GEO
                </span>
                <h3 className="font-serif text-2xl font-bold text-slate-900">
                  Bairro {selectedNeighborhood.name}
                </h3>
              </div>
              <span className="px-3 py-1 bg-white border border-stone-300 rounded-full text-xs font-semibold text-slate-700">
                CEP {selectedNeighborhood.zipCode}
              </span>
            </div>

            {/* Travel Time & Distance Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-white rounded-xl border border-stone-200 flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-800">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[11px] text-slate-500">Distância do Consultório:</span>
                  <span className="font-bold text-sm text-slate-900">{selectedNeighborhood.distanceFromStudio}</span>
                </div>
              </div>

              <div className="p-4 bg-white rounded-xl border border-stone-200 flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-800">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[11px] text-slate-500">Tempo de Percurso:</span>
                  <span className="font-bold text-sm text-slate-900">{selectedNeighborhood.walkingTime}</span>
                </div>
              </div>
            </div>

            {/* Neighborhood Highlights */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase text-slate-700">Conveniência para moradoras do bairro {selectedNeighborhood.name}:</h4>
              <ul className="space-y-2 text-xs text-slate-700">
                {selectedNeighborhood.highlights.map((h, i) => (
                  <li key={i} className="flex items-center gap-2 bg-white p-2.5 rounded-lg border border-stone-200">
                    <MapPin className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Address Banner */}
            <div className="p-4 bg-emerald-900 text-white rounded-2xl space-y-3">
              <div className="flex items-start gap-2">
                <Building className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-sm font-bold text-white">Endereço do Consultório:</strong>
                  <p className="text-xs text-emerald-100">{CLINIC_INFO.address.formatted}</p>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-2 border-t border-emerald-800">
                <a
                  href={CLINIC_INFO.address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 px-3 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-white font-medium text-xs text-center flex items-center justify-center gap-1.5 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Abrir no Google Maps</span>
                </a>
                <a
                  href={CLINIC_INFO.address.wazeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 px-3 rounded-lg bg-white/10 hover:bg-white/20 text-emerald-100 font-medium text-xs text-center flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Navegar via Waze</span>
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
