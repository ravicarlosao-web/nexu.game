import React, { useState } from 'react';
import {
  Armchair,
  Award,
  BarChart3,
  Bot,
  Bug,
  Building2,
  Camera,
  Check,
  Coffee,
  Crown,
  Gamepad2,
  Gavel,
  Globe,
  HeartHandshake,
  Layers,
  LifeBuoy,
  Lock,
  Monitor,
  Newspaper,
  Palette,
  PiggyBank,
  RefreshCw,
  Scale,
  Server,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  UserPlus,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  AI_TIERS,
  BENEFITS_CATALOG,
  BRANCH_CATALOG,
  EMPLOYEE_TRAITS,
  FREELANCER_OFFERS,
  FURNITURE_CATALOG,
  INVESTOR_ROUNDS,
  LAWYER_TIERS,
  OFFICE_ACTIVITIES,
  OFFICE_TIERS,
  OWN_PRODUCTS_CATALOG,
  PC_TIERS,
  RIVAL_COMPANIES,
  SAAS_TIERS,
  SECURITY_UPGRADES,
  SERVER_RACK_PACKS,
  STATE_MEGA_CONTRACT,
  STRATEGIC_GOALS,
  TECH_TREE,
} from '../data/gameCatalog';
import {
  computeBenefitBonuses,
  computeCompanyValuation,
  computeContractPayoutMultiplier,
  computeDynamicLoanOffers,
  computeEconomyInterestMultiplier,
  computeEmployeeOutput,
  computeLawsuitWinChance,
  computeMonthlyAiCost,
  computeMonthlyBenefitsCost,
  computeMonthlyBranchesCost,
  computeMonthlyLawyerCost,
  computeMonthlyLoanCost,
  computeMonthlyOwnProductsRevenue,
  computeMonthlyPayroll,
  computeMonthlySaasRevenue,
  computeMonthlySaasServerCost,
  computeMonthlySecurityCost,
  computeMonthlySustentationRevenue,
  computeProductionPerSecond,
  computeServerMetrics,
  getMaxActiveContracts,
  hasLgpdCertification,
  hasStateMegaActive,
} from '../engine/gameLogic';
import {
  ActiveTab,
  BenefitId,
  ContractOffer,
  FurnitureId,
  GameState,
  OfficeActivityId,
  OfficeTheme,
  OwnProductId,
  SecurityUpgradeId,
} from '../types/game';

interface OfficeDrawersProps {
  activeTab: ActiveTab;
  selectedDeskIndex: number | null;
  state: GameState;
  onClose: () => void;
  onStartContract: (offer: ContractOffer) => void;
  onStartStateMegaContract: () => void;
  onRefreshContracts: () => void;
  onFixBugs: (contractId: string) => void;
  onResolveSupportTicket: (ticketId: string) => void;
  onStartRefactorSprint: () => void;
  onUpgradeSaas: () => void;
  onStartBuildOwnProduct: (productId: OwnProductId) => void;
  onSelectActiveBuildProduct: (productId: OwnProductId) => void;
  onSetEmployeeAssignment: (empId: string, assignment: string) => void;
  onRefreshCandidates: () => void;
  onRecruitCandidate: (
    candidateId: string,
    negotiation: 'lean' | 'standard' | 'premium',
    deskIndex?: number,
  ) => void;
  onHireFreelancer: (offerId: string, contractId: string | 'auto') => void;
  onToggleBenefit: (benefitId: BenefitId) => void;
  onPromote: (empId: string) => void;
  onRestTeam: () => void;
  onPaySalaries: () => void;
  onFollowEmployee: (deskIndex: number) => void;
  onUpgradeDeskPc: (deskIndex: number) => void;
  onMaintainDesk: (deskIndex: number) => void;
  onMaintainAllDesks: () => void;
  onBuyServerCapacity: (packId: string) => void;
  onBuySecurityUpgrade: (upgradeId: SecurityUpgradeId) => void;
  onBuyFurniture: (id: FurnitureId) => void;
  onSetAiService: (tier: number) => void;
  onTakeLoan: (offerId: string) => void;
  onPayOffLoan: (loanId: string) => void;
  onDepositReserve: (amount: number) => void;
  onWithdrawReserve: (amount: number) => void;
  onRaiseFundingRound: (roundId: string) => void;
  onBuybackEquity: () => void;
  onLaunchIpo: () => void;
  onAcquireRival: (rivalId: string) => void;
  onUnlockTech: (techId: string) => void;
  onUpgradeOffice: () => void;
  onOpenBranch: (branchId: string) => void;
  onUpdateCustom: (name: string, theme: OfficeTheme) => void;
  onToggleDayNight: () => void;
  onHireLawyer: (tier: number) => void;
  onFileLawsuit: (oppId: string) => void;
  onResolveLawsuit: (caseId: string, mode: 'settle' | 'trial') => void;
  onRefreshLawsuitOpps: () => void;
  onTriggerActivity: (activityId: OfficeActivityId) => void;
  onBuyStock: (rivalId: string, shares: number) => void;
  onSellStock: (rivalId: string, shares: number) => void;
}

