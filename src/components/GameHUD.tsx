import React from 'react';
import {
  AlertTriangle,
  Bot,
  Briefcase,
  Bug,
  Camera,
  ChevronDown,
  ChevronUp,
  Cpu,
  Download,
  Eye,
  EyeOff,
  FastForward,
  Landmark,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Scale,
  Sparkles,
  Sun,
  Trophy,
  User,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { OFFICE_TIERS, OWN_PRODUCTS_CATALOG } from '../data/gameCatalog';
import {
  computeMonthlySaasRevenue,
  computeMonthlySustentationRevenue,
  computeProductionPerSecond,
  getMaxActiveContracts,
  hasStateMegaActive,
} from '../engine/gameLogic';
import {
  ActiveTab,
  FloatingToast,
  GameState,
} from '../types/game';

interface GameHUDProps {
  state: GameState;
  activeTab: ActiveTab;
  dockCollapsed: boolean;
  showCallouts: boolean;
  photoMode: boolean;
  muted: boolean;
  toasts: FloatingToast[];
  calloutContainerRef: React.RefObject<HTMLDivElement | null>;
  popupsContainerRef: React.RefObject<HTMLDivElement | null>;
  hoverTooltipRef: React.RefObject<HTMLDivElement | null>;
  onSelectTab: (tab: ActiveTab) => void;
  onToggleDock: () => void;
  onToggleCallouts: () => void;
  onTogglePhotoMode: () => void;
  onCapturePhoto: () => void;
  onToggleDayNight: () => void;
  onToggleMute: () => void;
  onSetSpeed: (speed: 0 | 1 | 2 | 4) => void;
  onCameraPreset: (preset: 'iso' | 'front' | 'top') => void;
  onFixBugs: (contractId: string) => void;
  onResolveEvent: (choice: 'accept' | 'decline') => void;
  onResume: () => void;
  onContinueEndless: () => void;
  onResetGame: () => void;
  onEmergencyLoan: () => void;
}

export const GameHUD: React.FC<GameHUDProps> = ({
  state,
  activeTab,
  dockCollapsed,
  showCallouts,
  photoMode,
  muted,
  toasts,
  calloutContainerRef,
  popupsContainerRef,
  hoverTooltipRef,
  onSelectTab,
  onToggleDock,
  onToggleCallouts,
  onTogglePhotoMode,
  onCapturePhoto,
  onToggleDayNight,
  onToggleMute,
  onSetSpeed,
  onCameraPreset,
  onFixBugs,
  onResolveEvent,
  onResume,
  onContinueEndless,
  onResetGame,
  onEmergencyLoan,
}) => {
  const currentOffice = OFFICE_TIERS.find((t) => t.tier === state.officeTier) || OFFICE_TIERS[0];
  const prodPerSec = computeProductionPerSecond(state);
  const saasMrr = computeMonthlySaasRevenue(state);
  const sustMrr = computeMonthlySustentationRevenue(state);
  const megaActive = hasStateMegaActive(state);
  const maxContracts = getMaxActiveContracts(state);
  const xpPercent = Math.min(100, Math.round((state.xp / state.xpToNext) * 100));
  const totalContractPayout = state.activeContracts.reduce((s, c) => s + c.effectivePayout, 0);
  const isNight = state.timeOfDay > 0.72 && state.timeOfDay < 0.94;

  return (
    <>
      {/* 3D Projected World Callouts Layer */}
      <div
        ref={calloutContainerRef}
        className={`fixed inset-0 z-10 pointer-events-none overflow-hidden ${
          showCallouts && !photoMode && state.screen === 'playing' ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* 3D Floating Popups Layer */}
      <div
        ref={popupsContainerRef}
        className="fixed inset-0 z-10 pointer-events-none overflow-hidden"
      />

      {/* 3D Hovered Desk Mini-Tooltip */}
      <div
        ref={hoverTooltipRef}
        style={{ display: 'none' }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-full z-20 pointer-events-none bg-white border border-[#DCE3EC] rounded-2xl px-3.5 py-2.5 shadow-[0_10px_28px_rgba(15,23,42,0.14)] min-w-[185px]"
      />

      {/* Photo Mode Minimal Strip */}
      {photoMode && state.screen === 'playing' && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 bg-white border border-[#DCE3EC] rounded-full px-4 py-2 shadow-lg">
          <span className="text-xs font-bold text-[#475569] pr-2">Modo Foto</span>
          <button
            onClick={onCapturePhoto}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#111827] hover:bg-[#1E293B] text-white text-xs font-bold cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#8FE32E]" /> Capturar PNG
          </button>
          <button
            onClick={onTogglePhotoMode}
            className="px-3.5 py-1.5 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] text-xs font-bold text-[#334155] cursor-pointer"
          >
            Voltar (F)
          </button>
        </div>
      )}

      {/* Main HUD (Hidden in Photo Mode) */}
      {!photoMode && (
        <>
          <div className="fixed top-4 left-4 right-4 z-20 pointer-events-none flex items-start justify-between gap-4">
            {/* Top-Left Financial Card */}
            <div className="pointer-events-auto flex flex-col items-start gap-2">
              <div className="bg-white border border-[#DCE3EC] rounded-2xl px-5 py-3 shadow-[0_10px_28px_rgba(15,23,42,0.08)] min-w-[305px]">
                <div className="flex items-center justify-between gap-3 text-[11px] font-semibold text-[#64748B] mb-1">
                  <span className="font-mono-num tracking-wider font-bold text-[#111827]">
                    {state.companyName}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#F1F5F9] text-[#111827] font-bold">
                    <User className="w-3 h-3" />
                    {state.employees.length}/{currentOffice.maxDesks}
                  </span>
                  <span>
                    Mês {state.month} · Dia {state.day}
                  </span>
                </div>

                <div className="flex items-baseline justify-between gap-4">
                  <div
                    className={`text-3xl font-extrabold tracking-tight font-mono-num ${
                      state.cash < 0 ? 'text-[#DC2626]' : 'text-[#111827]'
                    }`}
                  >
                    ${Math.round(state.cash).toLocaleString('pt-BR')}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] font-bold italic text-[#64748B]">B2B</span>
                    <span className="px-2 py-0.5 rounded-md bg-[#111827] text-white text-[11px] font-bold">
                      Nv.{state.level}
                    </span>
                  </div>
                </div>

                <div className="mt-2 h-1.5 w-full rounded-full bg-[#EEF2F6] overflow-hidden">
                  <div
                    className="h-full bg-[#8FE32E] transition-all duration-300"
                    style={{ width: `${xpPercent}%` }}
                  />
                </div>
              </div>

              {/* Status Pills under main card */}
              <div className="flex flex-wrap items-center gap-1.5">
                {megaActive && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#111827] border border-[#FACC15] shadow-sm text-xs font-extrabold text-[#FACC15]">
                    Estatal $100M (100% Foco)
                  </div>
                )}
                {totalContractPayout > 0 && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#DCE3EC] shadow-sm text-xs font-bold font-mono-num text-[#111827]">
                    <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
                    +${totalContractPayout.toLocaleString('pt-BR')} ({state.activeContracts.length})
                  </div>
                )}
                {saasMrr > 0 && (
                  <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white border border-[#BAE6FD] shadow-sm text-xs font-bold font-mono-num text-[#0284C7]">
                    Produtos +${saasMrr.toLocaleString('pt-BR')}
                  </div>
                )}
                {sustMrr > 0 && (
                  <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-[#BBF7D0] shadow-sm text-[11px] font-bold font-mono-num text-[#15803D]">
                    Sust. +${sustMrr.toLocaleString('pt-BR')}
                  </div>
                )}
                {state.emergencyReserve > 0 && (
                  <button
                    onClick={() => onSelectTab('bank')}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F0FDF4] border border-[#86EFAC] shadow-sm text-[11px] font-bold font-mono-num text-[#15803D] cursor-pointer"
                  >
                    Reserva ${Math.round(state.emergencyReserve).toLocaleString('pt-BR')}
                  </button>
                )}
                {state.supportTickets.length > 0 && (
                  <button
                    onClick={() => onSelectTab('contracts')}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FEF2F2] border border-[#FCA5A5] shadow-sm text-[11px] font-extrabold text-[#DC2626] cursor-pointer"
                  >
                    Chamados ({state.supportTickets.length})
                  </button>
                )}
                <div
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border shadow-sm text-[11px] font-bold ${
                    state.economyPhase === 'expansao'
                      ? 'bg-[#F0FDF4] border-[#86EFAC] text-[#15803D]'
                      : state.economyPhase === 'recessao'
                      ? 'bg-[#FEF2F2] border-[#FECACA] text-[#B91C1C]'
                      : 'bg-white border-[#DCE3EC] text-[#475569]'
                  }`}
                >
                  {state.economyPhase === 'expansao'
                    ? 'Economia: Expansão'
                    : state.economyPhase === 'recessao'
                    ? 'Economia: Recessão'
                    : 'Economia: Estável'}
                </div>
                <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-[#DCE3EC] shadow-sm text-[11px] font-bold text-[#334155]">
                  Rep {state.reputation}
                </div>
                {state.techDebt >= 20 && (
                  <button
                    onClick={() => onSelectTab('contracts')}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FEF3C7] border border-[#FCD34D] text-[11px] font-bold text-[#B45309] cursor-pointer"
                  >
                    Dívida Téc. {Math.round(state.techDebt)}%
                  </button>
                )}
                {state.refactoringDaysLeft > 0 && (
                  <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EFF6FF] border border-[#93C5FD] text-[11px] font-bold text-[#1D4ED8]">
                    Refatorando ({state.refactoringDaysLeft}d)
                  </div>
                )}
                {state.slaPercent < 100 && (
                  <button
                    onClick={() => onSelectTab('hardware')}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FEF2F2] border border-[#FECACA] text-[11px] font-bold text-[#DC2626] cursor-pointer"
                  >
                    SLA {state.slaPercent}%
                  </button>
                )}
                {state.ipoDone && (
                  <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#111827] text-[#8FE32E] text-[11px] font-bold font-mono-num">
                    IPO ${state.stockPrice.toFixed(2)}
                  </div>
                )}
                {state.aiActive && state.aiTier > 0 && (
                  <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white border border-[#DCE3EC] shadow-sm text-xs font-bold text-[#16A34A]">
                    <Bot className="w-3.5 h-3.5" />
                    IA Nv.{state.aiTier}
                  </div>
                )}
                {state.marketBoomDays > 0 && (
                  <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FEF3C7] border border-[#FCD34D] text-xs font-bold text-[#B45309]">
                    Boom +30% ({state.marketBoomDays}d)
                  </div>
                )}
                {state.livingEconomy && (
                  <button
                    onClick={() => onSelectTab('legal')}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-[#DCE3EC] shadow-sm text-[11px] font-bold text-[#0F172A] cursor-pointer"
                  >
                    Setor +25%: {state.livingEconomy.hotSector} · Selic {state.livingEconomy.interestRatePct.toFixed(1)}%
                  </button>
                )}
                {state.lawyerTier > 0 && (
                  <button
                    onClick={() => onSelectTab('legal')}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-[11px] font-bold text-[#1D4ED8] cursor-pointer"
                  >
                    Advogado Nv.{state.lawyerTier}
                  </button>
                )}
                {(state.activeLawsuits?.length || 0) > 0 && (
                  <button
                    onClick={() => onSelectTab('legal')}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FEF2F2] border border-[#FCA5A5] text-[11px] font-extrabold text-[#DC2626] cursor-pointer"
                  >
                    Processos ({state.activeLawsuits.length})
                  </button>
                )}
                {(state.gameJamBoostDays || 0) > 0 && (
                  <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F3E8FF] border border-[#D8B4FE] text-[11px] font-bold text-[#7E22CE]">
                    Game Jam +22% ({state.gameJamBoostDays}d)
                  </div>
                )}
                {(state.marketingBoostDays || 0) > 0 && (
                  <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#ECFDF5] border border-[#6EE7B7] text-[11px] font-bold text-[#047857]">
                    Mídia +35% ({state.marketingBoostDays}d)
                  </div>
                )}
              </div>

              {/* Active Market Event Choice Card */}
              {state.activeEvent && (
                <div className="max-w-[330px] bg-white border border-[#FCD34D] rounded-2xl p-3.5 shadow-lg space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#B45309]">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    {state.activeEvent.title}
                  </div>
                  <p className="text-[11px] text-[#475569] leading-snug">
                    {state.activeEvent.description}
                  </p>
                  <div className="flex items-center gap-2 pt-1">
                    {state.activeEvent.type === 'boom' || state.activeEvent.type === 'grant' ? (
                      <button
                        onClick={() => onResolveEvent('accept')}
                        className="px-3 py-1.5 rounded-xl bg-[#111827] text-white text-[11px] font-bold cursor-pointer"
                      >
                        {state.activeEvent.type === 'grant' ? 'Receber Prêmio' : 'Aproveitar'}
                      </button>
                    ) : (
                      <>
                        <button
                          onClick={() => onResolveEvent('accept')}
                          className="px-3 py-1.5 rounded-xl bg-[#111827] text-white text-[11px] font-bold cursor-pointer"
                        >
                          {state.activeEvent.type === 'outage' ||
                          state.activeEvent.type === 'cyber' ||
                          state.activeEvent.type === 'antitrust'
                            ? `Pagar $${(state.activeEvent.costToFix || 0).toLocaleString('pt-BR')}`
                            : 'Cobrir Proposta'}
                        </button>
                        <button
                          onClick={() => onResolveEvent('decline')}
                          className="px-3 py-1.5 rounded-xl bg-[#F1F5F9] text-[#475569] text-[11px] font-bold cursor-pointer"
                        >
                          Recusar
                        </button>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Center Toast Stack */}
            <div className="flex flex-col items-center gap-1.5 pt-1">
              {toasts.map((t) => (
                <div
                  key={t.id}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold shadow-md border ${
                    t.tone === 'positive'
                      ? 'bg-[#F0FDF4] border-[#86EFAC] text-[#15803D]'
                      : t.tone === 'negative'
                      ? 'bg-[#FEF2F2] border-[#FECACA] text-[#B91C1C]'
                      : t.tone === 'level'
                      ? 'bg-[#111827] border-[#8FE32E] text-[#8FE32E]'
                      : 'bg-white border-[#DCE3EC] text-[#111827]'
                  }`}
                >
                  {t.text}
                </div>
              ))}
            </div>

            {/* Top-Right Controls */}
            <div className="pointer-events-auto flex flex-wrap items-center justify-end gap-2">
              <div className="flex items-center bg-white border border-[#DCE3EC] rounded-xl p-1 shadow-sm">
                <button
                  onClick={() => onSetSpeed(0)}
                  className={`px-2 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                    state.speed === 0 ? 'bg-[#111827] text-white' : 'text-[#475569] hover:bg-[#F1F5F9]'
                  }`}
                  title="Pausar (Espaço)"
                >
                  <Pause className="w-3.5 h-3.5" />
                </button>
                {([1, 2, 4] as const).map((spd) => (
                  <button
                    key={spd}
                    onClick={() => onSetSpeed(spd)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold font-mono-num cursor-pointer ${
                      state.speed === spd
                        ? 'bg-[#8FE32E] text-[#111827]'
                        : 'text-[#475569] hover:bg-[#F1F5F9]'
                    }`}
                  >
                    {spd}x
                  </button>
                ))}
              </div>

              <div className="hidden md:flex items-center bg-white border border-[#DCE3EC] rounded-xl p-1 shadow-sm text-xs font-semibold">
                <button
                  onClick={() => onCameraPreset('iso')}
                  className="px-2.5 py-1 rounded-lg text-[#334155] hover:bg-[#F1F5F9] cursor-pointer"
                >
                  Iso
                </button>
                <button
                  onClick={() => onCameraPreset('front')}
                  className="px-2.5 py-1 rounded-lg text-[#334155] hover:bg-[#F1F5F9] cursor-pointer"
                >
                  Frente
                </button>
                <button
                  onClick={() => onCameraPreset('top')}
                  className="px-2.5 py-1 rounded-lg text-[#334155] hover:bg-[#F1F5F9] cursor-pointer"
                >
                  Topo
                </button>
              </div>

              <div className="flex items-center bg-white border border-[#DCE3EC] rounded-xl p-1 shadow-sm gap-0.5">
                <button
                  onClick={onToggleDayNight}
                  className="p-1.5 rounded-lg text-[#475569] hover:bg-[#F1F5F9] cursor-pointer"
                  title={state.dayNightAuto ? 'Ciclo Dia/Noite Auto' : 'Dia Fixo'}
                >
                  {isNight ? <Moon className="w-4 h-4 text-[#2563EB]" /> : <Sun className="w-4 h-4" />}
                </button>
                <button
                  onClick={onTogglePhotoMode}
                  className="p-1.5 rounded-lg text-[#475569] hover:bg-[#F1F5F9] cursor-pointer"
                  title="Modo Foto (F)"
                >
                  <Camera className="w-4 h-4" />
                </button>
                <button
                  onClick={onToggleCallouts}
                  className="p-1.5 rounded-lg text-[#475569] hover:bg-[#F1F5F9] cursor-pointer"
                  title={showCallouts ? 'Ocultar balões 3D' : 'Mostrar balões 3D'}
                >
                  {showCallouts ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </button>
                <button
                  onClick={onToggleMute}
                  className="p-1.5 rounded-lg text-[#475569] hover:bg-[#F1F5F9] cursor-pointer"
                  title={muted ? 'Ativar som' : 'Silenciar'}
                >
                  {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Unified Multi-Project Progress + Collapsible Dock */}
          <div className="fixed bottom-4 inset-x-0 z-20 pointer-events-none flex flex-col items-center px-4">
            <div className="w-full max-w-[940px] flex flex-col items-center gap-2">
              <div className="pointer-events-auto w-full bg-white border border-[#DCE3EC] rounded-2xl px-5 py-2.5 shadow-[0_8px_24px_rgba(15,23,42,0.08)] space-y-2">
                {state.activeContracts.length === 0 ? (
                  <div
                    onClick={() => onSelectTab('contracts')}
                    className="cursor-pointer"
                  >
                    <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                      <span className="text-[#334155]">
                        Nenhum projeto ativo ({state.activeContracts.length}/{maxContracts} vagas) — Clique para aceitar contratos
                      </span>
                      <span className="font-mono-num text-[#16A34A]">
                        {prodPerSec.toFixed(1)} pts/s
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-[#EEF2F6]" />
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {state.activeContracts.map((ctr) => {
                      const pct = Math.min(100, (ctr.progress / ctr.offer.workRequired) * 100);
                      return (
                        <div
                          key={ctr.id}
                          className={`space-y-1 ${ctr.offer.isStateMega ? 'md:col-span-2' : ''}`}
                        >
                          <div className="flex items-center justify-between text-xs font-bold gap-2">
                            <span
                              onClick={() => onSelectTab('contracts')}
                              className="text-[#334155] truncate cursor-pointer hover:text-[#111827]"
                            >
                              {ctr.offer.isStateMega ? `Estatal · ${ctr.offer.title}` : ctr.offer.title}
                            </span>
                            <div className="flex items-center gap-2 shrink-0">
                              {ctr.bugs > 0 && (
                                <button
                                  onClick={() => onFixBugs(ctr.id)}
                                  className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#FEF3C7] text-[#B45309] text-[10px] font-bold cursor-pointer"
                                  title="Corrigir bugs do projeto"
                                >
                                  <Bug className="w-3 h-3" /> {ctr.bugs}
                                </button>
                              )}
                              <span
                                className={`font-mono-num ${
                                  ctr.offer.isStateMega ? 'text-[#B45309] font-extrabold' : 'text-[#16A34A]'
                                }`}
                              >
                                +${ctr.effectivePayout.toLocaleString('pt-BR')} ({pct.toFixed(0)}%)
                              </span>
                            </div>
                          </div>
                          <div className="h-2 w-full rounded-full bg-[#EEF2F6] overflow-hidden">
                            <div
                              className={`h-full transition-all duration-150 ${
                                ctr.offer.isStateMega ? 'bg-[#F59E0B]' : 'bg-[#8FE32E]'
                              }`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
                {(() => {
                  const building = Object.values(state.ownProducts || {}).filter(
                    (p) => p.buildingLevel !== null,
                  );
                  const activeProd =
                    (state.activeBuildProductId &&
                    state.ownProducts?.[state.activeBuildProductId]?.buildingLevel !== null
                      ? state.ownProducts[state.activeBuildProductId]
                      : building[0]) || null;
                  if (!activeProd || !activeProd.buildTarget) return null;
                  const spec = OWN_PRODUCTS_CATALOG.find((s) => s.id === activeProd.id);
                  const pct = Math.min(100, Math.round((activeProd.buildProgress / activeProd.buildTarget) * 100));
                  return (
                    <div
                      onClick={() => onSelectTab('contracts')}
                      className="pt-1.5 border-t border-[#EEF2F6] flex items-center gap-3 cursor-pointer"
                    >
                      <span className="text-[11px] font-bold text-[#0284C7] whitespace-nowrap">
                        Construindo {spec?.name} Nv.{activeProd.buildingLevel} ({pct}%)
                      </span>
                      <div className="flex-1 h-1.5 rounded-full bg-[#E0F2FE] overflow-hidden">
                        <div className="h-full bg-[#0284C7] transition-all duration-150" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })()}
              </div>

              <button
                onClick={onToggleDock}
                className="pointer-events-auto inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-[#DCE3EC] shadow-sm text-[11px] font-bold text-[#475569] hover:text-[#111827] cursor-pointer"
              >
                {dockCollapsed ? (
                  <>
                    <ChevronUp className="w-3.5 h-3.5" /> Mostrar Ações (H)
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-3.5 h-3.5" /> Ocultar Painel (H)
                  </>
                )}
              </button>

              {!dockCollapsed && (
                <div className="pointer-events-auto w-full bg-white border border-[#DCE3EC] rounded-2xl p-2 shadow-[0_14px_36px_rgba(15,23,42,0.1)] grid grid-cols-3 sm:grid-cols-6 gap-2">
                  <DockButton
                    active={activeTab === 'contracts'}
                    icon={<Briefcase className="w-4 h-4" />}
                    label="Contratos"
                    sublabel={`${state.activeContracts.length}/${maxContracts} projetos`}
                    onClick={() => onSelectTab(activeTab === 'contracts' ? null : 'contracts')}
                  />
                  <DockButton
                    active={activeTab === 'team'}
                    icon={<Users className="w-4 h-4" />}
                    label="Equipe"
                    sublabel={`${state.employees.length}/${currentOffice.maxDesks} devs`}
                    onClick={() => onSelectTab(activeTab === 'team' ? null : 'team')}
                  />
                  <DockButton
                    active={activeTab === 'hardware'}
                    icon={<Cpu className="w-4 h-4" />}
                    label="Infra & IA"
                    sublabel={`SLA ${state.slaPercent}% · Seg ${state.securityLevel}`}
                    onClick={() => onSelectTab(activeTab === 'hardware' ? null : 'hardware')}
                  />
                  <DockButton
                    active={activeTab === 'bank'}
                    icon={<Landmark className="w-4 h-4" />}
                    label="Banco & Bolsa"
                    sublabel={state.ipoDone ? `IPO $${state.stockPrice.toFixed(1)}` : `Score ${state.creditScore}`}
                    onClick={() => onSelectTab(activeTab === 'bank' ? null : 'bank')}
                  />
                  <DockButton
                    active={activeTab === 'legal'}
                    icon={<Scale className="w-4 h-4" />}
                    label="Jurídico & Jogos"
                    sublabel={
                      (state.activeLawsuits?.length || 0) > 0
                        ? `${state.activeLawsuits.length} processos`
                        : `Bolsa ${Math.round(state.livingEconomy?.marketIndex || 100)} pts`
                    }
                    onClick={() => onSelectTab(activeTab === 'legal' ? null : 'legal')}
                  />
                  <DockButton
                    active={activeTab === 'tech'}
                    icon={<Sparkles className="w-4 h-4" />}
                    label="Tech & Filiais"
                    sublabel={`${state.unlockedTechs.length} techs · ${state.branches.length} filiais`}
                    onClick={() => onSelectTab(activeTab === 'tech' ? null : 'tech')}
                  />
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {/* Pause / Victory / Bankrupt Modals */}
      {state.screen === 'paused' && (
        <div className="fixed inset-0 z-40 bg-[#0F172A]/35 flex items-center justify-center p-4">
          <div className="bg-white border border-[#DCE3EC] rounded-3xl p-7 max-w-sm w-full shadow-2xl text-center space-y-4">
            <h2 className="text-xl font-extrabold text-[#111827]">Simulação Pausada</h2>
            <p className="text-sm text-[#64748B]">
              Contratos concluídos: <strong>{state.stats.contractsCompleted}</strong> · Receita
              total:{' '}
              <strong className="font-mono-num text-[#16A34A]">
                ${state.stats.totalRevenue.toLocaleString('pt-BR')}
              </strong>
            </p>
            <div className="flex flex-col gap-2.5 pt-2">
              <button
                onClick={onResume}
                className="w-full py-3 rounded-2xl bg-[#111827] hover:bg-[#1E293B] text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <Play className="w-4 h-4 text-[#8FE32E] fill-[#8FE32E]" />
                Continuar Jogando
              </button>
              <button
                onClick={onResetGame}
                className="w-full py-3 rounded-2xl bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#334155] font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Reiniciar Carreira
              </button>
            </div>
          </div>
        </div>
      )}

      {state.screen === 'victory' && (
        <div className="fixed inset-0 z-40 bg-[#0F172A]/40 flex items-center justify-center p-4">
          <div className="bg-white border border-[#DCE3EC] rounded-3xl p-7 max-w-md w-full shadow-2xl text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-[#F0FDF4] text-[#16A34A] flex items-center justify-center mx-auto">
              <Trophy className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-extrabold text-[#111827]">Império Tech Consolidado!</h2>
            <p className="text-sm text-[#475569]">
              A <strong>{state.companyName}</strong> alcançou o topo do mercado B2B com{' '}
              <strong>{state.employees.length}</strong> profissionais e{' '}
              <strong className="font-mono-num text-[#16A34A]">
                ${Math.round(state.cash).toLocaleString('pt-BR')}
              </strong>{' '}
              em caixa.
            </p>
            <div className="flex flex-col gap-2.5 pt-2">
              <button
                onClick={onContinueEndless}
                className="w-full py-3 rounded-2xl bg-[#111827] hover:bg-[#1E293B] text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <FastForward className="w-4 h-4 text-[#8FE32E]" />
                Continuar no Modo Infinito
              </button>
              <button
                onClick={onResetGame}
                className="w-full py-3 rounded-2xl bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#334155] font-bold text-sm cursor-pointer"
              >
                Começar Nova Empresa
              </button>
            </div>
          </div>
        </div>
      )}

      {state.screen === 'bankrupt' && (
        <div className="fixed inset-0 z-40 bg-[#0F172A]/45 flex items-center justify-center p-4">
          <div className="bg-white border border-[#FECACA] rounded-3xl p-7 max-w-md w-full shadow-2xl text-center space-y-4">
            <h2 className="text-2xl font-extrabold text-[#DC2626]">Crise de Caixa!</h2>
            <p className="text-sm text-[#475569]">
              Suas despesas superaram o caixa disponível. Solicite um resgate bancário emergencial
              ou reinicie a empresa.
            </p>
            <div className="flex flex-col gap-2.5 pt-2">
              <button
                onClick={onEmergencyLoan}
                className="w-full py-3 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-sm cursor-pointer"
              >
                Resgate Bancário (+$20,000)
              </button>
              <button
                onClick={onResetGame}
                className="w-full py-3 rounded-2xl bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#334155] font-bold text-sm cursor-pointer"
              >
                Reiniciar Empresa
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

interface DockButtonProps {
  active: boolean;
  icon: React.ReactNode;
  label: string;
  sublabel: string;
  onClick: () => void;
}

const DockButton: React.FC<DockButtonProps> = ({
  active,
  icon,
  label,
  sublabel,
  onClick,
}) => (
  <button
    onClick={onClick}
    className={`flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-1.5 sm:gap-2.5 px-2.5 py-2.5 rounded-xl border transition-colors cursor-pointer ${
      active
        ? 'bg-[#111827] border-[#111827] text-white'
        : 'bg-[#FAFBFD] hover:bg-[#F1F5F9] border-transparent text-[#111827]'
    }`}
  >
    <span className={active ? 'text-[#8FE32E]' : 'text-[#475569]'}>{icon}</span>
    <div className="text-center sm:text-left min-w-0">
      <div className="text-xs font-bold leading-tight truncate">{label}</div>
      <div
        className={`text-[10px] font-medium truncate ${
          active ? 'text-[#CBD5E1]' : 'text-[#64748B]'
        }`}
      >
        {sublabel}
      </div>
    </div>
  </button>
);
