import React, { useEffect } from 'react';
import { ArrowRight, Play, RotateCcw } from 'lucide-react';

interface TitleScreenProps {
  hasSavedGame: boolean;
  savedCash?: number;
  savedLevel?: number;
  onStartNew: () => void;
  onContinue: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  hasSavedGame,
  savedCash = 0,
  savedLevel = 1,
  onStartNew,
  onContinue,
}) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (hasSavedGame) {
          onContinue();
        } else {
          onStartNew();
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [hasSavedGame, onContinue, onStartNew]);

  return (
    <div className="fixed inset-0 z-20 pointer-events-none flex flex-col justify-between p-6 md:p-10">
      {/* Left Hero Lockup over calm negative space */}
      <div className="max-w-md mt-4 md:mt-8 pointer-events-auto bg-white/95 border border-[#DCE3EC] rounded-3xl p-7 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
        {/* Bespoke inline SVG brand lockup */}
        <div className="flex items-center gap-3.5 mb-5">
          <svg
            width="46"
            height="46"
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect width="48" height="48" rx="14" fill="#111827" />
            <path
              d="M24 9L37 16.5V31.5L24 39L11 31.5V16.5L24 9Z"
              fill="#1E293B"
              stroke="#8FE32E"
              strokeWidth="2.2"
            />
            <path d="M24 9V24M24 24L37 16.5M24 24L11 16.5" stroke="#8FE32E" strokeWidth="2" />
            <circle cx="24" cy="24" r="3.5" fill="#8FE32E" />
          </svg>
          <div>
            <span className="inline-block text-[11px] font-bold tracking-[0.18em] uppercase text-[#64748B]">
              Simulador B2B 3D
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#111827] leading-none mt-0.5">
              NEXUS TI
            </h1>
          </div>
        </div>

        <p className="text-sm text-[#475569] leading-relaxed mb-6">
          Construa sua empresa de tecnologia do zero: feche contratos, contrate desenvolvedores,
          atualize computadores, ative assistentes de IA e domine o mercado corporativo.
        </p>

        <div className="flex flex-col gap-2.5">
          {hasSavedGame ? (
            <>
              <button
                onClick={onContinue}
                className="w-full flex items-center justify-between px-5 py-3.5 rounded-2xl bg-[#111827] hover:bg-[#1E293B] text-white font-semibold text-sm transition-colors cursor-pointer shadow-sm"
              >
                <span className="flex items-center gap-2.5">
                  <Play className="w-4 h-4 text-[#8FE32E] fill-[#8FE32E]" />
                  Continuar Empresa
                </span>
                <span className="text-xs font-mono-num text-[#94A3B8]">
                  Nv.{savedLevel} · ${savedCash.toLocaleString('pt-BR')}
                </span>
              </button>
              <button
                onClick={onStartNew}
                className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#334155] font-semibold text-sm transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Novo Escritório
              </button>
            </>
          ) : (
            <button
              onClick={onStartNew}
              className="w-full flex items-center justify-between px-5 py-3.5 rounded-2xl bg-[#111827] hover:bg-[#1E293B] text-white font-semibold text-sm transition-colors cursor-pointer shadow-sm"
            >
              <span>Iniciar Empresa</span>
              <ArrowRight className="w-4 h-4 text-[#8FE32E]" />
            </button>
          )}
        </div>
      </div>

      {/* Single flat control-hint line */}
      <div className="self-center pointer-events-auto bg-white/95 border border-[#DCE3EC] rounded-full px-5 py-2 shadow-sm text-xs font-medium text-[#475569]">
        Clique nos postos 3D · Arraste para girar · Scroll para zoom · Enter para iniciar
      </div>
    </div>
  );
};
