import React from 'react';
import { Zap, Flame, Shield, TrendingUp, CheckCircle, MessageCircle, ArrowRight } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

export const HighFitnessHighlight: React.FC = () => {
  const whatsappHighFitnessUrl = `${CLINIC_INFO.whatsappUrl}?text=${encodeURIComponent('Olá Dra. Audrey! Gostaria de saber mais sobre como funciona o exclusivo Método High Fitness® para emagrecimento saudável em Caxias do Sul.')}`;

  return (
    <section id="high-fitness" className="py-16 bg-gradient-to-br from-emerald-950 via-slate-900 to-emerald-900 text-white relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Content Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold tracking-wider uppercase">
              <Zap className="w-4 h-4 text-emerald-400" />
              <span>Diferencial Exclusivo Dra. Audrey</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Método <span className="text-emerald-400">High Fitness®</span>
            </h2>

            <p className="text-emerald-100/90 text-base sm:text-lg leading-relaxed">
              O revolucionário método autoral de emagrecimento saudável e duradouro que une <strong className="text-white">ciência fisioterapêutica</strong>, <strong className="text-white">estímulo metabólico</strong> e <strong className="text-white">movimento sem impacto articular danoso</strong>.
            </p>

            {/* 3 Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xs space-y-1">
                <Flame className="w-6 h-6 text-emerald-400 mb-1" />
                <h3 className="font-bold text-sm text-white">Queima Metabólica</h3>
                <p className="text-xs text-emerald-200/80">Estímulo direcionado para gordura localizada e metabolismo ativo.</p>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xs space-y-1">
                <Shield className="w-6 h-6 text-emerald-400 mb-1" />
                <h3 className="font-bold text-sm text-white">Zero Lesão Articular</h3>
                <p className="text-xs text-emerald-200/80">Proteção para joelhos, quadril e coluna com protocolo fisioterapêutico.</p>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xs space-y-1">
                <TrendingUp className="w-6 h-6 text-emerald-400 mb-1" />
                <h3 className="font-bold text-sm text-white">Resultado Duradouro</h3>
                <p className="text-xs text-emerald-200/80">Reeducação do movimento sem efeito sanfona.</p>
              </div>
            </div>

            {/* Checklist */}
            <ul className="space-y-2 text-xs sm:text-sm text-emerald-100/90 pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Avaliação corporal completa com a Dra. Audrey antes de iniciar</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Indicado tanto para iniciantes quanto praticantes avançados</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Protocolo exclusivo disponível apenas no consultório do Bairro Exposição</span>
              </li>
            </ul>

            {/* Call to Action */}
            <div className="pt-4">
              <a
                href={whatsappHighFitnessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-lg hover:shadow-xl transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Quero Conhecer o Método High Fitness®</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

          </div>

          {/* Right Card / Visual */}
          <div className="lg:col-span-5">
            <div className="bg-white/10 border border-white/15 backdrop-blur-md rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="text-center space-y-2 border-b border-white/10 pb-4">
                <span className="text-xs uppercase tracking-widest text-emerald-300 font-bold">Ciência + Movimento</span>
                <h3 className="font-serif text-2xl font-bold text-white">Por que o High Fitness Funciona?</h3>
              </div>

              <div className="space-y-4 text-xs text-emerald-100/90">
                <p className="leading-relaxed">
                  Diferente de academias convencionais que repetem rotinas genéricas, o <strong className="text-white">High Fitness®</strong> é desenhado por uma fisioterapeuta pós-graduada. Cada movimento respeita a sua biomecânica e acelera o gasto calórico de forma segura.
                </p>

                <div className="p-4 bg-emerald-950/80 rounded-xl border border-emerald-800 space-y-2">
                  <span className="font-bold text-emerald-300 block text-xs">Acompanhamento Exclusivo em Caxias do Sul:</span>
                  <p className="text-[11px] text-emerald-200">
                    Sessões supervisionadas diretamente no consultório na Rua Santos Dumont, 1264, Sala 502.
                  </p>
                </div>
              </div>

              <div className="pt-2 text-center">
                <span className="text-[11px] text-emerald-300/80 italic">
                  "Unindo ciência, movimento e resultados comprovados desde 2020."
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