export const OfficeDrawers: React.FC<OfficeDrawersProps> = ({
  activeTab,
  selectedDeskIndex,
  state,
  onClose,
  onStartContract,
  onStartStateMegaContract,
  onRefreshContracts,
  onFixBugs,
  onResolveSupportTicket,
  onStartRefactorSprint,
  onUpgradeSaas,
  onStartBuildOwnProduct,
  onSelectActiveBuildProduct,
  onSetEmployeeAssignment,
  onRefreshCandidates,
  onRecruitCandidate,
  onHireFreelancer,
  onToggleBenefit,
  onPromote,
  onRestTeam,
  onPaySalaries,
  onFollowEmployee,
  onUpgradeDeskPc,
  onMaintainDesk,
  onMaintainAllDesks,
  onBuyServerCapacity,
  onBuySecurityUpgrade,
  onBuyFurniture,
  onSetAiService,
  onTakeLoan,
  onPayOffLoan,
  onDepositReserve,
  onWithdrawReserve,
  onRaiseFundingRound,
  onBuybackEquity,
  onLaunchIpo,
  onAcquireRival,
  onUnlockTech,
  onUpgradeOffice,
  onOpenBranch,
  onUpdateCustom,
  onToggleDayNight,
  onHireLawyer,
  onFileLawsuit,
  onResolveLawsuit,
  onRefreshLawsuitOpps,
  onTriggerActivity,
  onBuyStock,
  onSellStock,
}) => {
  const [subTab, setSubTab] = useState<string>('main');
  const [freelancerTarget, setFreelancerTarget] = useState<string>('auto');
  const [draftName, setDraftName] = useState(state.companyName);

  if (!activeTab) return null;

  const prodPerSec = computeProductionPerSecond(state);
  const payoutMult = computeContractPayoutMultiplier(state);
  const monthlyPayroll = computeMonthlyPayroll(state);
  const monthlyAi = computeMonthlyAiCost(state);
  const monthlySaasRev = computeMonthlySaasRevenue(state);
  const monthlyOwnRev = computeMonthlyOwnProductsRevenue(state);
  const monthlySustRev = computeMonthlySustentationRevenue(state);
  const monthlySaasCost = computeMonthlySaasServerCost(state);
  const monthlySecCost = computeMonthlySecurityCost(state);
  const monthlyLawyerCost = computeMonthlyLawyerCost(state);
  const monthlyBenefitsCost = computeMonthlyBenefitsCost(state);
  const monthlyBranchesCost = computeMonthlyBranchesCost(state);
  const monthlyLoan = computeMonthlyLoanCost(state);
  const megaActive = hasStateMegaActive(state);
  const maxContracts = getMaxActiveContracts(state);
  const currentOffice = OFFICE_TIERS.find((t) => t.tier === state.officeTier) || OFFICE_TIERS[0];
  const nextOffice = OFFICE_TIERS.find((t) => t.tier === state.officeTier + 1);
  const valuation = computeCompanyValuation(state);
  const serverMetrics = computeServerMetrics(state);
  const lgpdCertified = hasLgpdCertification(state);
  const ecoIntMult = computeEconomyInterestMultiplier(state.economyPhase);
  const benBonuses = computeBenefitBonuses(state);
  const activeLawyer = LAWYER_TIERS.find((l) => l.tier === state.lawyerTier) || null;
  const liveEcon = state.livingEconomy;

  const totalFixedMonthly =
    monthlyPayroll +
    currentOffice.monthlyRent +
    monthlyAi +
    monthlySaasCost +
    state.serverMonthlyUpkeep +
    monthlySecCost +
    monthlyLawyerCost +
    monthlyBenefitsCost +
    monthlyBranchesCost +
    monthlyLoan;

  const tabHeader: Record<
    Exclude<ActiveTab, null>,
    { title: string; subtitle: string; subs: { id: string; label: string }[] }
  > = {
    contracts: {
      title: 'Contratos B2B, Sustentação & Produtos Próprios',
      subtitle: `Projetos: ${state.activeContracts.length}/${maxContracts} · Reputação: ${state.reputation}/100 · VIPs: ${state.vipClients.length}`,
      subs: [
        { id: 'main', label: `Contratos${state.supportTickets.length > 0 ? ` (${state.supportTickets.length})` : ''}` },
        { id: 'saas', label: 'Produtos Próprios' },
      ],
    },
    team: {
      title: 'Equipe, Recrutamento & Benefícios',
      subtitle: `Devs: ${state.employees.length}/${currentOffice.maxDesks} · Freelancers: ${state.freelancers.length}/2 · Produção: ${prodPerSec.toFixed(1)} pts/s`,
      subs: [
        { id: 'main', label: 'Time & Alocação' },
        { id: 'hire', label: 'Recrutamento & Freelas' },
        { id: 'benefits', label: 'Benefícios & RH' },
      ],
    },
    hardware: {
      title: 'PCs, Manutenção, Servidores & Segurança',
      subtitle: `SLA ${serverMetrics.slaPercent}% (${serverMetrics.capacity}/${serverMetrics.demand} cap.) · Segurança ${state.securityLevel}/100`,
      subs: [
        { id: 'main', label: 'PCs & IA' },
        { id: 'infra', label: 'Servidores & LGPD' },
        { id: 'furniture', label: 'Móveis 3D' },
      ],
    },
    bank: {
      title: 'Banco, Investidores, IPO & DRE',
      subtitle: `Score ${state.creditScore} · Seu Equity ${100 - state.equitySold}% · Compromissos: $${totalFixedMonthly.toLocaleString('pt-BR')}/mês`,
      subs: [
        { id: 'main', label: 'Empréstimos' },
        { id: 'investors', label: 'Investidores & IPO' },
        { id: 'dre', label: 'Relatório DRE' },
      ],
    },
    legal: {
      title: 'Jurídico Financeiro, Jogos & Economia Viva',
      subtitle: `Advogado: ${activeLawyer ? activeLawyer.name : 'Nenhum'} · Índice Tech ${liveEcon?.marketIndex.toFixed(1) || '100.0'} · Selic ${liveEcon?.interestRatePct.toFixed(2) || '10.50'}%`,
      subs: [
        {
          id: 'main',
          label: `Advogados & Processos${(state.activeLawsuits?.length || 0) > 0 ? ` (${state.activeLawsuits.length})` : ''}`,
        },
        { id: 'games', label: 'Organizar Jogos & Eventos' },
        { id: 'economy', label: 'Economia Viva & Bolsa' },
      ],
    },
    tech: {
      title: 'Tecnologias, Filiais & Metas',
      subtitle: `Valuation: $${valuation.toLocaleString('pt-BR')} · Filiais: ${state.branches.length}/3`,
      subs: [
        { id: 'main', label: 'Techs & Sede' },
        { id: 'branches', label: 'Filiais' },
        { id: 'rank', label: 'Metas & Rank' },
        { id: 'custom', label: 'Personalizar 3D' },
      ],
    },
  };

  const hdr = tabHeader[activeTab];
  const activeSub = hdr.subs.some((s) => s.id === subTab) ? subTab : 'main';

  return (
    <div className="fixed inset-x-0 bottom-[132px] z-30 flex justify-center px-4 pointer-events-none">
      <div className="pointer-events-auto w-full max-w-[960px] max-h-[62vh] flex flex-col bg-white border border-[#DCE3EC] rounded-3xl shadow-[0_24px_60px_rgba(15,23,42,0.14)] overflow-hidden">
        {/* Header + Sub-tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-3.5 border-b border-[#EEF2F6] bg-[#FAFBFD]">
          <div>
            <h2 className="text-base font-bold text-[#111827]">{hdr.title}</h2>
            <p className="text-xs text-[#64748B]">{hdr.subtitle}</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex flex-wrap items-center bg-[#EEF2F6] p-1 rounded-xl">
              {hdr.subs.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setSubTab(s.id)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    activeSub === s.id
                      ? 'bg-white text-[#111827] shadow-xs'
                      : 'text-[#64748B] hover:text-[#111827]'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full flex items-center justify-center bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#475569] cursor-pointer"
              aria-label="Fechar"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-5 overflow-y-auto custom-scroll space-y-4">
          {/* ================= TAB 1: CONTRACTS, STATE MEGA, SUSTENTATION & OWN PRODUCTS ================= */}
          {activeTab === 'contracts' && activeSub === 'main' && (
            <>
              <div className="p-3.5 rounded-2xl border border-[#E2E8F0] bg-[#FAFBFD] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-4">
                  <div>
                    <div className="text-[11px] font-bold uppercase text-[#64748B]">
                      Dívida Técnica Global · Auditorias (Meta ≤22% dívida e ≥65 Seg.)
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span
                        className={`text-sm font-extrabold font-mono-num ${
                          state.techDebt >= 40
                            ? 'text-[#DC2626]'
                            : state.techDebt >= 20
                            ? 'text-[#D97706]'
                            : 'text-[#16A34A]'
                        }`}
                      >
                        {Math.round(state.techDebt)}%
                      </span>
                      <span className="text-xs text-[#64748B]">
                        (Penalidade: -{Math.min(45, Math.round(state.techDebt * 0.45))}% velocidade)
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  disabled={state.techDebt <= 5 || state.refactoringDaysLeft > 0}
                  onClick={onStartRefactorSprint}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold ${
                    state.refactoringDaysLeft > 0
                      ? 'bg-[#DBEAFE] text-[#1D4ED8] cursor-default'
                      : state.techDebt > 5
                      ? 'bg-[#111827] hover:bg-[#1E293B] text-white cursor-pointer'
                      : 'bg-[#F1F5F9] text-[#94A3B8] cursor-not-allowed'
                  }`}
                >
                  <Wrench className="w-3.5 h-3.5" />
                  {state.refactoringDaysLeft > 0
                    ? `Refatorando (${state.refactoringDaysLeft}d)`
                    : 'Sprint Refatoração (3d)'}
                </button>
              </div>

              {/* Sustentação Pós-Entrega & Chamados Urgentes */}
              {(state.supportTickets.length > 0 || state.sustentationContracts.length > 0) && (
                <div className="p-4 rounded-2xl border border-[#BAE6FD] bg-[#F0F9FF] space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase text-[#0369A1]">
                      <LifeBuoy className="w-4 h-4" />
                      Sustentação Pós-Entrega ({state.sustentationContracts.length} contratos · +${monthlySustRev.toLocaleString('pt-BR')}/mês)
                    </div>
                    {state.supportTickets.length > 0 && (
                      <span className="px-2 py-0.5 rounded-full bg-[#DC2626] text-white text-[10px] font-bold">
                        {state.supportTickets.length} Chamado(s) Aberto(s)
                      </span>
                    )}
                  </div>

                  {state.supportTickets.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                      {state.supportTickets.map((tk) => (
                        <div
                          key={tk.id}
                          className="p-3 rounded-xl bg-white border border-[#FCA5A5] flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-[#111827] truncate">
                              {tk.clientName} · <span className="text-[#DC2626]">{tk.daysLeft}d</span>
                            </div>
                            <div className="text-[11px] text-[#475569] truncate">{tk.issue}</div>
                            <div className="text-[10px] font-mono-num text-[#16A34A] font-bold">
                              Bônus +${tk.rewardCash.toLocaleString('pt-BR')} · +2 Rep (Custo ${tk.cost})
                            </div>
                          </div>
                          <button
                            disabled={state.cash < tk.cost}
                            onClick={() => onResolveSupportTicket(tk.id)}
                            className={`px-3 py-1.5 rounded-xl text-[11px] font-bold shrink-0 ${
                              state.cash >= tk.cost
                                ? 'bg-[#111827] hover:bg-[#1E293B] text-white cursor-pointer'
                                : 'bg-[#F1F5F9] text-[#94A3B8] cursor-not-allowed'
                            }`}
                          >
                            Atender
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {state.sustentationContracts.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {state.sustentationContracts.map((s) => (
                        <div
                          key={s.id}
                          className="px-2.5 py-1 rounded-lg bg-white border border-[#BAE6FD] text-[11px] font-semibold text-[#334155] font-mono-num"
                        >
                          {s.clientName}: <strong className="text-[#16A34A]">+${s.monthlyRevenue}/mês</strong> ({s.monthsLeft}m)
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Megaprojeto Estatal $100.000.000 */}
              {(() => {
                const mega = STATE_MEGA_CONTRACT;
                const noOtherContracts = state.activeContracts.length === 0;
                const lvlOk = state.level >= mega.minLevel;
                const officeOk = state.officeTier >= 4;
                const techOk = state.unlockedTechs.includes('ai_proprietary');
                const pcOk = state.desks.some((d) => d.employeeId && d.pcTier >= 5);
                const cashOk = state.cash >= mega.upfrontCost;
                const megaDone = !!state.stateMegaCompleted;
                const canStartMega =
                  !megaDone &&
                  !megaActive &&
                  noOtherContracts &&
                  lvlOk &&
                  officeOk &&
                  techOk &&
                  lgpdCertified &&
                  pcOk &&
                  cashOk;

                return (
                  <div className="p-4 rounded-2xl border-2 border-[#F59E0B] bg-[#FFFBEB] space-y-2.5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5 mb-1">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#111827] text-[#FACC15] text-[10px] font-extrabold uppercase">
                            <Crown className="w-3 h-3" /> Licitação Estatal Única
                          </span>
                          <span className="text-[11px] font-bold text-[#92400E]">
                            Exige 100% da empresa concentrada nele (sem outros contratos ativos)
                          </span>
                        </div>
                        <h3 className="text-sm font-extrabold text-[#111827]">{mega.title}</h3>
                        <p className="text-xs text-[#78350F]">
                          {mega.client} · Prazo {mega.deadlineDays} dias · {mega.workRequired.toLocaleString('pt-BR')} pts · Auditoria Estatal
                        </p>
                      </div>
                      <div className="text-right font-mono-num">
                        <div className="text-lg font-extrabold text-[#15803D]">
                          +$100.000.000
                        </div>
                        <div className="text-[11px] text-[#78350F]">
                          Garantia inicial: ${mega.upfrontCost.toLocaleString('pt-BR')}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#FDE68A] text-[11px]">
                      <div className="flex flex-wrap gap-1.5">
                        <span className={`px-2 py-0.5 rounded font-bold ${lvlOk ? 'bg-[#DCFCE7] text-[#15803D]' : 'bg-white text-[#64748B]'}`}>Nv.8+</span>
                        <span className={`px-2 py-0.5 rounded font-bold ${officeOk ? 'bg-[#DCFCE7] text-[#15803D]' : 'bg-white text-[#64748B]'}`}>Sede Tier 4</span>
                        <span className={`px-2 py-0.5 rounded font-bold ${techOk ? 'bg-[#DCFCE7] text-[#15803D]' : 'bg-white text-[#64748B]'}`}>LLM Nexus</span>
                        <span className={`px-2 py-0.5 rounded font-bold ${lgpdCertified ? 'bg-[#DCFCE7] text-[#15803D]' : 'bg-white text-[#64748B]'}`}>LGPD</span>
                        <span className={`px-2 py-0.5 rounded font-bold ${pcOk ? 'bg-[#DCFCE7] text-[#15803D]' : 'bg-white text-[#64748B]'}`}>PC Nv.5+</span>
                        <span className={`px-2 py-0.5 rounded font-bold ${noOtherContracts ? 'bg-[#DCFCE7] text-[#15803D]' : 'bg-[#FEE2E2] text-[#B91C1C]'}`}>0 Projetos Ativos</span>
                      </div>
                      {megaDone ? (
                        <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#DCFCE7] text-[#15803D] font-extrabold text-xs">
                          <Check className="w-3.5 h-3.5" /> Licitação Concluída
                        </span>
                      ) : megaActive ? (
                        <span className="px-3 py-1.5 rounded-xl bg-[#111827] text-[#FACC15] font-extrabold text-xs">
                          Em Execução (100% Foco)
                        </span>
                      ) : (
                        <button
                          disabled={!canStartMega}
                          onClick={onStartStateMegaContract}
                          className={`px-4 py-1.5 rounded-xl font-extrabold text-xs ${
                            canStartMega
                              ? 'bg-[#111827] hover:bg-[#1E293B] text-[#FACC15] cursor-pointer'
                              : 'bg-[#FDE68A]/70 text-[#92400E] cursor-not-allowed'
                          }`}
                        >
                          Assinar Contrato Estatal $100M
                        </button>
                      )}
                    </div>
                  </div>
                );
              })()}

              {state.activeContracts.length > 0 && (
                <div className="space-y-2">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                    Projetos em Execução ({state.activeContracts.length}/{maxContracts})
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {state.activeContracts.map((ctr) => {
                      const pct = Math.min(100, Math.round((ctr.progress / ctr.offer.workRequired) * 100));
                      const daysLeft = Math.ceil(ctr.offer.deadlineDays - ctr.daysElapsed);
                      const dedicatedCount = state.employees.filter((e) => e.assignment === ctr.id).length;
                      return (
                        <div
                          key={ctr.id}
                          className={`p-3.5 rounded-2xl border space-y-2 ${
                            ctr.offer.isStateMega
                              ? 'md:col-span-2 bg-[#FFFBEB] border-[#F59E0B]'
                              : 'bg-[#F4FCE8] border-[#C7F08B]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-white text-[#4D7C0F]">
                                  {ctr.offer.category}
                                </span>
                                {ctr.offer.isStateMega && (
                                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#111827] text-[#FACC15]">
                                    100% Equipe Alocada
                                  </span>
                                )}
                                {!ctr.offer.isStateMega && dedicatedCount > 0 && (
                                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#111827] text-[#8FE32E]">
                                    {dedicatedCount} dev focado(s)
                                  </span>
                                )}
                              </div>
                              <div className="text-sm font-bold text-[#111827] mt-0.5">
                                {ctr.offer.title}
                              </div>
                            </div>
                            <div className="text-right font-mono-num">
                              <div className="text-sm font-extrabold text-[#16A34A]">
                                +${ctr.effectivePayout.toLocaleString('pt-BR')}
                              </div>
                              <div className={`text-[11px] font-semibold ${daysLeft < 0 ? 'text-[#DC2626]' : 'text-[#475569]'}`}>
                                {daysLeft >= 0 ? `${daysLeft}d prazo` : `${Math.abs(daysLeft)}d atraso`}
                              </div>
                            </div>
                          </div>

                          <div className="h-2 w-full rounded-full bg-white overflow-hidden">
                            <div
                              className={`h-full ${ctr.offer.isStateMega ? 'bg-[#F59E0B]' : 'bg-[#8FE32E]'}`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>

                          <div className="flex items-center justify-between text-xs">
                            <span className="font-mono-num text-[#334155]">
                              {pct}% ·{' '}
                              <strong className={ctr.bugs > 0 ? 'text-[#DC2626]' : 'text-[#16A34A]'}>
                                {ctr.bugs} bug(s)
                              </strong>
                            </span>
                            {ctr.bugs > 0 && (
                              <button
                                onClick={() => onFixBugs(ctr.id)}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#111827] hover:bg-[#1E293B] text-white text-[11px] font-bold cursor-pointer"
                              >
                                <Bug className="w-3 h-3 text-[#FACC15]" /> Corrigir Bugs
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  Mercado de Contratos ({state.availableContracts.length} ofertas)
                </span>
                <button
                  onClick={onRefreshContracts}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F1F5F9] hover:bg-[#E2E8F0] text-xs font-bold text-[#334155] cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Atualizar Ofertas
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {state.availableContracts.map((offer) => {
                  const boostedPayout = Math.round(offer.payout * payoutMult);
                  const matchingDevs = state.employees.filter((e) => e.specialty === offer.category).length;
                  const pcOk =
                    !offer.requiredPcTier ||
                    state.desks.some((d) => d.employeeId && d.pcTier >= offer.requiredPcTier!);
                  const lgpdOk = !offer.requiresLgpd || lgpdCertified;
                  const canAfford = state.cash >= offer.upfrontCost;
                  const slotsFull = state.activeContracts.length >= maxContracts;
                  const disabled =
                    megaActive || slotsFull || !canAfford || !pcOk || !lgpdOk || state.employees.length === 0;

                  return (
                    <div
                      key={offer.id}
                      className={`p-4 rounded-2xl border bg-white flex flex-col justify-between gap-2.5 ${
                        offer.isVip ? 'border-[#86EFAC]' : 'border-[#E2E8F0] hover:border-[#CBD5E1]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5 mb-1">
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#F1F5F9] text-[#334155]">
                              {offer.category}
                            </span>
                            {offer.requiredPcTier && (
                              <span
                                className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                                  pcOk
                                    ? 'bg-[#E0F2FE] text-[#0369A1]'
                                    : 'bg-[#FEE2E2] text-[#B91C1C]'
                                }`}
                              >
                                PC Nv.{offer.requiredPcTier}+
                              </span>
                            )}
                            {offer.requiresLgpd && (
                              <span
                                className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                                  lgpdOk
                                    ? 'bg-[#DCFCE7] text-[#15803D]'
                                    : 'bg-[#FEE2E2] text-[#B91C1C]'
                                }`}
                              >
                                LGPD
                              </span>
                            )}
                            {offer.tag && offer.tag !== 'Normal' && (
                              <span
                                className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                                  offer.tag === 'VIP Recorrente'
                                    ? 'bg-[#DCFCE7] text-[#15803D]'
                                    : offer.tag === 'Urgente'
                                    ? 'bg-[#FEF3C7] text-[#B45309]'
                                    : 'bg-[#EDE9FE] text-[#6D28D9]'
                                }`}
                              >
                                {offer.tag}
                              </span>
                            )}
                            {matchingDevs > 0 && (
                              <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#DCFCE7] text-[#15803D]">
                                +{matchingDevs} espec.
                              </span>
                            )}
                          </div>
                          <h3 className="text-sm font-bold text-[#111827]">{offer.title}</h3>
                          <p className="text-xs text-[#64748B]">
                            {offer.client} · Prazo {offer.deadlineDays} dias
                          </p>
                        </div>
                        <div className="text-right font-mono-num">
                          <div className="text-base font-extrabold text-[#16A34A]">
                            +${boostedPayout.toLocaleString('pt-BR')}
                          </div>
                          <div className="text-[11px] text-[#64748B]">+{offer.xpReward} XP</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-[#F1F5F9] text-xs">
                        <span className="font-mono-num text-[#475569]">
                          Início:{' '}
                          <strong className={canAfford ? 'text-[#111827]' : 'text-[#DC2626]'}>
                            ${offer.upfrontCost.toLocaleString('pt-BR')}
                          </strong>{' '}
                          · {offer.workRequired} pts
                        </span>
                        <button
                          disabled={disabled}
                          onClick={() => onStartContract(offer)}
                          className={`px-3.5 py-1.5 rounded-xl font-bold text-xs ${
                            disabled
                              ? 'bg-[#F1F5F9] text-[#94A3B8] cursor-not-allowed'
                              : 'bg-[#111827] hover:bg-[#1E293B] text-white cursor-pointer'
                          }`}
                        >
                          {megaActive
                            ? 'Bloqueado (Estatal)'
                            : !pcOk
                            ? `Requer PC ${offer.requiredPcTier}+`
                            : !lgpdOk
                            ? 'Requer LGPD'
                            : slotsFull
                            ? 'Limite Cheio'
                            : 'Iniciar'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {activeTab === 'contracts' && activeSub === 'saas' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-[#F0F9FF] border border-[#BAE6FD] flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-bold uppercase text-[#0369A1]">
                    Receita Recorrente Total (SaaS + Rede Social + Empresa IA + M&A)
                  </div>
                  <div className="text-sm font-bold text-[#111827] mt-0.5">
                    Produtos Próprios: +${monthlyOwnRev.toLocaleString('pt-BR')}/mês
                    {state.absorbedSaasMrr > 0 && ` · M&A: +$${state.absorbedSaasMrr.toLocaleString('pt-BR')}/mês`}
                  </div>
                  <div className="text-xs text-[#475569]">
                    SLA Atual:{' '}
                    <strong className={serverMetrics.slaPercent < 100 ? 'text-[#DC2626]' : 'text-[#16A34A]'}>
                      {serverMetrics.slaPercent}%
                    </strong>{' '}
                    ({serverMetrics.capacity}/{serverMetrics.demand} cap. servidor) · Imposto progressivo 14%–32% sobre lucro mensal
                  </div>
                </div>
                <div className="text-right font-mono-num">
                  <div className="text-xl font-extrabold text-[#16A34A]">
                    +${monthlySaasRev.toLocaleString('pt-BR')}/mês
                  </div>
                  <div className="text-xs text-[#64748B]">
                    Servidores Cloud: -${monthlySaasCost.toLocaleString('pt-BR')}/mês
                  </div>
                </div>
              </div>

              <div className="text-xs text-[#475569] bg-[#FAFBFD] border border-[#E2E8F0] rounded-xl px-3.5 py-2">
                Construa seus próprios produtos enquanto presta serviços aos clientes (14% de P&D automático da equipe + 115% de devs alocados em <strong>Produtos Próprios</strong>).
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {OWN_PRODUCTS_CATALOG.map((spec) => {
                  const prod = state.ownProducts?.[spec.id] || {
                    id: spec.id,
                    level: 0,
                    buildingLevel: null,
                    buildProgress: 0,
                    buildTarget: 0,
                  };
                  const currentLvl = prod.level > 0 ? spec.levels.find((l) => l.level === prod.level) : null;
                  const nextLvl = spec.levels.find((l) => l.level === prod.level + 1);
                  const isBuilding = prod.buildingLevel !== null;
                  const isFocused = state.activeBuildProductId === spec.id;
                  const pct =
                    isBuilding && prod.buildTarget > 0
                      ? Math.min(100, Math.round((prod.buildProgress / prod.buildTarget) * 100))
                      : 0;
                  const levelOk = state.level >= spec.minLevel;
                  const techOk = !spec.requiredTechId || state.unlockedTechs.includes(spec.requiredTechId);
                  const canStart =
                    !megaActive && !isBuilding && !!nextLvl && levelOk && techOk && state.cash >= nextLvl.cost;

                  return (
                    <div
                      key={spec.id}
                      className={`p-4 rounded-2xl border flex flex-col justify-between gap-3 ${
                        prod.level > 0 ? 'border-[#86EFAC] bg-[#F0FDF4]/60' : 'border-[#E2E8F0] bg-white'
                      }`}
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-[#E0F2FE] text-[#0369A1]">
                            {spec.categoryLabel}
                          </span>
                          <span className="text-xs font-extrabold font-mono-num text-[#111827]">
                            Nv.{prod.level}/{spec.levels.length}
                          </span>
                        </div>
                        <h3 className="text-sm font-extrabold text-[#111827]">{spec.name}</h3>
                        <p className="text-[11px] text-[#64748B] leading-snug">{spec.subtitle}</p>

                        {currentLvl ? (
                          <div className="p-2 rounded-xl bg-white border border-[#DCFCE7] text-[11px] space-y-0.5 font-mono-num">
                            <div className="font-bold text-[#111827]">{currentLvl.title}</div>
                            <div className="text-[#16A34A] font-bold">
                              +${currentLvl.monthlyRevenue.toLocaleString('pt-BR')}/mês · Val. +${currentLvl.valuationBonus.toLocaleString('pt-BR')}
                            </div>
                            {currentLvl.speedBonus && (
                              <div className="text-[#7C3AED] font-bold">
                                +{Math.round(currentLvl.speedBonus * 100)}% velocidade global da equipe
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="text-[11px] font-semibold text-[#94A3B8]">
                            Ainda não lançado
                          </div>
                        )}
                      </div>

                      <div className="space-y-2 pt-2 border-t border-[#E2E8F0]">
                        {isBuilding && (
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between text-[11px] font-bold text-[#0369A1]">
                              <span>Construindo Nv.{prod.buildingLevel}</span>
                              <span>{pct}%</span>
                            </div>
                            <div className="h-2 w-full rounded-full bg-[#E0F2FE] overflow-hidden">
                              <div className="h-full bg-[#0284C7]" style={{ width: `${pct}%` }} />
                            </div>
                            {!isFocused ? (
                              <button
                                onClick={() => onSelectActiveBuildProduct(spec.id)}
                                className="w-full py-1 rounded-lg bg-[#E0F2FE] hover:bg-[#BAE6FD] text-[#0369A1] text-[11px] font-bold cursor-pointer"
                              >
                                Focar Construção Agora
                              </button>
                            ) : (
                              <div className="text-center text-[10px] font-bold text-[#0284C7]">
                                Construção em Foco Ativo
                              </div>
                            )}
                          </div>
                        )}

                        {!isBuilding && nextLvl && (
                          <div className="space-y-1.5">
                            <div className="text-[11px] text-[#475569] font-mono-num">
                              Próx: <strong>{nextLvl.title}</strong> (+${nextLvl.monthlyRevenue.toLocaleString('pt-BR')}/mês · {nextLvl.workRequired.toLocaleString('pt-BR')} pts · {nextLvl.serverDemand} serv.)
                            </div>
                            <button
                              disabled={!canStart}
                              onClick={() => onStartBuildOwnProduct(spec.id)}
                              className={`w-full py-2 px-3 rounded-xl font-bold text-xs ${
                                canStart
                                  ? 'bg-[#111827] hover:bg-[#1E293B] text-white cursor-pointer'
                                  : 'bg-[#F1F5F9] text-[#94A3B8] cursor-not-allowed'
                              }`}
                            >
                              {megaActive
                                ? 'Bloqueado (Estatal)'
                                : !levelOk
                                ? `Requer Nv.${spec.minLevel}`
                                : !techOk
                                ? 'Requer Tech IA'
                                : `Construir Nv.${nextLvl.level} ($${nextLvl.cost.toLocaleString('pt-BR')})`}
                            </button>
                          </div>
                        )}

                        {!isBuilding && !nextLvl && (
                          <div className="text-center py-1.5 rounded-xl bg-[#DCFCE7] text-[#15803D] text-xs font-extrabold">
                            Império Máximo (Nv.{spec.levels.length})
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Legacy Micro-SaaS fast track */}
              <div className="pt-2 border-t border-[#E2E8F0] space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                  Suites SaaS Rápidas (Implantação Imediata)
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-2.5">
                  {SAAS_TIERS.map((s) => {
                    const owned = state.saasTier >= s.tier;
                    const isNext = state.saasTier + 1 === s.tier;
                    const levelOk = state.level >= s.minLevel;
                    const techOk = !s.requiredTechId || state.unlockedTechs.includes(s.requiredTechId);
                    const canBuy = isNext && levelOk && techOk && state.cash >= s.buildCost;

                    return (
                      <div
                        key={s.tier}
                        className={`p-3 rounded-xl border flex flex-col justify-between gap-2 ${
                          owned ? 'border-[#86EFAC] bg-[#F0FDF4]' : 'border-[#E2E8F0] bg-white'
                        }`}
                      >
                        <div>
                          <div className="text-xs font-bold text-[#111827]">{s.name}</div>
                          <div className="text-[11px] font-mono-num font-bold text-[#16A34A]">
                            +${s.monthlyRevenue.toLocaleString('pt-BR')}/mês
                          </div>
                        </div>
                        {owned ? (
                          <span className="text-[11px] font-bold text-[#16A34A] flex items-center gap-1">
                            <Check className="w-3 h-3" /> Ativo
                          </span>
                        ) : (
                          <button
                            disabled={!canBuy}
                            onClick={onUpgradeSaas}
                            className={`w-full py-1.5 rounded-lg font-bold text-[11px] ${
                              canBuy
                                ? 'bg-[#111827] hover:bg-[#1E293B] text-white cursor-pointer'
                                : 'bg-[#F1F5F9] text-[#94A3B8] cursor-not-allowed'
                            }`}
                          >
                            {!isNext
                              ? 'Requer anterior'
                              : !levelOk
                              ? `Nv.${s.minLevel}`
                              : !techOk
                              ? 'Requer Tech'
                              : `$${s.buildCost.toLocaleString('pt-BR')}`}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ================= TAB 2: TEAM, ALLOCATION, RECRUITMENT & BENEFITS ================= */}
          {activeTab === 'team' && activeSub === 'main' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between">
                  <div>
                    <div className="text-[11px] font-semibold uppercase text-[#64748B]">
                      Energia & Burnout
                    </div>
                    <div className="text-sm font-bold text-[#111827]">Descanso Coletivo</div>
                  </div>
                  <button
                    onClick={onRestTeam}
                    className="px-3 py-2 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Coffee className="w-3.5 h-3.5" /> Coffee Break
                  </button>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                  <div className="text-[11px] font-semibold uppercase text-[#64748B]">
                    Folha Mensal
                  </div>
                  <div className="text-lg font-extrabold text-[#111827] font-mono-num">
                    ${monthlyPayroll.toLocaleString('pt-BR')}/mês
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-semibold uppercase text-[#64748B]">
                      Salários do Mês
                    </div>
                    <div className="text-sm font-bold text-[#111827] font-mono-num">
                      {state.unpaidSalaries > 0
                        ? `$${state.unpaidSalaries.toLocaleString('pt-BR')}`
                        : 'Quitado (+20% moral)'}
                    </div>
                  </div>
                  <button
                    disabled={state.unpaidSalaries <= 0 || state.cash < state.unpaidSalaries}
                    onClick={onPaySalaries}
                    className={`px-3 py-2 rounded-xl text-xs font-bold ${
                      state.unpaidSalaries > 0 && state.cash >= state.unpaidSalaries
                        ? 'bg-[#16A34A] hover:bg-[#15803D] text-white cursor-pointer'
                        : 'bg-[#E2E8F0] text-[#94A3B8] cursor-not-allowed'
                    }`}
                  >
                    Pagar Agora
                  </button>
                </div>
              </div>

              {state.freelancers.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {state.freelancers.map((fl) => (
                    <div
                      key={fl.id}
                      className="px-3 py-1.5 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] text-xs font-bold text-[#1E40AF] flex items-center gap-2"
                    >
                      <Zap className="w-3.5 h-3.5" />
                      {fl.name} (+{fl.outputPerSec} pts/s · {fl.daysLeft}d restantes)
                    </div>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {state.employees.map((emp) => {
                  const desk = state.desks.find((d) => d.index === emp.deskIndex);
                  const traitSpec = EMPLOYEE_TRAITS[emp.trait];
                  const output = computeEmployeeOutput(emp, state);

                  return (
                    <div
                      key={emp.id}
                      className="p-3.5 rounded-2xl border border-[#E2E8F0] bg-white flex flex-col gap-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span
                            className="w-3.5 h-8 rounded-full shrink-0"
                            style={{ backgroundColor: emp.shirtColor }}
                          />
                          <div>
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-sm font-bold text-[#111827]">{emp.name}</span>
                              <span className="px-1.5 py-0.5 rounded bg-[#F1F5F9] text-[10px] font-bold text-[#334155]">
                                {emp.specialty}
                              </span>
                              {traitSpec && (
                                <span
                                  title={traitSpec.description}
                                  className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                                    traitSpec.positive
                                      ? 'bg-[#DCFCE7] text-[#15803D]'
                                      : 'bg-[#FEF3C7] text-[#B45309]'
                                  }`}
                                >
                                  {traitSpec.label}
                                </span>
                              )}
                            </div>
                            <div className="text-xs text-[#64748B]">
                              {emp.roleLabel} · Estação #{emp.deskIndex + 1} (PC Nv.{desk?.pcTier || 1})
                            </div>
                          </div>
                        </div>
                        <div className="text-right font-mono-num">
                          <div className="text-xs font-extrabold text-[#16A34A]">
                            {output.toFixed(1)} pts/s
                          </div>
                          <div className="text-[11px] text-[#64748B]">
                            ${emp.monthlySalary.toLocaleString('pt-BR')}/mês
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold text-[#64748B] w-20">
                          Alocação:
                        </span>
                        <select
                          disabled={megaActive}
                          value={emp.assignment}
                          onChange={(e) => onSetEmployeeAssignment(emp.id, e.target.value)}
                          className="flex-1 px-2.5 py-1 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-xs font-semibold text-[#111827] focus:outline-none disabled:opacity-60"
                        >
                          {megaActive ? (
                            <option value={emp.assignment}>100% no Megaprojeto Estatal</option>
                          ) : (
                            <>
                              <option value="auto">Automático (Todos os projetos)</option>
                              {state.activeContracts.map((c) => (
                                <option key={c.id} value={c.id}>
                                  Focar: {c.offer.title} (+12%)
                                </option>
                              ))}
                              <option value="refactor">Limpar Dívida Técnica</option>
                              {(state.saasTier > 0 ||
                                Object.values(state.ownProducts || {}).some(
                                  (p) => p.level > 0 || p.buildingLevel !== null,
                                )) && (
                                <option value="saas">Construir Produtos Próprios (+Ritmo)</option>
                              )}
                            </>
                          )}
                        </select>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold text-[#64748B] w-20">
                          Energia {Math.round(emp.energy)}%
                        </span>
                        <div className="flex-1 h-1.5 rounded-full bg-[#EEF2F6] overflow-hidden">
                          <div
                            className={`h-full ${
                              emp.energy < 25
                                ? 'bg-[#DC2626]'
                                : emp.energy < 55
                                ? 'bg-[#F59E0B]'
                                : 'bg-[#22C55E]'
                            }`}
                            style={{ width: `${Math.round(emp.energy)}%` }}
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-1.5 border-t border-[#F1F5F9]">
                        <button
                          onClick={() => onFollowEmployee(emp.deskIndex)}
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-[#475569] hover:text-[#111827] cursor-pointer"
                        >
                          <Camera className="w-3.5 h-3.5" /> Focar 3D
                        </button>
                        {emp.roleId !== 'architect' && (
                          <button
                            onClick={() => onPromote(emp.id)}
                            className="px-3 py-1 rounded-xl text-[11px] font-bold bg-[#111827] hover:bg-[#1E293B] text-white cursor-pointer"
                          >
                            Promover Cargo
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'team' && activeSub === 'hire' && (
            <div className="space-y-5">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Processo Seletivo & Negociação Salarial
                  </span>
                  <button
                    disabled={state.cash < 200}
                    onClick={onRefreshCandidates}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F1F5F9] hover:bg-[#E2E8F0] text-xs font-bold text-[#334155] cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" /> Novos Candidatos ($200)
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {state.candidates.map((cand) => {
                    const trait = EMPLOYEE_TRAITS[cand.trait];
                    const hasSpace = state.desks.some((d) => !d.employeeId);
                    const levelOk = state.level >= cand.minLevel;
                    const cashOk = state.cash >= cand.hireCost;
                    const canHire = hasSpace && levelOk && cashOk;
                    const deskArg = selectedDeskIndex !== null ? selectedDeskIndex : undefined;

                    return (
                      <div
                        key={cand.id}
                        className="p-4 rounded-2xl border border-[#E2E8F0] bg-white flex flex-col justify-between gap-2.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="flex flex-wrap items-center gap-1.5 mb-1">
                              <span className="text-sm font-bold text-[#111827]">{cand.name}</span>
                              <span className="px-2 py-0.5 rounded bg-[#F1F5F9] text-[10px] font-bold text-[#334155]">
                                {cand.roleLabel} · {cand.specialty}
                              </span>
                              {!levelOk && (
                                <span className="px-1.5 py-0.5 rounded bg-[#FEF3C7] text-[10px] font-bold text-[#B45309]">
                                  Nv.{cand.minLevel}
                                </span>
                              )}
                            </div>
                            <div
                              className={`inline-block text-[11px] font-bold ${
                                trait.positive ? 'text-[#15803D]' : 'text-[#B45309]'
                              }`}
                            >
                              Traço: {trait.label} — <span className="font-normal text-[#64748B]">{trait.description}</span>
                            </div>
                          </div>
                          <div className="text-right font-mono-num shrink-0">
                            <div className="text-xs font-extrabold text-[#16A34A]">
                              +{cand.baseOutput} pts/s
                            </div>
                            <div className="text-[11px] text-[#64748B]">
                              Base ${cand.baseSalary.toLocaleString('pt-BR')}/mês
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-1.5 pt-2 border-t border-[#F1F5F9]">
                          <button
                            disabled={!canHire}
                            onClick={() => onRecruitCandidate(cand.id, 'lean', deskArg)}
                            className={`py-1.5 px-2 rounded-xl text-[10px] font-bold ${
                              canHire
                                ? 'bg-[#FEF3C7] hover:bg-[#FDE68A] text-[#92400E] cursor-pointer'
                                : 'bg-[#F1F5F9] text-[#94A3B8] cursor-not-allowed'
                            }`}
                            title="65% chance de aceitar com -15% salário"
                          >
                            Enxuta -15% (65%)
                          </button>
                          <button
                            disabled={!canHire}
                            onClick={() => onRecruitCandidate(cand.id, 'standard', deskArg)}
                            className={`py-1.5 px-2 rounded-xl text-[10px] font-bold ${
                              canHire
                                ? 'bg-[#111827] hover:bg-[#1E293B] text-white cursor-pointer'
                                : 'bg-[#F1F5F9] text-[#94A3B8] cursor-not-allowed'
                            }`}
                          >
                            Padrão (${cand.hireCost.toLocaleString('pt-BR')})
                          </button>
                          <button
                            disabled={!canHire}
                            onClick={() => onRecruitCandidate(cand.id, 'premium', deskArg)}
                            className={`py-1.5 px-2 rounded-xl text-[10px] font-bold ${
                              canHire
                                ? 'bg-[#DCFCE7] hover:bg-[#BBF7D0] text-[#15803D] cursor-pointer'
                                : 'bg-[#F1F5F9] text-[#94A3B8] cursor-not-allowed'
                            }`}
                            title="Aceite garantido + bônus de moral"
                          >
                            Premium +12%
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-[#E2E8F0]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Freelancers Temporários (Sem Mesa / Sem Folha Mensal)
                  </span>
                  <select
                    value={freelancerTarget}
                    onChange={(e) => setFreelancerTarget(e.target.value)}
                    className="px-2.5 py-1 rounded-lg border border-[#CBD5E1] bg-white text-xs font-semibold text-[#111827]"
                  >
                    <option value="auto">Alocar em: Todos Projetos</option>
                    {state.activeContracts.map((c) => (
                      <option key={c.id} value={c.id}>
                        Alocar em: {c.offer.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {FREELANCER_OFFERS.map((fl) => {
                    const ok = state.level >= fl.minLevel && state.cash >= fl.cost && state.freelancers.length < 2;
                    return (
                      <div
                        key={fl.id}
                        className="p-3.5 rounded-2xl border border-[#E2E8F0] bg-[#FAFBFD] flex flex-col justify-between gap-2"
                      >
                        <div>
                          <div className="text-xs font-bold text-[#111827]">{fl.title}</div>
                          <div className="text-[11px] text-[#64748B]">
                            +{fl.outputPerSec} pts/s ({fl.specialty}) · {fl.durationDays} dias
                          </div>
                        </div>
                        <button
                          disabled={!ok}
                          onClick={() => onHireFreelancer(fl.id, freelancerTarget)}
                          className={`w-full py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 ${
                            ok
                              ? 'bg-[#0284C7] hover:bg-[#0369A1] text-white cursor-pointer'
                              : 'bg-[#E2E8F0] text-[#94A3B8] cursor-not-allowed'
                          }`}
                        >
                          <UserPlus className="w-3.5 h-3.5" />
                          Contratar ${fl.cost.toLocaleString('pt-BR')}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'team' && activeSub === 'benefits' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold uppercase text-[#64748B]">
                    Proteção Contra Headhunters
                  </div>
                  <div className="text-sm font-bold text-[#111827]">
                    Retenção Ativa: {Math.round(benBonuses.poachProtection * 100)}% menos assédio · +
                    {Math.round(benBonuses.speedBonus * 100)}% produtividade
                  </div>
                </div>
                <HeartHandshake className="w-6 h-6 text-[#16A34A]" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {BENEFITS_CATALOG.map((ben) => {
                  const active = state.benefits.includes(ben.id);
                  return (
                    <div
                      key={ben.id}
                      className={`p-4 rounded-2xl border flex flex-col justify-between gap-3 ${
                        active ? 'border-[#86EFAC] bg-[#F0FDF4]' : 'border-[#E2E8F0] bg-white'
                      }`}
                    >
                      <div>
                        <div className="text-sm font-bold text-[#111827]">{ben.name}</div>
                        <p className="text-xs text-[#64748B] mt-1">{ben.description}</p>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-[#F1F5F9] text-xs">
                        <span className="font-mono-num font-semibold text-[#475569]">
                          {ben.profitShareRate
                            ? '8% do Lucro/mês'
                            : `$${ben.costPerDevMonthly}/dev/mês`}
                        </span>
                        <button
                          onClick={() => onToggleBenefit(ben.id)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                            active
                              ? 'bg-[#16A34A] text-white'
                              : 'bg-[#111827] text-white hover:bg-[#1E293B]'
                          }`}
                        >
                          {active ? 'Ativo' : 'Ativar'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ================= TAB 3: HARDWARE, MAINTENANCE, SERVERS, SECURITY & FURNITURE ================= */}
          {activeTab === 'hardware' && activeSub === 'main' && (
            <div className="space-y-5">
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#64748B] flex items-center gap-1.5">
                    <Bot className="w-4 h-4 text-[#16A34A]" />
                    Serviços de Inteligência Artificial na Produção
                  </h3>
                  <span className="text-xs font-mono-num text-[#475569]">
                    Mensalidade ativa: <strong>${monthlyAi.toLocaleString('pt-BR')}/mês</strong>
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {AI_TIERS.filter((a) => a.tier > 0).map((ai) => {
                    const isCurrent = state.aiTier === ai.tier && state.aiActive;
                    const alreadyOwned = state.aiTier >= ai.tier;
                    const techOk = !ai.requiredTechId || state.unlockedTechs.includes(ai.requiredTechId);
                    const levelOk = state.level >= ai.minLevel;
                    const cost = alreadyOwned ? 0 : ai.setupCost;
                    const canBuy = techOk && levelOk && state.cash >= cost && !isCurrent;

                    return (
                      <div
                        key={ai.tier}
                        className={`p-4 rounded-2xl border flex flex-col justify-between gap-2.5 ${
                          isCurrent ? 'border-[#8FE32E] bg-[#F7FEE7]' : 'border-[#E2E8F0] bg-white'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-bold text-[#111827]">{ai.name}</span>
                              {isCurrent && (
                                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#8FE32E] text-[#111827]">
                                  Ativo
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-[#64748B] mt-0.5">{ai.subtitle}</p>
                            <div className="text-[11px] text-[#0369A1] font-semibold mt-0.5">
                              Consome {ai.serverDemand} cap. servidor
                            </div>
                          </div>
                          <div className="text-right font-mono-num shrink-0">
                            <div className="text-xs font-bold text-[#16A34A]">
                              +{Math.round(ai.speedBonus * 100)}% veloc.
                            </div>
                            <div className="text-[11px] text-[#0284C7]">
                              -{Math.round(ai.bugReduction * 100)}% bugs
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-[#F1F5F9] text-xs">
                          <div className="font-mono-num text-[#475569]">
                            {alreadyOwned
                              ? `Mensal: $${ai.monthlyCost.toLocaleString('pt-BR')}/mês`
                              : `Ativação: $${ai.setupCost.toLocaleString('pt-BR')} · $${ai.monthlyCost.toLocaleString('pt-BR')}/mês`}
                          </div>
                          {isCurrent ? (
                            <button
                              onClick={() => onSetAiService(0)}
                              className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#E2E8F0] hover:bg-[#CBD5E1] text-[#334155] cursor-pointer"
                            >
                              Pausar IA
                            </button>
                          ) : (
                            <button
                              disabled={!canBuy}
                              onClick={() => onSetAiService(ai.tier)}
                              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold ${
                                canBuy
                                  ? 'bg-[#111827] hover:bg-[#1E293B] text-white cursor-pointer'
                                  : 'bg-[#F1F5F9] text-[#94A3B8] cursor-not-allowed'
                              }`}
                            >
                              {!levelOk
                                ? `Nv.${ai.minLevel}`
                                : !techOk
                                ? 'Requer Tech'
                                : alreadyOwned
                                ? 'Ativar'
                                : `Contratar $${cost.toLocaleString('pt-BR')}`}
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#64748B] flex items-center gap-1.5">
                    <Monitor className="w-4 h-4 text-[#2563EB]" />
                    Computadores & Manutenção Preventiva
                  </h3>
                  <button
                    onClick={onMaintainAllDesks}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-xl bg-[#F1F5F9] hover:bg-[#E2E8F0] text-xs font-bold text-[#111827] cursor-pointer"
                  >
                    <Wrench className="w-3.5 h-3.5" /> Revisão Geral
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                  {state.desks.map((desk) => {
                    const emp = state.employees.find((e) => e.id === desk.employeeId);
                    const curPc = PC_TIERS.find((p) => p.tier === desk.pcTier) || PC_TIERS[0];
                    const nextPc = PC_TIERS.find((p) => p.tier === desk.pcTier + 1);
                    const techOk =
                      !nextPc?.requiredTechId || state.unlockedTechs.includes(nextPc.requiredTechId);
                    const levelOk = !nextPc || state.level >= nextPc.minLevel;
                    const cashOk = !nextPc || state.cash >= nextPc.cost;
                    const canUp = !!nextPc && techOk && levelOk && cashOk;
                    const isSelected = selectedDeskIndex === desk.index;
                    const needsMaint = desk.health < 85;
                    const maintCost = Math.round(160 * desk.pcTier * ((100 - desk.health) / 100) + 60);

                    return (
                      <div
                        key={desk.index}
                        className={`p-3.5 rounded-2xl border flex flex-col justify-between gap-2 ${
                          isSelected ? 'border-[#111827] bg-[#F8FAFC]' : 'border-[#E2E8F0] bg-white'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-[#111827]">
                              Estação #{desk.index + 1}
                            </span>
                            <span className="text-[11px] font-mono-num font-bold text-[#16A34A]">
                              {curPc.speedMultiplier}x
                            </span>
                          </div>
                          <div className="text-[11px] text-[#64748B] truncate">
                            {emp ? `${emp.name} (${emp.specialty})` : 'Mesa Vazia'}
                          </div>
                          <div className="text-xs font-semibold text-[#334155] mt-1">
                            {curPc.name}
                          </div>
                          <div className="mt-2 flex items-center gap-1.5">
                            <span className="text-[10px] font-bold text-[#64748B]">
                              Saúde {Math.round(desk.health)}%
                            </span>
                            <div className="flex-1 h-1.5 rounded-full bg-[#EEF2F6] overflow-hidden">
                              <div
                                className={`h-full ${
                                  desk.health < 35
                                    ? 'bg-[#DC2626]'
                                    : desk.health < 65
                                    ? 'bg-[#F59E0B]'
                                    : 'bg-[#22C55E]'
                                }`}
                                style={{ width: `${Math.round(desk.health)}%` }}
                              />
                            </div>
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          {needsMaint && (
                            <button
                              disabled={state.cash < maintCost}
                              onClick={() => onMaintainDesk(desk.index)}
                              className="w-full py-1.5 px-2 rounded-xl text-[10px] font-bold bg-[#FEF3C7] hover:bg-[#FDE68A] text-[#92400E] cursor-pointer"
                            >
                              Reparar PC (${maintCost})
                            </button>
                          )}
                          {nextPc ? (
                            <button
                              disabled={!canUp}
                              onClick={() => onUpgradeDeskPc(desk.index)}
                              className={`w-full py-2 px-2.5 rounded-xl text-[11px] font-bold ${
                                canUp
                                  ? 'bg-[#111827] hover:bg-[#1E293B] text-white cursor-pointer'
                                  : 'bg-[#F1F5F9] text-[#94A3B8] cursor-not-allowed'
                              }`}
                            >
                              {!levelOk
                                ? `Nv.${nextPc.minLevel} necessário`
                                : !techOk
                                ? 'Requer Tecnologia'
                                : `${nextPc.name.split(' ')[0]} · $${nextPc.cost.toLocaleString('pt-BR')}`}
                            </button>
                          ) : (
                            <div className="w-full py-1.5 text-center rounded-xl text-[11px] font-bold bg-[#F0FDF4] text-[#16A34A]">
                              Hardware Máximo
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'hardware' && activeSub === 'infra' && (
            <div className="space-y-5">
              <div className="space-y-2.5">
                <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-bold uppercase text-[#64748B] flex items-center gap-1.5">
                      <Server className="w-4 h-4 text-[#0284C7]" />
                      Capacidade de Servidores & SLA
                    </div>
                    <div className="text-sm font-bold text-[#111827] mt-0.5">
                      Capacidade: {serverMetrics.capacity} unid. · Demanda: {serverMetrics.demand} unid. ·{' '}
                      <span className={serverMetrics.slaPercent < 100 ? 'text-[#DC2626]' : 'text-[#16A34A]'}>
                        SLA {serverMetrics.slaPercent}%
                      </span>
                    </div>
                  </div>
                  <div className="text-xs font-mono-num text-[#475569]">
                    Manutenção Racks: <strong>${state.serverMonthlyUpkeep.toLocaleString('pt-BR')}/mês</strong>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {SERVER_RACK_PACKS.map((pack) => {
                    const ok = state.officeTier >= pack.minOfficeTier && state.cash >= pack.cost;
                    return (
                      <div
                        key={pack.id}
                        className="p-4 rounded-2xl border border-[#E2E8F0] bg-white flex flex-col justify-between gap-2.5"
                      >
                        <div>
                          <div className="text-sm font-bold text-[#111827]">{pack.name}</div>
                          <div className="text-xs text-[#64748B]">
                            Sede Tier {pack.minOfficeTier}+ · +${pack.monthlyCost}/mês
                          </div>
                        </div>
                        <button
                          disabled={!ok}
                          onClick={() => onBuyServerCapacity(pack.id)}
                          className={`w-full py-2 rounded-xl text-xs font-bold ${
                            ok
                              ? 'bg-[#111827] hover:bg-[#1E293B] text-white cursor-pointer'
                              : 'bg-[#F1F5F9] text-[#94A3B8] cursor-not-allowed'
                          }`}
                        >
                          Instalar · ${pack.cost.toLocaleString('pt-BR')}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-[#E2E8F0]">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#64748B] flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#16A34A]" />
                    Cibersegurança & Certificação LGPD ({state.securityLevel}/100)
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                      lgpdCertified ? 'bg-[#DCFCE7] text-[#15803D]' : 'bg-[#FEF2F2] text-[#B91C1C]'
                    }`}
                  >
                    {lgpdCertified ? 'LGPD & ISO-27001 Ativo' : 'Sem Certificação LGPD'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {SECURITY_UPGRADES.map((sec) => {
                    const owned = state.securityUpgrades.includes(sec.id);
                    const ok = !owned && state.level >= sec.minLevel && state.cash >= sec.cost;
                    return (
                      <div
                        key={sec.id}
                        className={`p-4 rounded-2xl border flex flex-col justify-between gap-2.5 ${
                          owned ? 'border-[#86EFAC] bg-[#F0FDF4]' : 'border-[#E2E8F0] bg-white'
                        }`}
                      >
                        <div>
                          <div className="text-sm font-bold text-[#111827]">{sec.name}</div>
                          <p className="text-xs text-[#64748B] mt-1">{sec.description}</p>
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t border-[#F1F5F9] text-xs">
                          <span className="font-mono-num text-[#475569]">+${sec.monthlyCost}/mês</span>
                          {owned ? (
                            <span className="font-bold text-[#16A34A] flex items-center gap-1">
                              <Check className="w-3.5 h-3.5" /> Ativo
                            </span>
                          ) : (
                            <button
                              disabled={!ok}
                              onClick={() => onBuySecurityUpgrade(sec.id)}
                              className={`px-3 py-1.5 rounded-xl font-bold text-xs ${
                                ok
                                  ? 'bg-[#111827] hover:bg-[#1E293B] text-white cursor-pointer'
                                  : 'bg-[#F1F5F9] text-[#94A3B8] cursor-not-allowed'
                              }`}
                            >
                              {state.level < sec.minLevel
                                ? `Nv.${sec.minLevel}`
                                : `$${sec.cost.toLocaleString('pt-BR')}`}
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'hardware' && activeSub === 'furniture' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {FURNITURE_CATALOG.map((item) => {
                const owned = state.furniture.includes(item.id);
                const tierOk = state.officeTier >= item.minOfficeTier;
                const canBuy = !owned && tierOk && state.cash >= item.cost;

                return (
                  <div
                    key={item.id}
                    className={`p-4 rounded-2xl border flex flex-col justify-between gap-2.5 ${
                      owned ? 'border-[#86EFAC] bg-[#F0FDF4]' : 'border-[#E2E8F0] bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <Armchair className="w-4 h-4 text-[#475569]" />
                          <span className="text-sm font-bold text-[#111827]">{item.name}</span>
                        </div>
                        <p className="text-xs text-[#64748B] mt-1">{item.description}</p>
                      </div>
                      <span className="text-[11px] font-bold text-[#0284C7] shrink-0">
                        {item.effectLabel}
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-[#F1F5F9] text-xs">
                      <span className="text-[#64748B]">Sede Tier {item.minOfficeTier}+</span>
                      {owned ? (
                        <span className="font-bold text-[#16A34A] flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" /> Instalado em 3D
                        </span>
                      ) : (
                        <button
                          disabled={!canBuy}
                          onClick={() => onBuyFurniture(item.id)}
                          className={`px-3.5 py-1.5 rounded-xl font-bold text-xs ${
                            canBuy
                              ? 'bg-[#111827] hover:bg-[#1E293B] text-white cursor-pointer'
                              : 'bg-[#F1F5F9] text-[#94A3B8] cursor-not-allowed'
                          }`}
                        >
                          {!tierOk
                            ? `Requer Sede ${item.minOfficeTier}`
                            : `Comprar $${item.cost.toLocaleString('pt-BR')}`}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* ================= TAB 4: BANK, INVESTORS, IPO & DRE ================= */}
          {activeTab === 'bank' && activeSub === 'main' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                  <div className="text-[11px] font-semibold uppercase text-[#64748B]">
                    Score de Crédito
                  </div>
                  <div className="text-lg font-extrabold font-mono-num text-[#111827]">
                    {state.creditScore} / 950{' '}
                    <span className="text-xs font-bold text-[#16A34A]">
                      {state.creditScore >= 780 ? '(-15% juros)' : ''}
                    </span>
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                  <div className="text-[11px] font-semibold uppercase text-[#64748B]">
                    Ciclo Macroeconômico
                  </div>
                  <div className="text-sm font-extrabold text-[#111827] mt-0.5">
                    {state.economyPhase === 'expansao'
                      ? 'Expansão (-22% juros, +18% contratos)'
                      : state.economyPhase === 'recessao'
                      ? 'Recessão (+38% juros, -18% contratos)'
                      : 'Estável (Juros padrão)'}
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                  <div className="text-[11px] font-semibold uppercase text-[#64748B]">
                    Parcelas Bancárias
                  </div>
                  <div className="text-lg font-extrabold text-[#DC2626] font-mono-num">
                    ${monthlyLoan.toLocaleString('pt-BR')}/mês
                  </div>
                </div>
              </div>

              {/* Reserva de Emergência Corporativa */}
              <div className="p-4 rounded-2xl border border-[#86EFAC] bg-[#F0FDF4] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#16A34A] text-white flex items-center justify-center shrink-0">
                    <PiggyBank className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold uppercase text-[#15803D]">
                      Reserva de Emergência · +2,5%/mês até $500k (+1%/mês acima)
                    </div>
                    <div className="text-xl font-extrabold font-mono-num text-[#111827]">
                      ${Math.round(state.emergencyReserve).toLocaleString('pt-BR')}
                    </div>
                    <div className="text-[11px] text-[#166534]">
                      Cobre automaticamente glosas de auditoria surpresa, multas antitruste e saldo negativo mensal.
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {(state.cash >= 1000000
                    ? [10000, 100000, 1000000, 5000000]
                    : [2500, 25000, 100000, 500000]
                  ).map((amt) => (
                    <button
                      key={amt}
                      disabled={state.cash < amt}
                      onClick={() => onDepositReserve(amt)}
                      className={`px-2.5 py-1.5 rounded-xl text-xs font-bold font-mono-num ${
                        state.cash >= amt
                          ? 'bg-[#111827] hover:bg-[#1E293B] text-white cursor-pointer'
                          : 'bg-[#E2E8F0] text-[#94A3B8] cursor-not-allowed'
                      }`}
                    >
                      +${amt.toLocaleString('pt-BR')}
                    </button>
                  ))}
                  {state.emergencyReserve > 0 && (
                    <button
                      onClick={() => onWithdrawReserve(state.emergencyReserve)}
                      className="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-white border border-[#86EFAC] hover:bg-[#DCFCE7] text-[#15803D] cursor-pointer"
                    >
                      Resgatar Tudo
                    </button>
                  )}
                </div>
              </div>

              {state.activeLoans.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {state.activeLoans.map((loan) => {
                    const payoff = Math.round(loan.remainingBalance * 0.92);
                    const canPayoff = state.cash >= payoff;
                    return (
                      <div
                        key={loan.id}
                        className="p-4 rounded-2xl border border-[#FECACA] bg-[#FEF2F2] flex items-center justify-between gap-3"
                      >
                        <div>
                          <div className="text-sm font-bold text-[#111827]">{loan.name}</div>
                          <div className="text-xs text-[#64748B] font-mono-num">
                            Restante: ${loan.remainingBalance.toLocaleString('pt-BR')} ·{' '}
                            {loan.installmentsLeft}x de ${loan.monthlyPayment.toLocaleString('pt-BR')}
                          </div>
                        </div>
                        <button
                          disabled={!canPayoff}
                          onClick={() => onPayOffLoan(loan.id)}
                          className={`px-3 py-2 rounded-xl text-xs font-bold shrink-0 ${
                            canPayoff
                              ? 'bg-[#111827] hover:bg-[#1E293B] text-white cursor-pointer'
                              : 'bg-[#E2E8F0] text-[#94A3B8] cursor-not-allowed'
                          }`}
                        >
                          Quitar ${payoff.toLocaleString('pt-BR')}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]">
                <span className="font-bold uppercase tracking-wider text-[#64748B]">
                  Linhas de Crédito Bancário (Proporcionais ao Valor da Empresa)
                </span>
                <span className="font-mono-num font-semibold text-[#111827]">
                  Valuation Base: ${valuation.toLocaleString('pt-BR')}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {computeDynamicLoanOffers(state).map((offer) => {
                  let discount =
                    ecoIntMult * ((state.livingEconomy?.interestRatePct || 10.5) / 10.5);
                  if (state.unlockedTechs.includes('prime_credit')) discount *= 0.7;
                  if (state.creditScore >= 780) discount *= 0.85;
                  const rate = offer.interestRate * discount;
                  const total = Math.round(offer.principal * (1 + rate));
                  const perMonth = Math.ceil(total / offer.installments);
                  const levelOk = state.level >= offer.minLevel;
                  const scoreOk = state.creditScore >= offer.minCreditScore;
                  const canBorrow =
                    levelOk && scoreOk && state.loanLockMonths === 0 && state.activeLoans.length < 2;

                  return (
                    <div
                      key={offer.id}
                      className="p-4 rounded-2xl border border-[#E2E8F0] bg-white flex flex-col justify-between gap-2.5"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="text-[11px] font-semibold text-[#64748B]">
                            {offer.bankName} · Score {offer.minCreditScore}+
                          </div>
                          <div className="text-sm font-bold text-[#111827]">{offer.name}</div>
                        </div>
                        <div className="text-right font-mono-num">
                          <div className="text-base font-extrabold text-[#16A34A]">
                            +${offer.principal.toLocaleString('pt-BR')}
                          </div>
                          <div className="text-[11px] text-[#64748B]">
                            Juros {(rate * 100).toFixed(1)}%
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-[#F1F5F9] text-xs">
                        <span className="font-mono-num text-[#475569]">
                          {offer.installments}x de ${perMonth.toLocaleString('pt-BR')}/mês
                        </span>
                        <button
                          disabled={!canBorrow}
                          onClick={() => onTakeLoan(offer.id)}
                          className={`px-3.5 py-1.5 rounded-xl font-bold text-xs ${
                            canBorrow
                              ? 'bg-[#111827] hover:bg-[#1E293B] text-white cursor-pointer'
                              : 'bg-[#F1F5F9] text-[#94A3B8] cursor-not-allowed'
                          }`}
                        >
                          {!levelOk
                            ? `Nv.${offer.minLevel}`
                            : !scoreOk
                            ? `Score ${offer.minCreditScore}`
                            : state.activeLoans.length >= 2
                            ? 'Limite 2/2'
                            : 'Contratar Crédito'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'bank' && activeSub === 'investors' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-bold uppercase text-[#64748B]">
                    Estrutura Societária & Dividendos
                  </div>
                  <div className="text-sm font-bold text-[#111827] mt-0.5">
                    Seu Equity: <strong>{100 - state.equitySold}%</strong> · Investidores:{' '}
                    <strong>{state.equitySold}%</strong> (recebem {state.equitySold}% do lucro mensal)
                  </div>
                </div>
                {state.equitySold > 0 && (
                  <button
                    onClick={onBuybackEquity}
                    className="px-3.5 py-2 rounded-xl bg-[#111827] hover:bg-[#1E293B] text-white text-xs font-bold cursor-pointer"
                  >
                    Recomprar {Math.min(5, state.equitySold)}% Equity
                  </button>
                )}
              </div>

              {state.activeInvestorGoal && (
                <div className="p-3.5 rounded-2xl bg-[#FEF3C7] border border-[#FCD34D] flex items-center justify-between">
                  <div>
                    <div className="text-xs font-extrabold text-[#92400E]">
                      Meta Ativa · {state.activeInvestorGoal.roundName}
                    </div>
                    <div className="text-xs text-[#78350F]">
                      Faturar ${state.activeInvestorGoal.targetMonthlyRevenue.toLocaleString('pt-BR')}/mês (restam{' '}
                      {state.activeInvestorGoal.monthsLeft} meses)
                    </div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {INVESTOR_ROUNDS.map((round) => {
                  const done = state.completedFundingRounds.includes(round.id);
                  const ok =
                    !done &&
                    !state.activeInvestorGoal &&
                    state.level >= round.minLevel &&
                    state.equitySold + round.equityPercent <= 65;

                  return (
                    <div
                      key={round.id}
                      className={`p-4 rounded-2xl border flex flex-col justify-between gap-2.5 ${
                        done ? 'border-[#86EFAC] bg-[#F0FDF4]' : 'border-[#E2E8F0] bg-white'
                      }`}
                    >
                      <div>
                        <div className="text-[11px] font-semibold text-[#64748B]">
                          {round.investorName} · -{round.equityPercent}% Equity
                        </div>
                        <div className="text-sm font-bold text-[#111827]">{round.name}</div>
                        <p className="text-[11px] text-[#64748B] mt-1">{round.goalDescription}</p>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-[#F1F5F9]">
                        <span className="text-sm font-extrabold font-mono-num text-[#16A34A]">
                          +${round.cashRaised.toLocaleString('pt-BR')}
                        </span>
                        {done ? (
                          <span className="text-xs font-bold text-[#16A34A]">Captada</span>
                        ) : (
                          <button
                            disabled={!ok}
                            onClick={() => onRaiseFundingRound(round.id)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                              ok
                                ? 'bg-[#111827] hover:bg-[#1E293B] text-white cursor-pointer'
                                : 'bg-[#F1F5F9] text-[#94A3B8] cursor-not-allowed'
                            }`}
                          >
                            {state.level < round.minLevel ? `Nv.${round.minLevel}` : 'Captar'}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* IPO Card */}
              <div className="p-4 rounded-2xl border border-[#DCE3EC] bg-[#111827] text-white flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-bold uppercase text-[#8FE32E]">
                    Bolsa de Valores · Abertura de Capital (IPO)
                  </div>
                  {state.ipoDone ? (
                    <div className="text-sm font-bold mt-0.5 font-mono-num">
                      Ticker {state.companyName.slice(0, 4)}3 · Ação: ${state.stockPrice.toFixed(2)} ·
                      Market Cap: ${Math.round(state.stockPrice * state.sharesOutstanding).toLocaleString('pt-BR')}
                    </div>
                  ) : (
                    <div className="text-xs text-[#CBD5E1] mt-0.5">
                      Requer Nível 8+, LGPD ativa e Valuation $380.000+ (Atual: ${valuation.toLocaleString('pt-BR')})
                    </div>
                  )}
                </div>
                {!state.ipoDone && (
                  <button
                    disabled={state.level < 8 || !lgpdCertified || valuation < 380000}
                    onClick={onLaunchIpo}
                    className={`px-4 py-2 rounded-xl text-xs font-extrabold ${
                      state.level >= 8 && lgpdCertified && valuation >= 380000
                        ? 'bg-[#8FE32E] hover:bg-[#7AD41A] text-[#111827] cursor-pointer'
                        : 'bg-[#334155] text-[#94A3B8] cursor-not-allowed'
                    }`}
                  >
                    Realizar IPO (+${Math.round(valuation * 0.42).toLocaleString('pt-BR')})
                  </button>
                )}
              </div>
            </div>
          )}

          {activeTab === 'bank' && activeSub === 'dre' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl border border-[#E2E8F0] bg-[#FAFBFD]">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#64748B] flex items-center gap-1.5">
                    <BarChart3 className="w-4 h-4 text-[#16A34A]" />
                    Lucro Líquido Mensal (Últimos Meses)
                  </span>
                  <span className="text-xs font-mono-num text-[#475569]">
                    Receita total acumulada:{' '}
                    <strong className="text-[#16A34A]">
                      ${state.stats.totalRevenue.toLocaleString('pt-BR')}
                    </strong>
                  </span>
                </div>
                {state.financialHistory.length === 0 ? (
                  <div className="py-8 text-center text-xs text-[#64748B]">
                    O primeiro relatório DRE será gerado ao concluir o Mês 1 (Dia 15).
                  </div>
                ) : (
                  <div className="flex items-end gap-3 h-32 pt-4">
                    {state.financialHistory.map((rep) => {
                      const maxVal = Math.max(
                        1000,
                        ...state.financialHistory.map((r) => Math.abs(r.netProfit)),
                      );
                      const pct = Math.max(10, Math.round((Math.abs(rep.netProfit) / maxVal) * 100));
                      const positive = rep.netProfit >= 0;
                      return (
                        <div key={rep.month} className="flex-1 flex flex-col items-center gap-1">
                          <span className="text-[10px] font-mono-num font-bold text-[#334155]">
                            {positive ? '+' : '-'}${Math.abs(rep.netProfit).toLocaleString('pt-BR')}
                          </span>
                          <div className="w-full h-20 flex items-end justify-center">
                            <div
                              className={`w-full max-w-[44px] rounded-t-lg ${
                                positive ? 'bg-[#8FE32E]' : 'bg-[#F87171]'
                              }`}
                              style={{ height: `${pct}%` }}
                            />
                          </div>
                          <span className="text-[10px] font-bold text-[#64748B]">Mês {rep.month}</span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {state.financialHistory.length > 0 && (
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left font-mono-num">
                    <thead className="text-[10px] uppercase text-[#64748B] border-b border-[#E2E8F0]">
                      <tr>
                        <th className="py-2">Mês</th>
                        <th className="py-2">Contratos</th>
                        <th className="py-2">Prod./Sust.</th>
                        <th className="py-2">Salários</th>
                        <th className="py-2">Infra/IA</th>
                        <th className="py-2">RH/Filiais</th>
                        <th className="py-2">Divid./Imp.</th>
                        <th className="py-2 text-right">Resultado</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F1F5F9]">
                      {[...state.financialHistory].reverse().map((r) => (
                        <tr key={r.month}>
                          <td className="py-2 font-bold">Mês {r.month}</td>
                          <td className="py-2 text-[#16A34A]">+${r.contractRevenue.toLocaleString('pt-BR')}</td>
                          <td className="py-2 text-[#0284C7]">
                            +${(r.saasRevenue + (r.sustentationRevenue || 0) + (r.reserveYield || 0)).toLocaleString('pt-BR')}
                          </td>
                          <td className="py-2 text-[#DC2626]">-${r.salaries.toLocaleString('pt-BR')}</td>
                          <td className="py-2 text-[#DC2626]">-${r.aiAndServerCosts.toLocaleString('pt-BR')}</td>
                          <td className="py-2 text-[#DC2626]">-${(r.benefitsAndBranches || 0).toLocaleString('pt-BR')}</td>
                          <td className="py-2 text-[#DC2626]">-${(r.taxes + (r.dividendsPaid || 0)).toLocaleString('pt-BR')}</td>
                          <td
                            className={`py-2 text-right font-bold ${
                              r.netProfit >= 0 ? 'text-[#16A34A]' : 'text-[#DC2626]'
                            }`}
                          >
                            {r.netProfit >= 0 ? '+' : '-'}${Math.abs(r.netProfit).toLocaleString('pt-BR')}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* ================= TAB 5: TECH, BRANCHES, GOALS, RANKING & CUSTOMIZATION ================= */}
          {activeTab === 'tech' && activeSub === 'main' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl border border-[#DCE3EC] bg-[#F8FAFC] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#111827] text-[#8FE32E] flex items-center justify-center shrink-0">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                      Sede Atual: {currentOffice.name} (Tier {currentOffice.tier}/{OFFICE_TIERS.length})
                    </div>
                    <div className="text-sm font-bold text-[#111827]">
                      {nextOffice
                        ? `Próxima Expansão: ${nextOffice.name} (${nextOffice.maxDesks} estações)`
                        : 'Sede Enterprise no nível máximo!'}
                    </div>
                    {nextOffice && (
                      <div className="text-xs text-[#64748B] mt-0.5">
                        Inclui: {nextOffice.features.join(' · ')}
                      </div>
                    )}
                  </div>
                </div>

                {nextOffice && (
                  <button
                    disabled={state.level < nextOffice.minLevel || state.cash < nextOffice.upgradeCost}
                    onClick={onUpgradeOffice}
                    className={`px-4 py-2.5 rounded-xl text-xs font-bold shrink-0 ${
                      state.level >= nextOffice.minLevel && state.cash >= nextOffice.upgradeCost
                        ? 'bg-[#16A34A] hover:bg-[#15803D] text-white cursor-pointer'
                        : 'bg-[#E2E8F0] text-[#94A3B8] cursor-not-allowed'
                    }`}
                  >
                    {state.level < nextOffice.minLevel
                      ? `Requer Nv.${nextOffice.minLevel}`
                      : `Expandir · $${nextOffice.upgradeCost.toLocaleString('pt-BR')}`}
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {TECH_TREE.map((tech) => {
                  const unlocked = state.unlockedTechs.includes(tech.id);
                  const reqsMet =
                    !tech.requires || tech.requires.every((r) => state.unlockedTechs.includes(r));
                  const levelOk = state.level >= tech.minLevel;
                  const cashOk = state.cash >= tech.cost;
                  const canUnlock = !unlocked && reqsMet && levelOk && cashOk;

                  return (
                    <div
                      key={tech.id}
                      className={`p-4 rounded-2xl border flex flex-col justify-between gap-2.5 ${
                        unlocked ? 'border-[#86EFAC] bg-[#F0FDF4]' : 'border-[#E2E8F0] bg-white'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="inline-block text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-[#F1F5F9] text-[#475569] mb-1">
                            {tech.branch} · Nv.{tech.minLevel}+
                          </span>
                          <h4 className="text-sm font-bold text-[#111827]">{tech.name}</h4>
                          <p className="text-xs text-[#64748B] mt-0.5">{tech.description}</p>
                        </div>
                        {unlocked && (
                          <span className="w-7 h-7 rounded-full bg-[#16A34A] text-white flex items-center justify-center shrink-0">
                            <Check className="w-4 h-4" />
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-[#F1F5F9] text-xs">
                        <span className="font-semibold text-[#0284C7]">{tech.effectLabel}</span>
                        {!unlocked && (
                          <button
                            disabled={!canUnlock}
                            onClick={() => onUnlockTech(tech.id)}
                            className={`px-3.5 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1 shrink-0 ${
                              canUnlock
                                ? 'bg-[#111827] hover:bg-[#1E293B] text-white cursor-pointer'
                                : 'bg-[#F1F5F9] text-[#94A3B8] cursor-not-allowed'
                            }`}
                          >
                            {!reqsMet || !levelOk ? (
                              <>
                                <Lock className="w-3 h-3" />
                                {!levelOk ? `Nv.${tech.minLevel}` : 'Pré-req'}
                              </>
                            ) : (
                              `$${tech.cost.toLocaleString('pt-BR')}`
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'tech' && activeSub === 'branches' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {BRANCH_CATALOG.map((br) => {
                const opened = state.branches.includes(br.id);
                const ok = !opened && state.level >= br.minLevel && state.cash >= br.openCost;
                return (
                  <div
                    key={br.id}
                    className={`p-4 rounded-2xl border flex flex-col justify-between gap-3 ${
                      opened ? 'border-[#86EFAC] bg-[#F0FDF4]' : 'border-[#E2E8F0] bg-white'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-bold text-[#0284C7]">
                        <Globe className="w-3.5 h-3.5" /> {br.city}
                      </div>
                      <h4 className="text-sm font-bold text-[#111827] mt-0.5">{br.name}</h4>
                      <p className="text-xs text-[#64748B] mt-1">{br.description}</p>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-[#F1F5F9] text-xs">
                      <span className="font-mono-num text-[#475569]">
                        -${br.monthlyCost.toLocaleString('pt-BR')}/mês
                      </span>
                      {opened ? (
                        <span className="font-bold text-[#16A34A] flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" /> Operando
                        </span>
                      ) : (
                        <button
                          disabled={!ok}
                          onClick={() => onOpenBranch(br.id)}
                          className={`px-3 py-1.5 rounded-xl font-bold text-xs ${
                            ok
                              ? 'bg-[#111827] hover:bg-[#1E293B] text-white cursor-pointer'
                              : 'bg-[#F1F5F9] text-[#94A3B8] cursor-not-allowed'
                          }`}
                        >
                          {state.level < br.minLevel
                            ? `Nv.${br.minLevel}`
                            : `$${br.openCost.toLocaleString('pt-BR')}`}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === 'tech' && activeSub === 'rank' && (
            <div className="space-y-4">
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  Metas Estratégicas da Empresa ({state.completedGoals.length}/{STRATEGIC_GOALS.length})
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {STRATEGIC_GOALS.map((g) => {
                    const done = state.completedGoals.includes(g.id);
                    return (
                      <div
                        key={g.id}
                        className={`p-3 rounded-xl border flex items-start justify-between gap-2 ${
                          done ? 'bg-[#F0FDF4] border-[#86EFAC]' : 'bg-white border-[#E2E8F0]'
                        }`}
                      >
                        <div>
                          <div className="text-[10px] font-bold uppercase text-[#64748B]">
                            {g.phase}
                          </div>
                          <div className="text-xs font-bold text-[#111827]">{g.title}</div>
                          <div className="text-[11px] text-[#64748B] mt-0.5">{g.description}</div>
                        </div>
                        <div className="text-right font-mono-num shrink-0">
                          {done ? (
                            <span className="text-[11px] font-bold text-[#16A34A]">Concluída</span>
                          ) : (
                            <>
                              <div className="text-xs font-bold text-[#16A34A]">
                                +${g.rewardCash.toLocaleString('pt-BR')}
                              </div>
                              <div className="text-[10px] text-[#64748B]">+{g.rewardXp} XP</div>
                            </>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#64748B] flex items-center gap-1.5">
                      <TrendingUp className="w-4 h-4 text-[#16A34A]" />
                      Ranking & M&A (Compra de Rivais)
                    </h3>
                    {state.acquiredRivals.length > 0 && (
                      <span className="text-[10px] font-bold text-[#16A34A] font-mono-num">
                        M&A: +${state.absorbedSaasMrr.toLocaleString('pt-BR')}/mês
                      </span>
                    )}
                  </div>
                  {[
                    ...RIVAL_COMPANIES.map((r) => {
                      const val = Math.round(r.baseValuation * (1 + (state.month - 1) * 0.04));
                      return {
                        id: r.id,
                        name: r.name,
                        val,
                        price: Math.round(val * 1.25),
                        saasMrr: r.saasMrr,
                        vipClient: r.vipClient,
                        devsCount: r.devsCount,
                        acquired: state.acquiredRivals.includes(r.id),
                        isPlayer: false,
                      };
                    }),
                    {
                      id: 'player',
                      name: `${state.companyName} (Você)`,
                      val: valuation,
                      price: 0,
                      saasMrr: 0,
                      vipClient: '',
                      devsCount: 0,
                      acquired: false,
                      isPlayer: true,
                    },
                  ]
                    .sort((a, b) => b.val - a.val)
                    .map((entry, idx) => (
                      <div
                        key={entry.id}
                        className={`p-3 rounded-xl border flex flex-col gap-1.5 text-xs ${
                          entry.isPlayer
                            ? 'bg-[#F4FCE8] border-[#8FE32E] font-bold'
                            : entry.acquired
                            ? 'bg-[#F0FDF4] border-[#86EFAC]'
                            : 'bg-white border-[#E2E8F0]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate">
                            #{idx + 1} {entry.name}
                          </span>
                          <span className="font-mono-num font-bold text-[#111827] shrink-0">
                            ${entry.val.toLocaleString('pt-BR')}
                          </span>
                        </div>
                        {!entry.isPlayer && (
                          <div className="flex items-center justify-between gap-2 text-[11px]">
                            <span className="text-[#64748B] truncate">
                              VIP {entry.vipClient} · +${entry.saasMrr.toLocaleString('pt-BR')}/m · +{entry.devsCount} dev
                            </span>
                            {entry.acquired ? (
                              <span className="px-2 py-0.5 rounded bg-[#DCFCE7] text-[#15803D] font-bold shrink-0">
                                Incorporada
                              </span>
                            ) : (
                              <button
                                disabled={state.cash < entry.price}
                                onClick={() => onAcquireRival(entry.id)}
                                className={`px-2.5 py-1 rounded-lg font-bold shrink-0 ${
                                  state.cash >= entry.price
                                    ? 'bg-[#111827] hover:bg-[#1E293B] text-white cursor-pointer'
                                    : 'bg-[#F1F5F9] text-[#94A3B8] cursor-not-allowed'
                                }`}
                              >
                                Comprar ${entry.price.toLocaleString('pt-BR')}
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#64748B] flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-[#D97706]" />
                    Conquistas ({state.unlockedAchievements.length}/{ACHIEVEMENTS.length})
                  </h3>
                  <div className="space-y-2">
                    {ACHIEVEMENTS.map((ach) => {
                      const done = state.unlockedAchievements.includes(ach.id);
                      return (
                        <div
                          key={ach.id}
                          className={`p-3 rounded-xl border flex items-center justify-between gap-2 ${
                            done ? 'bg-[#F0FDF4] border-[#86EFAC]' : 'bg-[#FAFBFD] border-[#E2E8F0]'
                          }`}
                        >
                          <div>
                            <div className="text-xs font-bold text-[#111827]">{ach.title}</div>
                            <div className="text-[11px] text-[#64748B]">{ach.description}</div>
                          </div>
                          <span
                            className={`text-xs font-mono-num font-bold shrink-0 ${
                              done ? 'text-[#16A34A]' : 'text-[#94A3B8]'
                            }`}
                          >
                            {done ? 'Concluída' : `+$${ach.rewardCash.toLocaleString('pt-BR')}`}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'tech' && activeSub === 'custom' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3 items-end">
                <div className="flex-1 w-full">
                  <label className="block text-xs font-bold text-[#475569] mb-1">
                    Nome da Empresa
                  </label>
                  <input
                    type="text"
                    value={draftName}
                    maxLength={22}
                    onChange={(e) => setDraftName(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#CBD5E1] text-sm font-bold text-[#111827] focus:outline-none focus:border-[#111827]"
                  />
                </div>
                <button
                  onClick={() => onUpdateCustom(draftName, state.theme)}
                  className="px-4 py-2.5 rounded-xl bg-[#111827] hover:bg-[#1E293B] text-white text-xs font-bold cursor-pointer"
                >
                  Salvar Nome
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-3.5 rounded-2xl border border-[#E2E8F0] space-y-2">
                  <div className="text-xs font-bold text-[#111827] flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5" /> Piso de Madeira
                  </div>
                  <div className="flex gap-2">
                    {(
                      [
                        { id: 'oak', label: 'Carvalho', color: '#C9965B' },
                        { id: 'walnut', label: 'Nogueira', color: '#7F5234' },
                        { id: 'bamboo', label: 'Bambu', color: '#DDBB82' },
                      ] as const
                    ).map((w) => (
                      <button
                        key={w.id}
                        onClick={() => onUpdateCustom(draftName, { ...state.theme, woodTone: w.id })}
                        className={`flex-1 py-2 px-2 rounded-xl border text-[11px] font-bold cursor-pointer ${
                          state.theme.woodTone === w.id
                            ? 'border-[#111827] bg-[#F8FAFC]'
                            : 'border-[#E2E8F0]'
                        }`}
                      >
                        <span
                          className="block w-full h-3 rounded mb-1"
                          style={{ backgroundColor: w.color }}
                        />
                        {w.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl border border-[#E2E8F0] space-y-2">
                  <div className="text-xs font-bold text-[#111827] flex items-center gap-1.5">
                    <Palette className="w-3.5 h-3.5" /> Paredes
                  </div>
                  <div className="flex gap-2">
                    {(
                      [
                        { id: 'cream', label: 'Creme', color: '#EAE5DC' },
                        { id: 'ice', label: 'Gelo', color: '#EFF4FA' },
                        { id: 'mist', label: 'Névoa', color: '#D4E2F0' },
                      ] as const
                    ).map((w) => (
                      <button
                        key={w.id}
                        onClick={() => onUpdateCustom(draftName, { ...state.theme, wallTone: w.id })}
                        className={`flex-1 py-2 px-2 rounded-xl border text-[11px] font-bold cursor-pointer ${
                          state.theme.wallTone === w.id
                            ? 'border-[#111827] bg-[#F8FAFC]'
                            : 'border-[#E2E8F0]'
                        }`}
                      >
                        <span
                          className="block w-full h-3 rounded border border-[#CBD5E1] mb-1"
                          style={{ backgroundColor: w.color }}
                        />
                        {w.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl border border-[#E2E8F0] space-y-2">
                  <div className="text-xs font-bold text-[#111827] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> Tapete & Iluminação
                  </div>
                  <div className="flex gap-2">
                    {(
                      [
                        { id: 'slate', label: 'Cinza', color: '#C9CFD9' },
                        { id: 'mint', label: 'Menta', color: '#BFE3D2' },
                        { id: 'navy', label: 'Azul', color: '#9AA8BD' },
                      ] as const
                    ).map((r) => (
                      <button
                        key={r.id}
                        onClick={() => onUpdateCustom(draftName, { ...state.theme, rugTone: r.id })}
                        className={`flex-1 py-2 px-2 rounded-xl border text-[11px] font-bold cursor-pointer ${
                          state.theme.rugTone === r.id
                            ? 'border-[#111827] bg-[#F8FAFC]'
                            : 'border-[#E2E8F0]'
                        }`}
                      >
                        <span
                          className="block w-full h-3 rounded mb-1"
                          style={{ backgroundColor: r.color }}
                        />
                        {r.label}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={onToggleDayNight}
                    className="w-full py-1.5 rounded-xl bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[11px] font-bold text-[#334155] cursor-pointer"
                  >
                    Ciclo Dia/Noite: {state.dayNightAuto ? 'Automático' : 'Dia Claro Fixo'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ================= TAB 6: JURÍDICO, JOGOS & ECONOMIA VIVA ================= */}
          {activeTab === 'legal' && activeSub === 'main' && (
            <div className="space-y-4">
              {/* Resumo Jurídico & Tributário */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div className="p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                  <div className="text-[10px] font-bold uppercase text-[#64748B]">Advogado Ativo</div>
                  <div className="text-sm font-extrabold text-[#111827] mt-0.5 truncate">
                    {activeLawyer ? activeLawyer.name : 'Sem Assessoria'}
                  </div>
                  <div className="text-[11px] font-mono-num text-[#64748B]">
                    {activeLawyer ? `$${activeLawyer.monthlySalary.toLocaleString('pt-BR')}/mês` : '$0/mês'}
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-[#F0FDF4] border border-[#86EFAC]">
                  <div className="text-[10px] font-bold uppercase text-[#15803D]">Economia Fiscal</div>
                  <div className="text-lg font-extrabold font-mono-num text-[#15803D]">
                    -{activeLawyer ? Math.round(activeLawyer.taxReduction * 100) : 0}%
                  </div>
                  <div className="text-[11px] text-[#166534]">sobre impostos mensais</div>
                </div>
                <div className="p-3 rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE]">
                  <div className="text-[10px] font-bold uppercase text-[#1D4ED8]">Força nos Tribunais</div>
                  <div className="text-lg font-extrabold font-mono-num text-[#1D4ED8]">
                    {Math.round(computeLawsuitWinChance(state, 0.45) * 100)}%
                  </div>
                  <div className="text-[11px] text-[#1E40AF]">chance média de vitória</div>
                </div>
                <div className="p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                  <div className="text-[10px] font-bold uppercase text-[#64748B]">Histórico Judicial</div>
                  <div className="text-lg font-extrabold font-mono-num text-[#111827]">
                    {state.lawsuitsWon || 0}V / {state.lawsuitsLost || 0}D
                  </div>
                  <div className="text-[11px] text-[#64748B]">
                    {state.furniture.includes('meeting_pod') ? '+8% bônus Sala Jurídica' : 'Sem Sala Jurídica'}
                  </div>
                </div>
              </div>

              {/* Advogados Financeiros & Tributários */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#64748B] flex items-center gap-1.5">
                    <Scale className="w-4 h-4 text-[#1D4ED8]" />
                    Contratar Advogado Financeiro & Tributário
                  </h3>
                  {state.lawyerTier > 0 && (
                    <button
                      onClick={() => onHireLawyer(0)}
                      className="text-[11px] font-bold text-[#DC2626] hover:underline cursor-pointer"
                    >
                      Dispensar Assessoria
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {LAWYER_TIERS.map((law) => {
                    const current = state.lawyerTier === law.tier;
                    const upgradeCost = law.tier > state.lawyerTier ? law.retainerCost : 0;
                    const canHire = !current && state.level >= law.minLevel && state.cash >= upgradeCost;
                    return (
                      <div
                        key={law.tier}
                        className={`p-3.5 rounded-2xl border flex flex-col justify-between gap-2 ${
                          current ? 'border-[#60A5FA] bg-[#EFF6FF]' : 'border-[#E2E8F0] bg-white'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-bold text-[#111827]">{law.name}</span>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#F1F5F9] text-[#475569]">
                              Nv.{law.minLevel}+
                            </span>
                          </div>
                          <p className="text-[11px] font-semibold text-[#0284C7] mt-0.5">{law.firmName}</p>
                          <p className="text-xs text-[#475569] mt-0.5">{law.description}</p>
                          <div className="flex flex-wrap gap-1.5 mt-2 text-[10px] font-bold">
                            <span className="px-2 py-0.5 rounded bg-[#DCFCE7] text-[#15803D]">
                              -{Math.round(law.taxReduction * 100)}% Imposto
                            </span>
                            <span className="px-2 py-0.5 rounded bg-[#DBEAFE] text-[#1D4ED8]">
                              +{Math.round(law.winRateBonus * 100)}% Vitória
                            </span>
                            <span className="px-2 py-0.5 rounded bg-[#FEF3C7] text-[#B45309]">
                              -{Math.round(law.settlementDiscount * 100)}% Acordo
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t border-[#F1F5F9] text-xs">
                          <span className="font-mono-num text-[#64748B]">
                            ${law.monthlySalary.toLocaleString('pt-BR')}/mês
                          </span>
                          {current ? (
                            <span className="font-bold text-[#1D4ED8] flex items-center gap-1">
                              <Check className="w-3.5 h-3.5" /> Contratado
                            </span>
                          ) : (
                            <button
                              disabled={!canHire}
                              onClick={() => onHireLawyer(law.tier)}
                              className={`px-3 py-1.5 rounded-xl font-bold text-xs ${
                                canHire
                                  ? 'bg-[#111827] hover:bg-[#1E293B] text-white cursor-pointer'
                                  : 'bg-[#F1F5F9] text-[#94A3B8] cursor-not-allowed'
                              }`}
                            >
                              {state.level < law.minLevel
                                ? `Nv.${law.minLevel}`
                                : upgradeCost === 0
                                ? 'Selecionar'
                                : `Contratar $${upgradeCost.toLocaleString('pt-BR')}`}
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Processos em Andamento (Recebidos & Ações Movidas) */}
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#64748B] flex items-center gap-1.5">
                  <Gavel className="w-4 h-4 text-[#DC2626]" />
                  Processos em Pauta ({state.activeLawsuits?.length || 0})
                </h3>
                {(state.activeLawsuits?.length || 0) === 0 ? (
                  <div className="p-4 rounded-2xl border border-dashed border-[#CBD5E1] text-xs text-[#64748B] text-center">
                    Nenhum processo ativo no momento. Mantenha dívida técnica baixa e segurança alta para evitar ações!
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {state.activeLawsuits.map((suit) => {
                      const winPct = Math.round(computeLawsuitWinChance(state, suit.baseWinChance) * 100);
                      const discount = activeLawyer ? activeLawyer.settlementDiscount : 0;
                      const settleAmt =
                        suit.side === 'incoming'
                          ? Math.round(suit.claimAmount * 0.62 * (1 - discount))
                          : Math.round(suit.claimAmount * (0.48 + discount * 0.45));
                      const trialFee = Math.max(300, Math.round(suit.legalFee * 0.6));
                      return (
                        <div
                          key={suit.id}
                          className={`p-4 rounded-2xl border space-y-2.5 ${
                            suit.side === 'incoming'
                              ? 'border-[#FCA5A5] bg-[#FEF2F2]'
                              : 'border-[#93C5FD] bg-[#EFF6FF]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span
                                className={`inline-block text-[10px] font-extrabold uppercase px-2 py-0.5 rounded mb-1 ${
                                  suit.side === 'incoming'
                                    ? 'bg-[#DC2626] text-white'
                                    : 'bg-[#1D4ED8] text-white'
                                }`}
                              >
                                {suit.side === 'incoming' ? 'Você Foi Processado' : 'Ação Movida por Nós'}
                              </span>
                              <div className="text-sm font-bold text-[#111827]">{suit.title}</div>
                              <div className="text-[11px] text-[#475569]">
                                Parte contrária: <strong>{suit.opponent}</strong> · {suit.daysLeft}d p/ sentença
                              </div>
                            </div>
                            <div className="text-right font-mono-num shrink-0">
                              <div
                                className={`text-sm font-extrabold ${
                                  suit.side === 'incoming' ? 'text-[#DC2626]' : 'text-[#16A34A]'
                                }`}
                              >
                                {suit.side === 'incoming' ? '-' : '+'}${suit.claimAmount.toLocaleString('pt-BR')}
                              </div>
                              <div className="text-[11px] font-bold text-[#334155]">
                                Vitória: {winPct}%
                              </div>
                            </div>
                          </div>
                          <p className="text-[11px] text-[#475569]">{suit.reason}</p>
                          <div className="flex items-center gap-2 pt-1">
                            <button
                              onClick={() => onResolveLawsuit(suit.id, 'settle')}
                              className="flex-1 py-1.5 px-2.5 rounded-xl bg-white border border-[#CBD5E1] hover:bg-[#F8FAFC] text-[11px] font-bold text-[#111827] cursor-pointer"
                            >
                              {suit.side === 'incoming'
                                ? `Acordo (-$${settleAmt.toLocaleString('pt-BR')})`
                                : `Acordo (+$${settleAmt.toLocaleString('pt-BR')})`}
                            </button>
                            <button
                              onClick={() => onResolveLawsuit(suit.id, 'trial')}
                              className="flex-1 py-1.5 px-2.5 rounded-xl bg-[#111827] hover:bg-[#1E293B] text-[11px] font-bold text-white cursor-pointer"
                            >
                              Julgar Agora (-${trialFee.toLocaleString('pt-BR')})
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Oportunidades para Processar Rivais */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Processar Concorrentes & Parceiros
                  </h3>
                  <button
                    onClick={onRefreshLawsuitOpps}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[11px] font-bold text-[#334155] cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" /> Atualizar Pauta
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {(state.lawsuitOpportunities || []).map((opp) => {
                    const winPct = Math.round(computeLawsuitWinChance(state, opp.baseWinChance) * 100);
                    const canFile =
                      state.cash >= opp.filingFee && (state.activeLawsuits?.length || 0) < 4;
                    return (
                      <div
                        key={opp.id}
                        className="p-3.5 rounded-2xl border border-[#E2E8F0] bg-white flex flex-col justify-between gap-2"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-bold text-[#0284C7]">{opp.targetName}</span>
                            <span className="text-[11px] font-bold font-mono-num text-[#16A34A]">
                              Win {winPct}%
                            </span>
                          </div>
                          <div className="text-sm font-bold text-[#111827]">{opp.title}</div>
                          <p className="text-[11px] text-[#64748B] mt-0.5">{opp.reason}</p>
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t border-[#F1F5F9] text-xs">
                          <span className="font-mono-num font-bold text-[#16A34A]">
                            Causa: +${opp.potentialAward.toLocaleString('pt-BR')} · {opp.durationDays}d
                          </span>
                          <button
                            disabled={!canFile}
                            onClick={() => onFileLawsuit(opp.id)}
                            className={`px-3 py-1.5 rounded-xl font-bold text-xs ${
                              canFile
                                ? 'bg-[#111827] hover:bg-[#1E293B] text-white cursor-pointer'
                                : 'bg-[#F1F5F9] text-[#94A3B8] cursor-not-allowed'
                            }`}
                          >
                            Processar (${opp.filingFee.toLocaleString('pt-BR')})
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'legal' && activeSub === 'games' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl border border-[#D8B4FE] bg-[#FAF5FF] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#7C3AED] text-white flex items-center justify-center shrink-0">
                    <Gamepad2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold uppercase text-[#6B21A8]">
                      Cultura, Jogos & Atividades Corporativas
                    </div>
                    <div className="text-xs text-[#581C87] mt-0.5">
                      Organize campeonatos, Game Jams e campanhas para energizar os devs, animar o escritório 3D e acelerar projetos!
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 text-[11px] font-bold">
                  {(state.celebrationDaysLeft || 0) > 0 && (
                    <span className="px-2.5 py-1 rounded-full bg-[#DCFCE7] text-[#15803D]">
                      Festa no Escritório ({state.celebrationDaysLeft}d)
                    </span>
                  )}
                  {(state.gameJamBoostDays || 0) > 0 && (
                    <span className="px-2.5 py-1 rounded-full bg-[#F3E8FF] text-[#7E22CE]">
                      Game Jam +22% ({state.gameJamBoostDays}d)
                    </span>
                  )}
                  {(state.marketingBoostDays || 0) > 0 && (
                    <span className="px-2.5 py-1 rounded-full bg-[#E0F2FE] text-[#0369A1]">
                      Mídia SaaS +35% ({state.marketingBoostDays}d)
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {OFFICE_ACTIVITIES.map((act) => {
                  const cd = state.activityCooldowns?.[act.id] || 0;
                  const scaledCost = Math.round(act.cost * (1 + (state.level - 1) * 0.35));
                  const canTrigger = cd === 0 && state.cash >= scaledCost;
                  return (
                    <div
                      key={act.id}
                      className="p-4 rounded-2xl border border-[#E2E8F0] bg-white flex flex-col justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-bold text-[#111827]">{act.title}</span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#F1F5F9] text-[#0284C7]">
                            {act.effectLabel}
                          </span>
                        </div>
                        <p className="text-xs text-[#64748B] mt-1">{act.subtitle}</p>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-[#F1F5F9] text-xs">
                        <span className="font-mono-num text-[#64748B]">
                          Recarga: {act.cooldownDays} dias
                        </span>
                        <button
                          disabled={!canTrigger}
                          onClick={() => onTriggerActivity(act.id)}
                          className={`px-3.5 py-1.5 rounded-xl font-bold text-xs ${
                            canTrigger
                              ? 'bg-[#7C3AED] hover:bg-[#6D28D9] text-white cursor-pointer'
                              : 'bg-[#F1F5F9] text-[#94A3B8] cursor-not-allowed'
                          }`}
                        >
                          {cd > 0
                            ? `Recarga (${cd}d)`
                            : `Organizar $${scaledCost.toLocaleString('pt-BR')}`}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'legal' && activeSub === 'economy' && (
            <div className="space-y-4">
              {/* Indicadores Macro Vivos */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div className="p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                  <div className="text-[10px] font-bold uppercase text-[#64748B]">Taxa Selic (Juros)</div>
                  <div className="text-lg font-extrabold font-mono-num text-[#111827]">
                    {liveEcon?.interestRatePct.toFixed(2) || '10.50'}%
                  </div>
                  <div className="text-[10px] text-[#64748B]">Afeta empréstimos e reserva</div>
                </div>
                <div className="p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                  <div className="text-[10px] font-bold uppercase text-[#64748B]">Índice Tech B2B</div>
                  <div className="text-lg font-extrabold font-mono-num text-[#0284C7]">
                    {liveEcon?.marketIndex.toFixed(1) || '100.0'} pts
                  </div>
                  <div className="text-[10px] text-[#64748B]">Impulsiona receitas SaaS</div>
                </div>
                <div className="p-3 rounded-2xl bg-[#F0FDF4] border border-[#86EFAC]">
                  <div className="text-[10px] font-bold uppercase text-[#15803D]">Setor Superaquecido</div>
                  <div className="text-lg font-extrabold text-[#15803D]">
                    {liveEcon?.hotSector || 'Web'} (+25%)
                  </div>
                  <div className="text-[10px] text-[#166534]">
                    Troca em {liveEcon?.hotSectorDaysLeft || 10} dias
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-[#FEF3C7] border border-[#FCD34D]">
                  <div className="text-[10px] font-bold uppercase text-[#B45309]">Clima Tributário</div>
                  <div className="text-lg font-extrabold font-mono-num text-[#92400E]">
                    {Math.round((liveEcon?.taxClimatePct || 1) * 100)}%
                  </div>
                  <div className="text-[10px] text-[#78350F]">Multiplicador fiscal atual</div>
                </div>
              </div>

              {/* Bolsa de Valores de Rivais */}
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#64748B] flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-[#16A34A]" />
                  Bolsa de Empresas Tech (Compra & Venda de Ações)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {RIVAL_COMPANIES.filter((r) => !state.acquiredRivals.includes(r.id)).map((rival) => {
                    const q = state.stockQuotes?.[rival.id] || {
                      price: Math.max(4, rival.baseValuation / 5000),
                      prevPrice: 4,
                    };
                    const diffPct = q.prevPrice > 0 ? ((q.price - q.prevPrice) / q.prevPrice) * 100 : 0;
                    const holding = state.stockPortfolio?.[rival.id];
                    const isHot = rival.specialty === liveEcon?.hotSector;
                    return (
                      <div
                        key={rival.id}
                        className="p-3 rounded-2xl border border-[#E2E8F0] bg-white space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs font-bold text-[#111827]">{rival.name}</span>
                              {isHot && (
                                <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-[#DCFCE7] text-[#15803D]">
                                  Setor Quente
                                </span>
                              )}
                            </div>
                            <div className="text-[10px] text-[#64748B]">
                              Setor {rival.specialty}
                              {holding && holding.shares > 0
                                ? ` · Carteira: ${holding.shares} un. (PM $${holding.avgPrice.toFixed(2)})`
                                : ''}
                            </div>
                          </div>
                          <div className="text-right font-mono-num">
                            <div className="text-sm font-extrabold text-[#111827]">
                              ${q.price.toFixed(2)}
                            </div>
                            <div
                              className={`text-[10px] font-bold ${
                                diffPct >= 0 ? 'text-[#16A34A]' : 'text-[#DC2626]'
                              }`}
                            >
                              {diffPct >= 0 ? '+' : ''}
                              {diffPct.toFixed(2)}%
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-[#F1F5F9]">
                          {[10, 50, 250].map((qty) => (
                            <button
                              key={qty}
                              disabled={state.cash < q.price * qty}
                              onClick={() => onBuyStock(rival.id, qty)}
                              className={`px-2 py-1 rounded-lg text-[10px] font-bold font-mono-num ${
                                state.cash >= q.price * qty
                                  ? 'bg-[#111827] hover:bg-[#1E293B] text-white cursor-pointer'
                                  : 'bg-[#F1F5F9] text-[#94A3B8] cursor-not-allowed'
                              }`}
                            >
                              +{qty}
                            </button>
                          ))}
                          {holding && holding.shares > 0 && (
                            <>
                              <button
                                onClick={() => onSellStock(rival.id, 10)}
                                className="px-2 py-1 rounded-lg text-[10px] font-bold bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#DC2626] cursor-pointer ml-auto"
                              >
                                -10
                              </button>
                              <button
                                onClick={() => onSellStock(rival.id, holding.shares)}
                                className="px-2 py-1 rounded-lg text-[10px] font-bold bg-[#DC2626] hover:bg-[#B91C1C] text-white cursor-pointer"
                              >
                                Vender Tudo
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Feed de Notícias Econômicas */}
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#64748B] flex items-center gap-1.5">
                  <Newspaper className="w-4 h-4 text-[#0284C7]" />
                  Boletim da Economia Viva
                </h3>
                <div className="space-y-1.5">
                  {(liveEcon?.newsFeed || []).map((item) => (
                    <div
                      key={item.id}
                      className={`px-3 py-2 rounded-xl border text-xs flex items-center justify-between gap-2 ${
                        item.tone === 'good'
                          ? 'bg-[#F0FDF4] border-[#BBF7D0] text-[#166534]'
                          : item.tone === 'bad'
                          ? 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]'
                          : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#334155]'
                      }`}
                    >
                      <span>{item.text}</span>
                      <span className="text-[10px] font-mono-num font-bold shrink-0">
                        M{item.month}·D{item.day}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
