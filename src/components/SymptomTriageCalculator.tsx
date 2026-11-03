import React, { useState } from 'react';
import { Activity, CheckCircle, ArrowRight, MessageCircle, RefreshCw, Sparkles, MapPin } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

export const SymptomTriageCalculator: React.FC = () => {
  const [goal, setGoal] = useState<string>('dor_coluna');
  const [neighborhood, setNeighborhood] = useState<string>('Exposição');
  const [preferredTime, setPreferredTime] = useState<string>('Manhã (08h às 12h)');
  const [isCalculated, setIsCalculated] = useState<boolean>(false);

  const goalOptions = [
    { id: 'dor_coluna', label: 'Alívio de Dores (Coluna / Lombar / Pescoço)', rec: 'Fisioterapia & Pilates Clássico com Liberação Miofascial' },
    { id: 'pos_cirurgia', label: 'Pós-Cirurgia Plástica / Lipo / Mamoplastia', rec: 'Taping Pré, Intra e Pós-Cirúrgico em Cirurgia Plástica' },
    { id: 'diastase', label: 'Recuperar Barriga Pós-Parto / Diástase', rec: 'Método Abdominal Hipopressivo (Vácuo Abdominal) & Saúde da Mulher' },
    { id: 'emagrecimento', label: 'Emagrecimento Saudável e Definido', rec: 'Método Exclusivo High Fitness® com Estímulo Fisioterapêutico' },
    { id: 'postura', label: 'Alinhamento Postural & Condicionamento', rec: 'Estúdio de Pilates Clássico e Contemporâneo' },
    { id: 'depilacao', label: 'Depilação Definitiva sem Dor', rec: 'Depilação a Laser Moderna Dermato-Funcional' },
  ];

  const currentRec = goalOptions.find(g => g.id === goal)?.rec || 'Pilates & Fisioterapia Integral';

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCalculated(true);
  };

  const getWhatsAppTriageUrl = () => {
    const selectedGoalText = goalOptions.find(g => g.id === goal)?.label || goal;
    const text = encodeURIComponent(
      `Olá Dra. Audrey! Fiz a triagem online no site.\n\n` +
      `• *Objetivo Principal:* ${selectedGoalText}\n` +
      `• *Bairro em Caxias do Sul:* ${neighborhood}\n` +
      `• *Turno de Preferência:* ${preferredTime}\n` +
      `• *Tratamento Sugerido:* ${currentRec}\n\n` +
      `Gostaria de verificar os horários disponíveis no consultório do Bairro Exposição.`
    );
    return `${CLINIC_INFO.whatsappUrl}?text=${text}`;
  };

  return (
    <section id="triagem" className="py-16 bg-gradient-to-b from-stone-50 via-emerald-50/40 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Card Container */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-xl space-y-8 relative overflow-hidden">
          
          <div className="text-center space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold uppercase tracking-wider">
              <Activity className="w-4 h-4 text-emerald-700" />
              <span>Ferramenta de Triagem Virtual Instantânea</span>
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">
              Descubra o Tratamento Ideal para o Seu Caso
            </h2>
            <p className="text-slate-600 text-sm max-w-xl mx-auto">
              Responda a 3 perguntas rápidas e receba a recomendação terapêutica personalizada diretamente com a Dra. Audrey Scopel Paim em Caxias do Sul.
            </p>
          </div>

          <form onSubmit={handleCalculate} className="space-y-6">
            
            {/* Question 1: Goal */}
            <div className="space-y-3">
              <label className="block text-sm font-bold text-slate-900">
                1. Qual é o seu objetivo principal de saúde ou estática?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {goalOptions.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setGoal(item.id);
                      setIsCalculated(false);
                    }}
                    className={`p-3.5 rounded-xl text-left text-xs font-medium border transition-all flex items-center justify-between ${
                      goal === item.id
                        ? 'bg-emerald-800 text-white border-emerald-900 shadow-xs'
                        : 'bg-stone-50 text-slate-700 border-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    <span>{item.label}</span>
                    {goal === item.id && <CheckCircle className="w-4 h-4 text-emerald-300 shrink-0" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Question 2: Neighborhood */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-bold text-slate-900 flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-emerald-700" />
                  <span>2. Seu bairro ou localização em Caxias do Sul:</span>
                </label>
                <select
                  value={neighborhood}
                  onChange={(e) => {
                    setNeighborhood(e.target.value);
                    setIsCalculated(false);
                  }}
                  className="w-full p-3 rounded-xl border border-stone-300 bg-stone-50 text-xs text-slate-800 font-medium focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                >
                  <option value="Exposição">Bairro Exposição (Próximo ao estúdio)</option>
                  <option value="Centro">Centro de Caxias do Sul</option>
                  <option value="Panazzolo">Bairro Panazzolo</option>
                  <option value="Nossa Sra. de Lourdes">Nossa Senhora de Lourdes</option>
                  <option value="Cristo Redentor">Cristo Redentor</option>
                  <option value="Outro Bairro em Caxias do Sul">Outro Bairro de Caxias do Sul</option>
                </select>
              </div>

              {/* Question 3: Time */}
              <div className="space-y-2">
                <label className="block text-sm font-bold text-slate-900">
                  3. Melhor turno para atendimento:
                </label>
                <select
                  value={preferredTime}
                  onChange={(e) => {
                    setPreferredTime(e.target.value);
                    setIsCalculated(false);
                  }}
                  className="w-full p-3 rounded-xl border border-stone-300 bg-stone-50 text-xs text-slate-800 font-medium focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                >
                  <option value="Manhã (08h às 12h)">Manhã (08h às 12h)</option>
                  <option value="Tarde (13h às 17h)">Tarde (13h às 17h)</option>
                  <option value="Noite (17h às 20h)">Noite (17h às 20h)</option>
                </select>
              </div>
            </div>

            {!isCalculated && (
              <button
                type="submit"
                className="w-full py-3.5 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-5 h-5 text-emerald-300" />
                <span>Gerar Diagnóstico Terapêutico Sugerido</span>
              </button>
            )}
          </form>

          {/* Result Box */}
          {isCalculated && (
            <div className="p-6 rounded-2xl bg-emerald-900 text-white space-y-4 animate-in fade-in duration-300 border border-emerald-700">
              <div className="flex items-center justify-between border-b border-emerald-800 pb-3">
                <span className="text-xs uppercase tracking-widest text-emerald-300 font-bold">
                  Resultado da Sua Triagem Online
                </span>
                <button
                  onClick={() => setIsCalculated(false)}
                  className="text-xs text-emerald-300 hover:text-white flex items-center gap-1"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Refazer</span>
                </button>
              </div>

              <div className="space-y-2">
                <p className="text-xs text-emerald-200">Tratamento Fisioterapêutico Recomendado:</p>
                <p className="font-serif text-xl font-bold text-white leading-snug">
                  {currentRec}
                </p>
                <p className="text-xs text-emerald-100">
                  <strong>Local de Atendimento:</strong> Rua Santos Dumont, 1264, Sala 502 - Bairro Exposição, Caxias do Sul.
                </p>
              </div>

              <div className="pt-2">
                <a
                  href={getWhatsAppTriageUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg transition-all"
                >
                  <MessageCircle className="w-5 h-5 text-slate-950" />
                  <span>Enviar Triagem para o WhatsApp da Dra. Audrey</span>
                  <ArrowRight className="w-4 h-4 text-slate-950" />
                </a>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
