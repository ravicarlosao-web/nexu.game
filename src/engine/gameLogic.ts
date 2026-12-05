import {
  ACHIEVEMENTS,
  AI_TIERS,
  BENEFITS_CATALOG,
  BRANCH_CATALOG,
  DEV_NAMES,
  FREELANCER_OFFERS,
  FURNITURE_CATALOG,
  INVESTOR_ROUNDS,
  LAWYER_TIERS,
  LOAN_OFFERS,
  OFFICE_ACTIVITIES,
  OFFICE_TIERS,
  OWN_PRODUCTS_CATALOG,
  PC_TIERS,
  RIVAL_COMPANIES,
  ROLE_SPECS,
  SAAS_TIERS,
  SECURITY_UPGRADES,
  SERVER_RACK_PACKS,
  SHIRT_PALETTE,
  SPECIALTIES,
  STATE_MEGA_CONTRACT,
  STRATEGIC_GOALS,
  SUPPORT_ISSUE_TEMPLATES,
  TECH_TREE,
  generateCandidatePool,
  generateContractOffers,
  generateOutgoingLawsuitOpportunities,
  xpForLevel,
} from '../data/gameCatalog';
import {
  ActiveContract,
  ActiveFreelancer,
  ActiveLoan,
  BenefitId,
  ContractCategory,
  ContractOffer,
  EconomyPhase,
  Employee,
  EmployeeRoleId,
  FurnitureId,
  GameState,
  LawsuitCase,
  LivingEconomyState,
  MarketEvent,
  MonthlyReport,
  OfficeActivityId,
  OfficeTheme,
  OwnProductId,
  OwnProductState,
  SecurityUpgradeId,
  SupportTicket,
} from '../types/game';

const STORAGE_KEY = 'nexus_ti_save_v2';

function createDefaultOwnProducts(): Record<OwnProductId, OwnProductState> {
  return {
    saas_erp: { id: 'saas_erp', level: 0, buildingLevel: null, buildProgress: 0, buildTarget: 0 },
    social_network: { id: 'social_network', level: 0, buildingLevel: null, buildProgress: 0, buildTarget: 0 },
    ai_company: { id: 'ai_company', level: 0, buildingLevel: null, buildProgress: 0, buildTarget: 0 },
  };
}

function createInitialLivingEconomy(): LivingEconomyState {
  return {
    interestRatePct: 10.5,
    marketIndex: 100,
    hotSector: 'Web',
    hotSectorDaysLeft: 18,
    taxClimatePct: 1.0,
    newsFeed: [
      {
        id: 'news_init',
        day: 1,
        month: 1,
        text: 'Mercado B2B abre estável. Setor Web lidera contratos iniciais (+25% bônus).',
        tone: 'neutral',
      },
    ],
  };
}

function createDefaultStockQuotes(): Record<string, { price: number; prevPrice: number }> {
  const quotes: Record<string, { price: number; prevPrice: number }> = {};
  for (const r of RIVAL_COMPANIES) {
    const p = Number(Math.max(4, r.baseValuation / 5000).toFixed(2));
    quotes[r.id] = { price: p, prevPrice: p };
  }
  return quotes;
}

function createDefaultActivityCooldowns(): Record<OfficeActivityId, number> {
  return {
    esports_cup: 0,
    game_jam: 0,
    marketing_blitz: 0,
    tech_workshop: 0,
  };
}

export function createInitialGameState(): GameState {
  const initialEmployees: Employee[] = [
    {
      id: 'emp_1',
      name: 'Lucas',
      roleId: 'mid',
      roleLabel: 'Dev Pleno',
      specialty: 'Web',
      trait: 'fast_learner',
      shirtColor: SHIRT_PALETTE[0],
      deskIndex: 0,
      baseOutput: 12.5,
      monthlySalary: 1950,
      hiredDay: 1,
      energy: 95,
      xp: 0,
      assignment: 'auto',
    },
    {
      id: 'emp_2',
      name: 'Gabriel',
      roleId: 'junior',
      roleLabel: 'Dev Júnior',
      specialty: 'Mobile',
      trait: 'qa_guru',
      shirtColor: SHIRT_PALETTE[2],
      deskIndex: 1,
      baseOutput: 6.5,
      monthlySalary: 950,
      hiredDay: 1,
      energy: 98,
      xp: 0,
      assignment: 'auto',
    },
  ];

  return {
    screen: 'title',
    companyName: 'NEXUS TI',
    theme: {
      woodTone: 'oak',
      wallTone: 'cream',
      rugTone: 'slate',
    },
    dayNightAuto: true,
    timeOfDay: 0.28,
    cash: 4400,
    level: 1,
    xp: 0,
    xpToNext: xpForLevel(1),
    day: 1,
    month: 1,
    dayProgress: 0,
    speed: 1,
    officeTier: 1,
    aiTier: 0,
    aiActive: false,
    saasTier: 0,
    saasBoostBonus: 0,
    desks: [
      { index: 0, pcTier: 1, health: 100, employeeId: 'emp_1' },
      { index: 1, pcTier: 1, health: 100, employeeId: 'emp_2' },
      { index: 2, pcTier: 1, health: 100, employeeId: null },
      { index: 3, pcTier: 1, health: 100, employeeId: null },
    ],
    employees: initialEmployees,
    candidates: generateCandidatePool(1, 4),
    freelancers: [],
    furniture: [],
    activeContracts: [],
    availableContracts: generateContractOffers(1, [], false, 'estavel', [], 50),
    unlockedTechs: [],
    activeLoans: [],
    creditScore: 650,
    loanLockMonths: 0,
    unpaidSalaries: 2900,
    moraleBonusDays: 0,
    currentMonthContractRev: 0,
    financialHistory: [],
    activeEvent: null,
    marketBoomDays: 0,
    serverPenaltyDays: 0,
    unlockedAchievements: [],
    completedGoals: [],
    consecutiveProfitMonths: 0,
    techDebt: 0,
    refactoringDaysLeft: 0,
    reputation: 50,
    vipClients: [],
    economyPhase: 'estavel',
    economyDaysLeft: 30,
    extraServerCapacity: 0,
    serverMonthlyUpkeep: 0,
    slaPercent: 100,
    benefits: [],
    securityUpgrades: [],
    securityLevel: 35,
    equitySold: 0,
    completedFundingRounds: [],
    activeInvestorGoal: null,
    branches: [],
    ipoDone: false,
    stockPrice: 0,
    sharesOutstanding: 100000,
    ownProducts: createDefaultOwnProducts(),
    activeBuildProductId: null,
    sustentationContracts: [],
    supportTickets: [],
    acquiredRivals: [],
    absorbedSaasMrr: 0,
    absorbedPassivePts: 0,
    emergencyReserve: 0,
    stateMegaCompleted: false,
    lawyerTier: 0,
    activeLawsuits: [],
    lawsuitOpportunities: generateOutgoingLawsuitOpportunities(1, 25000, [], 1),
    lawsuitsWon: 0,
    lawsuitsLost: 0,
    livingEconomy: createInitialLivingEconomy(),
    stockQuotes: createDefaultStockQuotes(),
    stockPortfolio: {},
    activityCooldowns: createDefaultActivityCooldowns(),
    celebrationDaysLeft: 0,
    gameJamBoostDays: 0,
    marketingBoostDays: 0,
    stats: {
      contractsCompleted: 0,
      totalRevenue: 0,
      totalExpenses: 0,
      loansTaken: 0,
      bugsFixed: 0,
      earlyDeliveries: 0,
    },
    victoryAcknowledged: false,
  };
}

export function loadSavedGame(): GameState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<GameState>;
    if (!parsed || typeof parsed.cash !== 'number' || !Array.isArray(parsed.desks)) {
      return null;
    }
    const base = createInitialGameState();
    const defaultProds = createDefaultOwnProducts();
    const defaultQuotes = createDefaultStockQuotes();
    return {
      ...base,
      ...parsed,
      desks: parsed.desks.map((d) => ({
        ...d,
        health: typeof d.health === 'number' ? d.health : 100,
      })),
      employees: (parsed.employees || base.employees).map((e) => ({
        ...e,
        trait: e.trait || 'fast_learner',
        assignment: e.assignment || 'auto',
      })),
      candidates:
        Array.isArray(parsed.candidates) && parsed.candidates.length > 0
          ? parsed.candidates
          : generateCandidatePool(parsed.level || 1, 4),
      freelancers: parsed.freelancers || [],
      benefits: parsed.benefits || [],
      securityUpgrades: parsed.securityUpgrades || [],
      vipClients: parsed.vipClients || [],
      completedFundingRounds: parsed.completedFundingRounds || [],
      branches: parsed.branches || [],
      ownProducts: {
        saas_erp: parsed.ownProducts?.saas_erp || defaultProds.saas_erp,
        social_network: parsed.ownProducts?.social_network || defaultProds.social_network,
        ai_company: parsed.ownProducts?.ai_company || defaultProds.ai_company,
      },
      activeBuildProductId: parsed.activeBuildProductId ?? null,
      sustentationContracts: parsed.sustentationContracts || [],
      supportTickets: parsed.supportTickets || [],
      acquiredRivals: parsed.acquiredRivals || [],
      absorbedSaasMrr: parsed.absorbedSaasMrr || 0,
      absorbedPassivePts: parsed.absorbedPassivePts || 0,
      emergencyReserve: parsed.emergencyReserve || 0,
      stateMegaCompleted: parsed.stateMegaCompleted || false,
      lawyerTier: parsed.lawyerTier || 0,
      activeLawsuits: parsed.activeLawsuits || [],
      lawsuitOpportunities:
        Array.isArray(parsed.lawsuitOpportunities) && parsed.lawsuitOpportunities.length > 0
          ? parsed.lawsuitOpportunities
          : base.lawsuitOpportunities,
      lawsuitsWon: parsed.lawsuitsWon || 0,
      lawsuitsLost: parsed.lawsuitsLost || 0,
      livingEconomy: parsed.livingEconomy || base.livingEconomy,
      stockQuotes: { ...defaultQuotes, ...(parsed.stockQuotes || {}) },
      stockPortfolio: parsed.stockPortfolio || {},
      activityCooldowns: { ...createDefaultActivityCooldowns(), ...(parsed.activityCooldowns || {}) },
      celebrationDaysLeft: parsed.celebrationDaysLeft || 0,
      gameJamBoostDays: parsed.gameJamBoostDays || 0,
      marketingBoostDays: parsed.marketingBoostDays || 0,
      screen: 'title',
    };
  } catch {
    return null;
  }
}

export function saveGame(state: GameState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors
  }
}

export function clearSavedGame() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}

export function hasStateMegaActive(state: GameState): boolean {
  return state.activeContracts.some((c) => c.offer.isStateMega);
}

export function getMaxActiveContracts(state: GameState): number {
  if (hasStateMegaActive(state)) return 1;
  const teamSlots = Math.max(1, Math.floor((state.employees.length + 1) / 2));
  const techBonus = state.unlockedTechs.includes('multi_squad') ? 1 : 0;
  const branchBonus = state.branches.reduce((sum, bid) => {
    const b = BRANCH_CATALOG.find((br) => br.id === bid);
    return sum + (b ? b.extraContractSlot : 0);
  }, 0);
  return Math.min(7, teamSlots + techBonus + branchBonus);
}

export function computeServerMetrics(state: GameState): {
  capacity: number;
  demand: number;
  slaPercent: number;
} {
  const officeSpec = OFFICE_TIERS.find((o) => o.tier === state.officeTier) || OFFICE_TIERS[0];
  const capacity = officeSpec.baseServerCapacity + state.extraServerCapacity;
  const aiSpec = state.aiActive ? AI_TIERS.find((a) => a.tier === state.aiTier) : null;
  const saasSpec = state.saasTier > 0 ? SAAS_TIERS.find((s) => s.tier === state.saasTier) : null;

  let ownDemand = 0;
  for (const spec of OWN_PRODUCTS_CATALOG) {
    const p = state.ownProducts?.[spec.id];
    if (p && p.level > 0) {
      const lvl = spec.levels.find((l) => l.level === p.level);
      if (lvl) ownDemand += lvl.serverDemand;
    }
  }

  const demand =
    (aiSpec?.serverDemand || 0) +
    (saasSpec?.serverDemand || 0) +
    ownDemand +
    state.branches.length * 6;
  const slaPercent =
    demand <= 0 || capacity >= demand
      ? 100
      : Math.max(40, Math.round((capacity / demand) * 100));
  return { capacity, demand, slaPercent };
}

export function computeEffectiveSecurity(state: GameState): number {
  let sec = 35;
  for (const uid of state.securityUpgrades) {
    const u = SECURITY_UPGRADES.find((s) => s.id === uid);
    if (u) sec += u.securityPoints;
  }
  const secExperts = state.employees.filter((e) => e.trait === 'security_expert').length;
  sec += secExperts * 15;
  sec -= Math.max(0, state.officeTier - 1) * 5;
  sec -= state.saasTier * 3;
  for (const spec of OWN_PRODUCTS_CATALOG) {
    if (state.ownProducts?.[spec.id]?.level > 0) sec -= 2;
  }
  return Math.max(10, Math.min(100, sec));
}

export function hasLgpdCertification(state: GameState): boolean {
  return state.securityUpgrades.includes('lgpd_iso');
}

export function computeEconomyInterestMultiplier(phase: EconomyPhase): number {
  if (phase === 'expansao') return 0.78;
  if (phase === 'recessao') return 1.38;
  return 1.0;
}

export function computeMonthlyPayroll(state: GameState): number {
  return state.employees.reduce((sum, emp) => sum + emp.monthlySalary, 0);
}

export function computeMonthlyAiCost(state: GameState): number {
  if (!state.aiActive || state.aiTier === 0) return 0;
  const spec = AI_TIERS.find((a) => a.tier === state.aiTier);
  return spec ? spec.monthlyCost : 0;
}

export function computeMonthlyOwnProductsRevenue(state: GameState): number {
  let total = 0;
  for (const spec of OWN_PRODUCTS_CATALOG) {
    const p = state.ownProducts?.[spec.id];
    if (p && p.level > 0) {
      const lvl = spec.levels.find((l) => l.level === p.level);
      if (lvl) total += lvl.monthlyRevenue;
    }
  }
  return total;
}

export function computeMonthlySustentationRevenue(state: GameState): number {
  return (state.sustentationContracts || []).reduce((sum, s) => sum + s.monthlyRevenue, 0);
}

export function computeMonthlySaasRevenue(state: GameState): number {
  const legacySpec = state.saasTier > 0 ? SAAS_TIERS.find((s) => s.tier === state.saasTier) : null;
  const ownRev = computeMonthlyOwnProductsRevenue(state);
  const baseRev = (legacySpec ? legacySpec.monthlyRevenue : 0) + ownRev + (state.absorbedSaasMrr || 0);
  if (baseRev <= 0) return 0;
  const { slaPercent } = computeServerMetrics(state);
  const mktIdx = state.livingEconomy?.marketIndex || 100;
  const marketMult = 0.85 + (mktIdx / 100) * 0.15;
  const blitzMult = (state.marketingBoostDays || 0) > 0 ? 1.35 : 1.0;
  return Math.round(baseRev * (1 + state.saasBoostBonus) * (slaPercent / 100) * marketMult * blitzMult);
}

export function computeMonthlyLawyerCost(state: GameState): number {
  if (!state.lawyerTier || state.lawyerTier <= 0) return 0;
  const spec = LAWYER_TIERS.find((l) => l.tier === state.lawyerTier);
  return spec ? spec.monthlySalary : 0;
}

export function computeLawsuitWinChance(state: GameState, baseChance: number): number {
  const lawyer = LAWYER_TIERS.find((l) => l.tier === state.lawyerTier);
  const lawyerBonus = lawyer ? lawyer.winRateBonus : 0;
  const lgpdBonus = hasLgpdCertification(state) ? 0.08 : 0;
  const podBonus = state.furniture.includes('meeting_pod') ? 0.08 : 0;
  const repAdj = (state.reputation - 50) * 0.0015;
  const debtPenalty = state.techDebt * 0.002;
  return Math.max(0.1, Math.min(0.94, baseChance + lawyerBonus + lgpdBonus + podBonus + repAdj - debtPenalty));
}

export function computeMonthlySaasServerCost(state: GameState): number {
  const legacyCost =
    state.saasTier > 0
      ? SAAS_TIERS.find((s) => s.tier === state.saasTier)?.monthlyServerCost || 0
      : 0;
  let ownCost = 0;
  for (const spec of OWN_PRODUCTS_CATALOG) {
    const p = state.ownProducts?.[spec.id];
    if (p && p.level > 0) {
      const lvl = spec.levels.find((l) => l.level === p.level);
      if (lvl) ownCost += lvl.monthlyServerCost;
    }
  }
  return legacyCost + ownCost;
}

export function computeMonthlySecurityCost(state: GameState): number {
  return state.securityUpgrades.reduce((sum, uid) => {
    const u = SECURITY_UPGRADES.find((s) => s.id === uid);
    return sum + (u ? u.monthlyCost : 0);
  }, 0);
}

export function computeMonthlyBenefitsCost(state: GameState): number {
  return state.benefits.reduce((sum, bid) => {
    const spec = BENEFITS_CATALOG.find((b) => b.id === bid);
    return sum + (spec ? spec.costPerDevMonthly * state.employees.length : 0);
  }, 0);
}

export function computeMonthlyBranchesCost(state: GameState): number {
  return state.branches.reduce((sum, bid) => {
    const spec = BRANCH_CATALOG.find((b) => b.id === bid);
    return sum + (spec ? spec.monthlyCost : 0);
  }, 0);
}

export function computeBranchesPassiveOutput(state: GameState): number {
  const branchPts = state.branches.reduce((sum, bid) => {
    const spec = BRANCH_CATALOG.find((b) => b.id === bid);
    return sum + (spec ? spec.passivePtsPerSec : 0);
  }, 0);
  return branchPts + (state.absorbedPassivePts || 0);
}

export function computeMonthlyLoanCost(state: GameState): number {
  return state.activeLoans.reduce((sum, loan) => sum + loan.monthlyPayment, 0);
}

export function computeFurnitureBonuses(state: GameState) {
  let energyRecovery = 0;
  let speedBonus = 0;
  let bugReduction = 0;
  for (const fid of state.furniture) {
    const spec = FURNITURE_CATALOG.find((f) => f.id === fid);
    if (spec) {
      energyRecovery += spec.energyRecoveryBonus;
      speedBonus += spec.speedBonus;
      bugReduction += spec.bugReductionBonus;
    }
  }
  return { energyRecovery, speedBonus, bugReduction };
}

export function computeBenefitBonuses(state: GameState) {
  let speedBonus = 0;
  let poachProtection = 0;
  let energyRecoveryBonus = 0;
  for (const bid of state.benefits) {
    const spec = BENEFITS_CATALOG.find((b) => b.id === bid);
    if (spec) {
      speedBonus += spec.speedBonus;
      poachProtection += spec.poachProtection;
      energyRecoveryBonus += spec.energyRecoveryBonus;
    }
  }
  return {
    speedBonus,
    poachProtection: Math.min(0.92, poachProtection),
    energyRecoveryBonus,
  };
}

export function computeEmployeeOutput(
  emp: Employee,
  state: GameState,
  contractCategory?: ContractCategory,
): number {
  const desk = state.desks.find((d) => d.index === emp.deskIndex);
  const pcSpec = PC_TIERS.find((p) => p.tier === (desk?.pcTier || 1)) || PC_TIERS[0];
  const pcHealth = desk?.health ?? 100;
  const wearFactor = pcHealth < 25 ? 0.55 : pcHealth < 60 ? 0.8 : 1.0;

  const energyFactor = emp.energy < 25 ? 0.6 : 1.0;
  const specialtyBonus =
    contractCategory && emp.specialty === contractCategory ? 1.35 : 1.0;

  let traitMult = 1.0;
  if (emp.trait === 'workaholic') traitMult += 0.18;
  if (emp.trait === 'diva') traitMult += 0.14;
  if (emp.trait === 'solo_coder') {
    traitMult += state.employees.length <= 5 ? 0.2 : -0.1;
  }

  const mentorCount = state.employees.filter((e) => e.trait === 'mentor').length;
  const mentorAura = Math.min(0.18, mentorCount * 0.06);

  let speedMult = 1.0 + mentorAura;
  if (state.aiActive && state.aiTier > 0) {
    const aiSpec = AI_TIERS.find((a) => a.tier === state.aiTier);
    if (aiSpec) speedMult += aiSpec.speedBonus;
  }

  const aiCompanyLvl = state.ownProducts?.ai_company?.level || 0;
  if (aiCompanyLvl > 0) {
    const aiSpecOwn = OWN_PRODUCTS_CATALOG.find((p) => p.id === 'ai_company')?.levels.find(
      (l) => l.level === aiCompanyLvl,
    );
    if (aiSpecOwn?.speedBonus) speedMult += aiSpecOwn.speedBonus;
  }

  if (state.unlockedTechs.includes('agile_sprint')) speedMult += 0.15;
  if (state.unlockedTechs.includes('ai_copilot')) speedMult += 0.08;
  if (state.unlockedTechs.includes('cicd_pipeline')) speedMult += 0.25;
  if (state.moraleBonusDays > 0) speedMult += 0.2;
  if ((state.gameJamBoostDays || 0) > 0) speedMult += 0.22;
  speedMult += computeFurnitureBonuses(state).speedBonus;
  speedMult += computeBenefitBonuses(state).speedBonus;

  const debtFactor = Math.max(0.55, 1 - state.techDebt * 0.0045);
  const serverFactor = state.serverPenaltyDays > 0 ? 0.65 : 1.0;
  // Coordination overhead for large teams (prevents runaway linear output)
  const coordFactor = Math.max(0.7, 1 - Math.max(0, state.employees.length - 4) * 0.025);

  return (
    emp.baseOutput *
    pcSpec.speedMultiplier *
    wearFactor *
    energyFactor *
    specialtyBonus *
    traitMult *
    speedMult *
    debtFactor *
    serverFactor *
    coordFactor
  );
}

export function computeProductionPerSecond(state: GameState): number {
  const mega = hasStateMegaActive(state);
  const empTotal = state.employees.reduce((sum, emp) => {
    if (!mega && (emp.assignment === 'refactor' || emp.assignment === 'saas')) return sum;
    return sum + computeEmployeeOutput(emp, state);
  }, 0);
  const freeTotal = state.freelancers.reduce((sum, f) => sum + f.outputPerSec, 0);
  return empTotal + freeTotal + computeBranchesPassiveOutput(state);
}

export function computeContractPayoutMultiplier(state: GameState): number {
  let mult = 1.0;
  if (state.aiActive && state.aiTier > 0) {
    const aiSpec = AI_TIERS.find((a) => a.tier === state.aiTier);
    if (aiSpec) mult += aiSpec.payoutBonus * 0.75;
  }
  if (state.unlockedTechs.includes('b2b_enterprise')) mult += 0.12;
  if (state.unlockedTechs.includes('ai_proprietary')) mult += 0.22;
  for (const bid of state.branches) {
    const b = BRANCH_CATALOG.find((br) => br.id === bid);
    if (b) mult += b.payoutBonus * 0.75;
  }
  const repMult = 1 + (state.reputation - 50) * 0.0022;
  return Math.min(2.15, Math.max(0.75, mult * repMult));
}

export function computeCompanyValuation(state: GameState): number {
  const empVal = state.employees.length * 4800;
  const pcVal = state.desks.reduce((s, d) => s + d.pcTier * 2400, 0);
  const saasVal = computeMonthlySaasRevenue(state) * 12;
  const branchVal = state.branches.length * 65000;
  let ownProductsVal = 0;
  for (const spec of OWN_PRODUCTS_CATALOG) {
    const p = state.ownProducts?.[spec.id];
    if (p && p.level > 0) {
      const lvl = spec.levels.find((l) => l.level === p.level);
      if (lvl) ownProductsVal += lvl.valuationBonus;
    }
  }
  let portfolioVal = 0;
  for (const [rid, holding] of Object.entries(state.stockPortfolio || {})) {
    const q = state.stockQuotes?.[rid];
    if (q && holding.shares > 0) portfolioVal += holding.shares * q.price;
  }
  const debt = state.activeLoans.reduce((s, l) => s + l.remainingBalance, 0);
  return Math.max(
    0,
    Math.round(
      state.cash +
        (state.emergencyReserve || 0) +
        portfolioVal +
        empVal +
        pcVal +
        saasVal +
        ownProductsVal +
        branchVal +
        state.officeTier * 18000 +
        state.reputation * 250 -
        debt,
    ),
  );
}

export function computeDynamicLoanOffers(state: GameState) {
  const valuation = computeCompanyValuation(state);
  const equityBase = Math.max(12000, valuation);
  const scoreFactor =
    state.creditScore >= 820 ? 1.2 : state.creditScore < 600 ? 0.65 : 1.0;

  const shares = [0.22, 0.45, 0.8, 1.2];
  return LOAN_OFFERS.map((tpl, idx) => {
    const rawPrincipal = Math.round((equityBase * shares[idx] * scoreFactor) / 500) * 500;
    const principal = Math.max(tpl.principal, rawPrincipal);
    return {
      ...tpl,
      principal,
    };
  });
}

function checkAchievements(state: GameState): {
  newlyUnlocked: string[];
  bonusCash: number;
} {
  const newlyUnlocked: string[] = [];
  let bonusCash = 0;

  const unlock = (id: string) => {
    if (!state.unlockedAchievements.includes(id) && !newlyUnlocked.includes(id)) {
      const spec = ACHIEVEMENTS.find((a) => a.id === id);
      if (spec) {
        newlyUnlocked.push(id);
        bonusCash += spec.rewardCash;
      }
    }
  };

  if (state.stats.contractsCompleted >= 1) unlock('first_contract');
  if (state.activeContracts.length >= 2) unlock('multi_task');
  if (state.employees.length >= 6) unlock('full_house');
  if (state.aiActive && state.aiTier >= 1) unlock('ai_powered');
  if (
    state.saasTier >= 1 ||
    Object.values(state.ownProducts || {}).some((p) => p.level >= 1)
  ) {
    unlock('saas_founder');
  }
  if (state.stats.bugsFixed >= 10) unlock('bug_hunter');
  if (state.stats.earlyDeliveries >= 5) unlock('early_bird');
  if (state.creditScore >= 800) unlock('credit_master');
  if (state.ipoDone) unlock('ipo_listed');
  if (state.cash >= 500000) unlock('million_club');

  return { newlyUnlocked, bonusCash };
}

function checkStrategicGoals(state: GameState): {
  newlyCompleted: string[];
  bonusCash: number;
  bonusXp: number;
} {
  const newlyCompleted: string[] = [];
  let bonusCash = 0;
  let bonusXp = 0;

  const complete = (id: string) => {
    if (!state.completedGoals.includes(id) && !newlyCompleted.includes(id)) {
      const spec = STRATEGIC_GOALS.find((g) => g.id === id);
      if (spec) {
        newlyCompleted.push(id);
        bonusCash += spec.rewardCash;
        bonusXp += spec.rewardXp;
      }
    }
  };

  if (state.consecutiveProfitMonths >= 2 && state.employees.length >= 3) {
    complete('goal_bootstrap');
  }
  const pcTier2Count = state.desks.filter((d) => d.pcTier >= 2).length;
  if (state.officeTier >= 2 && pcTier2Count >= 2) {
    complete('goal_scale_studio');
  }
  if (computeMonthlySaasRevenue(state) >= 6500 && state.slaPercent >= 100) {
    complete('goal_saas_mrr');
  }
  if (state.reputation >= 75 && hasLgpdCertification(state) && state.stats.contractsCompleted >= 12) {
    complete('goal_credit_clean');
  }
  if (state.aiActive && state.aiTier >= 3 && state.officeTier >= 3 && state.branches.length >= 1) {
    complete('goal_ai_enterprise');
  }
  if (state.ipoDone && state.level >= 10 && state.officeTier >= 4 && state.cash >= 1500000) {
    complete('goal_empire');
  }

  return { newlyCompleted, bonusCash, bonusXp };
}

function maybeSpawnEvent(state: GameState): MarketEvent | null {
  if (state.activeEvent) return null;
  if (state.month < 2 && state.day < 8) return null;
  if (Math.random() > 0.095) return null;

  const benefits = computeBenefitBonuses(state);
  const effectiveSec = computeEffectiveSecurity(state);
  const val = computeCompanyValuation(state);
  const roll = Math.random();

  if ((val >= 2000000 || (state.ownProducts?.social_network?.level || 0) >= 5) && roll < 0.18) {
    const fine = Math.round(Math.max(120000, Math.min(val * 0.04, 18000000)));
    return {
      id: `evt_${Date.now()}`,
      title: 'Processo Antitruste & Regulação Big Tech',
      description: `Órgãos reguladores investigam concentração de mercado em mídia/IA. Pague $${fine.toLocaleString('pt-BR')} em compliance ou perca -14 Reputação e -35% tráfego por 10 dias.`,
      type: 'antitrust',
      daysLeft: 6,
      resolved: false,
      costToFix: fine,
    };
  } else if (roll < 0.25) {
    return {
      id: `evt_${Date.now()}`,
      title: 'Alta Demanda no Mercado Tech!',
      description: 'Clientes corporativos estão acelerando investimentos. Novos contratos pagam +25% por 12 dias!',
      type: 'boom',
      daysLeft: 12,
      resolved: false,
    };
  } else if (roll < 0.48) {
    const cost = Math.round(1200 + state.level * 2400);
    return {
      id: `evt_${Date.now()}`,
      title: 'Pico de Tráfego nos Servidores',
      description: `Sobrecarga de rede detectada. Pague $${cost.toLocaleString('pt-BR')} para escalar agora ou sofra -35% velocidade por 7 dias.`,
      type: 'outage',
      daysLeft: 7,
      resolved: false,
      costToFix: cost,
    };
  } else if (roll < 0.68 && state.employees.length > 1 && Math.random() > benefits.poachProtection) {
    const target = state.employees[Math.floor(Math.random() * state.employees.length)];
    const pct = target.trait === 'diva' ? '22%' : '15%';
    return {
      id: `evt_${Date.now()}`,
      title: `Headhunter atrás de ${target.name}`,
      description: `Concorrente assediou ${target.name} (${target.roleLabel}). Cubra (+${pct} salário) para reter o talento!`,
      type: 'poach',
      daysLeft: 6,
      resolved: false,
      targetEmpId: target.id,
    };
  } else if (roll < 0.85 && effectiveSec < 75 && state.level >= 2) {
    const cost = Math.round(2200 + state.level * 3600);
    return {
      id: `evt_${Date.now()}`,
      title: 'Tentativa de Invasão & Vazamento!',
      description: `Segurança baixa (${effectiveSec}/100) expôs brecha! Pague $${cost.toLocaleString('pt-BR')} pela contenção imediata ou perca -12 Reputação.`,
      type: 'cyber',
      daysLeft: 5,
      resolved: false,
      costToFix: cost,
    };
  } else {
    const grant = Math.round(1600 + state.level * 1400);
    return {
      id: `evt_${Date.now()}`,
      title: 'Prêmio de Inovação Digital',
      description: `Sua empresa ganhou destaque em inovação B2B e recebeu um incentivo de +$${grant.toLocaleString('pt-BR')}!`,
      type: 'grant',
      daysLeft: 4,
      resolved: false,
      rewardCash: grant,
    };
  }
}

export interface TickEvents {
  completedContracts: {
    title: string;
    payout: number;
    xp: number;
    earlyBonus: boolean;
    latePenalty: boolean;
    bugsRemaining: number;
    vipUnlocked?: string;
    sustentationCreated?: number;
  }[];
  cancelledContracts: string[];
  leveledUp?: number;
  monthSettled?: MonthlyReport;
  newEvent?: MarketEvent;
  newSupportTicket?: SupportTicket;
  expiredSupportTicket?: string;
  productUpgraded?: { name: string; level: number };
  auditResult?: { passed: boolean; contractTitle: string; amount: number; usedReserve?: boolean };
  economyChanged?: EconomyPhase;
  investorOutcome?: { success: boolean; roundName: string };
  newLawsuit?: LawsuitCase;
  lawsuitResolved?: { title: string; side: 'incoming' | 'outgoing'; won: boolean; amount: number };
  achievementsUnlocked: string[];
  goalsCompleted: string[];
  victory?: boolean;
  bankrupt?: boolean;
}

export function advanceSimulation(
  state: GameState,
  dt: number,
): { next: GameState; events: TickEvents } {
  const events: TickEvents = {
    completedContracts: [],
    cancelledContracts: [],
    achievementsUnlocked: [],
    goalsCompleted: [],
  };
  if (state.screen !== 'playing' || state.speed === 0) {
    return { next: state, events };
  }

  const simDt = dt * state.speed;
  const DAYS_PER_MONTH = 15;
  const SECONDS_PER_DAY = 2.4;

  let next = { ...state };
  let dayProgress = next.dayProgress + simDt / SECONDS_PER_DAY;
  let day = next.day;
  let month = next.month;
  let cash = next.cash;
  let emergencyReserve = next.emergencyReserve || 0;
  let timeOfDay = next.dayNightAuto
    ? (next.timeOfDay + (simDt / (SECONDS_PER_DAY * 6))) % 1
    : next.timeOfDay;
  let moraleBonusDays = next.moraleBonusDays;
  let marketBoomDays = next.marketBoomDays;
  let serverPenaltyDays = next.serverPenaltyDays;
  let refactoringDaysLeft = next.refactoringDaysLeft;
  let techDebt = next.techDebt;
  let reputation = next.reputation;
  let vipClients = [...next.vipClients];
  let economyPhase = next.economyPhase;
  let economyDaysLeft = next.economyDaysLeft;
  let saasBoostBonus = next.saasBoostBonus;
  let unpaidSalaries = next.unpaidSalaries;
  let activeLoans = next.activeLoans.map((l) => ({ ...l }));
  let freelancers = next.freelancers.map((f) => ({ ...f }));
  let sustentationContracts = (next.sustentationContracts || []).map((s) => ({ ...s }));
  let supportTickets = (next.supportTickets || []).map((t) => ({ ...t }));
  const ownProducts: Record<OwnProductId, OwnProductState> = {
    saas_erp: { ...(next.ownProducts?.saas_erp || createDefaultOwnProducts().saas_erp) },
    social_network: { ...(next.ownProducts?.social_network || createDefaultOwnProducts().social_network) },
    ai_company: { ...(next.ownProducts?.ai_company || createDefaultOwnProducts().ai_company) },
  };
  let activeBuildProductId = next.activeBuildProductId;

  let totalExpenses = next.stats.totalExpenses;
  let totalRevenue = next.stats.totalRevenue;
  let currentMonthContractRev = next.currentMonthContractRev;
  let creditScore = next.creditScore;
  let loanLockMonths = next.loanLockMonths;
  let financialHistory = [...next.financialHistory];
  let activeEvent = next.activeEvent ? { ...next.activeEvent } : null;
  let candidates = next.candidates;
  let activeInvestorGoal = next.activeInvestorGoal ? { ...next.activeInvestorGoal } : null;
  let ipoDone = next.ipoDone;
  let stockPrice = next.stockPrice;
  let celebrationDaysLeft = next.celebrationDaysLeft || 0;
  let gameJamBoostDays = next.gameJamBoostDays || 0;
  let marketingBoostDays = next.marketingBoostDays || 0;
  const activityCooldowns = { ...createDefaultActivityCooldowns(), ...(next.activityCooldowns || {}) };
  let activeLawsuits = (next.activeLawsuits || []).map((l) => ({ ...l }));
  let lawsuitOpportunities = [...(next.lawsuitOpportunities || [])];
  let lawsuitsWon = next.lawsuitsWon || 0;
  let lawsuitsLost = next.lawsuitsLost || 0;
  const livingEconomy: LivingEconomyState = {
    ...(next.livingEconomy || createInitialLivingEconomy()),
    newsFeed: [...(next.livingEconomy?.newsFeed || createInitialLivingEconomy().newsFeed)],
  };
  const stockQuotes: Record<string, { price: number; prevPrice: number }> = {
    ...(next.stockQuotes || createDefaultStockQuotes()),
  };

  const { slaPercent } = computeServerMetrics(next);
  const securityLevel = computeEffectiveSecurity(next);
  const megaActive = hasStateMegaActive(next);

  const pushEconNews = (text: string, tone: 'good' | 'bad' | 'neutral') => {
    livingEconomy.newsFeed = [
      { id: `news_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`, day, month, text, tone },
      ...livingEconomy.newsFeed,
    ].slice(0, 6);
  };

  // Advance days & check monthly settlement
  while (dayProgress >= 1) {
    dayProgress -= 1;
    day += 1;
    if (moraleBonusDays > 0) moraleBonusDays -= 1;
    if (marketBoomDays > 0) marketBoomDays -= 1;
    if (serverPenaltyDays > 0) serverPenaltyDays -= 1;
    if (celebrationDaysLeft > 0) celebrationDaysLeft -= 1;
    if (gameJamBoostDays > 0) gameJamBoostDays -= 1;
    if (marketingBoostDays > 0) marketingBoostDays -= 1;
    (Object.keys(activityCooldowns) as OfficeActivityId[]).forEach((k) => {
      if (activityCooldowns[k] > 0) activityCooldowns[k] -= 1;
    });

    if (refactoringDaysLeft > 0) {
      refactoringDaysLeft -= 1;
      techDebt = Math.max(0, techDebt - 9);
    }

    // Living Economy daily ticks: Selic interest, Market Index, Hot Sector & Rival Stock Quotes
    const idxDrift =
      (economyPhase === 'expansao' ? 0.55 : economyPhase === 'recessao' ? -0.55 : 0.05) +
      (Math.random() - 0.5) * 3.4;
    livingEconomy.marketIndex = Number(
      Math.max(70, Math.min(260, livingEconomy.marketIndex + idxDrift)).toFixed(1),
    );
    const targetSelic = economyPhase === 'expansao' ? 7.5 : economyPhase === 'recessao' ? 16.5 : 10.5;
    livingEconomy.interestRatePct = Number(
      Math.max(
        5.5,
        Math.min(19.5, livingEconomy.interestRatePct + (targetSelic - livingEconomy.interestRatePct) * 0.08 + (Math.random() - 0.5) * 0.35),
      ).toFixed(2),
    );
    livingEconomy.hotSectorDaysLeft -= 1;
    if (livingEconomy.hotSectorDaysLeft <= 0) {
      const nextSec = SPECIALTIES[Math.floor(Math.random() * SPECIALTIES.length)];
      livingEconomy.hotSector = nextSec;
      livingEconomy.hotSectorDaysLeft = 14 + Math.floor(Math.random() * 8);
      livingEconomy.taxClimatePct = Number((0.92 + Math.random() * 0.22).toFixed(2));
      pushEconNews(`Setor ${nextSec} está superaquecido! Contratos de ${nextSec} pagam +25% bônus.`, 'good');
    }
    for (const r of RIVAL_COMPANIES) {
      const cur = stockQuotes[r.id] || { price: Math.max(4, r.baseValuation / 5000), prevPrice: 4 };
      const sectorBonus = r.specialty === livingEconomy.hotSector ? 0.008 : 0;
      const macroPush = economyPhase === 'expansao' ? 0.006 : economyPhase === 'recessao' ? -0.007 : 0.001;
      const deltaPct = macroPush + sectorBonus + (Math.random() - 0.49) * 0.055;
      const nextP = Number(Math.max(2, cur.price * (1 + deltaPct)).toFixed(2));
      stockQuotes[r.id] = { price: nextP, prevPrice: cur.price };
    }

    // Active Lawsuits daily countdown & verdict resolution
    const remainingLawsuits: LawsuitCase[] = [];
    for (const suit of activeLawsuits) {
      suit.daysLeft -= 1;
      if (suit.daysLeft <= 0) {
        const winChance = computeLawsuitWinChance({ ...next, techDebt, reputation }, suit.baseWinChance);
        const won = Math.random() < winChance;
        if (suit.side === 'incoming') {
          if (won) {
            const comp = Math.round(suit.claimAmount * 0.25);
            cash += comp;
            totalRevenue += comp;
            reputation = Math.min(100, reputation + 4);
            lawsuitsWon += 1;
            celebrationDaysLeft = Math.max(celebrationDaysLeft, 2);
            events.lawsuitResolved = { title: suit.title, side: 'incoming', won: true, amount: comp };
            pushEconNews(`Vitória no tribunal contra ${suit.opponent}! Indenização +$${comp.toLocaleString('pt-BR')}.`, 'good');
          } else {
            const fine = suit.claimAmount;
            if (emergencyReserve >= fine) {
              emergencyReserve -= fine;
            } else {
              cash -= fine - emergencyReserve;
              emergencyReserve = 0;
            }
            totalExpenses += fine;
            reputation = Math.max(5, reputation - 5);
            lawsuitsLost += 1;
            events.lawsuitResolved = { title: suit.title, side: 'incoming', won: false, amount: fine };
            pushEconNews(`Derrota judicial para ${suit.opponent}: -$${fine.toLocaleString('pt-BR')}.`, 'bad');
          }
        } else {
          if (won) {
            cash += suit.claimAmount;
            totalRevenue += suit.claimAmount;
            reputation = Math.min(100, reputation + 4);
            lawsuitsWon += 1;
            celebrationDaysLeft = Math.max(celebrationDaysLeft, 2);
            events.lawsuitResolved = { title: suit.title, side: 'outgoing', won: true, amount: suit.claimAmount };
            pushEconNews(`Processo vencido contra ${suit.opponent}: +$${suit.claimAmount.toLocaleString('pt-BR')}!`, 'good');
          } else {
            reputation = Math.max(5, reputation - 2);
            lawsuitsLost += 1;
            events.lawsuitResolved = { title: suit.title, side: 'outgoing', won: false, amount: suit.legalFee };
            pushEconNews(`Ação contra ${suit.opponent} arquivada sem indenização.`, 'bad');
          }
        }
      } else {
        remainingLawsuits.push(suit);
      }
    }
    activeLawsuits = remainingLawsuits;

    // Spawn occasional incoming lawsuit based on techDebt, security, SLA or Big Tech exposure
    const suitRisk =
      (next.month >= 2 || next.level >= 2) &&
      activeLawsuits.length < 3 &&
      Math.random() <
        0.022 +
          (techDebt > 35 ? 0.025 : 0) +
          (securityLevel < 55 ? 0.02 : 0) +
          (slaPercent < 90 ? 0.02 : 0);
    if (suitRisk) {
      const val = computeCompanyValuation({ ...next, cash, emergencyReserve });
      const scale = Math.max(2400, Math.min(val * 0.055, 8500000));
      const templates = [
        {
          title: 'Ação de Quebra de SLA & Atraso',
          opponent: vipClients[0] || 'Cliente Corporativo B2B',
          reason: 'Instabilidade ou atraso em entregas gerou pedido de reparação.',
          mult: 0.9,
          win: 0.42,
        },
        {
          title: 'Reclamação de Patente & Código Aberto',
          opponent: RIVAL_COMPANIES[Math.min(RIVAL_COMPANIES.length - 1, Math.floor(next.level / 2))].name,
          reason: 'Concorrente alega uso indevido de biblioteca proprietária.',
          mult: 1.15,
          win: 0.36,
        },
        {
          title: 'Autuação Trabalhista / Crunch',
          opponent: 'Sindicato Tech Regional',
          reason: 'Excesso de horas sem pausas gerou multa trabalhista.',
          mult: 0.75,
          win: 0.45,
        },
        {
          title: 'Notificação LGPD & Privacidade',
          opponent: 'Agência Nacional de Dados',
          reason: 'Auditoria aponta necessidade de adequação imediata de dados.',
          mult: 1.25,
          win: 0.34,
        },
      ];
      const pick = templates[Math.floor(Math.random() * templates.length)];
      const claimAmount = Math.round(scale * pick.mult * (0.85 + Math.random() * 0.35));
      const newSuit: LawsuitCase = {
        id: `suit_in_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        side: 'incoming',
        title: pick.title,
        opponent: pick.opponent,
        reason: pick.reason,
        claimAmount,
        legalFee: Math.max(400, Math.round(claimAmount * 0.08)),
        daysLeft: 6,
        totalDays: 6,
        baseWinChance: pick.win,
      };
      activeLawsuits.push(newSuit);
      events.newLawsuit = newSuit;
      pushEconNews(`Novo processo recebido de ${newSuit.opponent} ($${claimAmount.toLocaleString('pt-BR')}).`, 'bad');
    }

    freelancers = freelancers
      .map((f) => ({ ...f, daysLeft: f.daysLeft - 1 }))
      .filter((f) => f.daysLeft > 0);

    // Support Tickets daily countdown & spawn
    const aliveTickets: SupportTicket[] = [];
    for (const tk of supportTickets) {
      tk.daysLeft -= 1;
      if (tk.daysLeft <= 0) {
        reputation = Math.max(5, reputation - 5);
        if (sustentationContracts.length > 0) {
          sustentationContracts.shift();
        }
        events.expiredSupportTicket = tk.clientName;
      } else {
        aliveTickets.push(tk);
      }
    }
    supportTickets = aliveTickets;

    if (sustentationContracts.length > 0 && supportTickets.length < 3 && Math.random() < 0.08) {
      const targetSus =
        sustentationContracts[Math.floor(Math.random() * sustentationContracts.length)];
      const tpl = SUPPORT_ISSUE_TEMPLATES[Math.floor(Math.random() * SUPPORT_ISSUE_TEMPLATES.length)];
      const newTicket: SupportTicket = {
        id: `tkt_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        clientName: targetSus.clientName,
        contractTitle: targetSus.title,
        issue: tpl.issue,
        cost: Math.round(tpl.cost * (1 + (next.level - 1) * 0.18)),
        rewardCash: Math.round(tpl.rewardCash * (1 + (next.level - 1) * 0.22)),
        daysLeft: 5,
      };
      supportTickets.push(newTicket);
      events.newSupportTicket = newTicket;
    }

    // Macroeconomy cycle
    economyDaysLeft -= 1;
    if (economyDaysLeft <= 0) {
      const phases: EconomyPhase[] = ['expansao', 'estavel', 'recessao'];
      const others = phases.filter((p) => p !== economyPhase);
      economyPhase = others[Math.floor(Math.random() * others.length)];
      economyDaysLeft = 28 + Math.floor(Math.random() * 14);
      events.economyChanged = economyPhase;
    }

    if (activeEvent) {
      activeEvent.daysLeft -= 1;
      if (activeEvent.daysLeft <= 0) {
        activeEvent = null;
      }
    } else {
      const spawned = maybeSpawnEvent({ ...next, day, month, activeEvent });
      if (spawned) {
        activeEvent = spawned;
        events.newEvent = spawned;
      }
    }

    if (day > DAYS_PER_MONTH) {
      day = 1;
      month += 1;
      if (loanLockMonths > 0) loanLockMonths -= 1;
      candidates = generateCandidatePool(next.level, 4);

      const salariesDue = unpaidSalaries > 0 ? unpaidSalaries : computeMonthlyPayroll(next);
      const officeSpec = OFFICE_TIERS.find((o) => o.tier === next.officeTier) || OFFICE_TIERS[0];
      const officeRent = officeSpec.monthlyRent;
      const aiCost = computeMonthlyAiCost(next);
      const saasRev = computeMonthlySaasRevenue(next);
      const sustRev = computeMonthlySustentationRevenue({ ...next, sustentationContracts });
      const reserveRate = Math.min(0.035, Math.max(0.015, (livingEconomy.interestRatePct / 10.5) * 0.025));
      const reserveYield = Math.round(
        Math.min(emergencyReserve, 500000) * reserveRate + Math.max(0, emergencyReserve - 500000) * (reserveRate * 0.4),
      );
      emergencyReserve += reserveYield;

      sustentationContracts = sustentationContracts
        .map((s) => ({ ...s, monthsLeft: s.monthsLeft - 1 }))
        .filter((s) => s.monthsLeft > 0);

      const saasCost = computeMonthlySaasServerCost(next);
      const secCost = computeMonthlySecurityCost(next);
      const lawyerCost = computeMonthlyLawyerCost(next);
      const serverUpkeep = next.serverMonthlyUpkeep;
      const benefitsCost = computeMonthlyBenefitsCost(next);
      const branchesCost = computeMonthlyBranchesCost(next);
      let loanPayments = 0;

      const updatedLoans: ActiveLoan[] = [];
      for (const loan of activeLoans) {
        const pay = Math.min(loan.monthlyPayment, loan.remainingBalance);
        loanPayments += pay;
        loan.remainingBalance -= pay;
        loan.installmentsLeft -= 1;
        if (loan.installmentsLeft > 0 && loan.remainingBalance > 1) {
          updatedLoans.push(loan);
        }
      }
      activeLoans = updatedLoans;

      const grossMonthRev = currentMonthContractRev + saasRev + sustRev + reserveYield;
      const fixedOps =
        salariesDue +
        officeRent +
        aiCost +
        saasCost +
        serverUpkeep +
        secCost +
        lawyerCost +
        benefitsCost +
        branchesCost;
      const taxableProfit = Math.max(0, grossMonthRev - fixedOps);
      // Progressive Corporate & Big Tech Tax (14% up to 32%) modified by Tax Climate and Financial Lawyer planning!
      const baseTaxRate =
        taxableProfit >= 5000000
          ? 0.32
          : taxableProfit >= 500000
          ? 0.26
          : taxableProfit >= 50000
          ? 0.2
          : 0.14;
      const activeLawyer = LAWYER_TIERS.find((l) => l.tier === next.lawyerTier);
      const lawyerTaxCut = activeLawyer ? activeLawyer.taxReduction : 0;
      const effectiveTaxRate = baseTaxRate * livingEconomy.taxClimatePct * (1 - lawyerTaxCut);
      const taxes = Math.round(taxableProfit * effectiveTaxRate);

      const afterTaxOperating = grossMonthRev - fixedOps - taxes;
      const plrCost =
        next.benefits.includes('plr') && afterTaxOperating > 0
          ? Math.round(afterTaxOperating * 0.08)
          : 0;
      const dividendsPaid =
        next.equitySold > 0 && afterTaxOperating - plrCost > 0
          ? Math.round((afterTaxOperating - plrCost) * (next.equitySold / 100))
          : 0;

      const totalBill = fixedOps + loanPayments + taxes + plrCost + dividendsPaid;
      cash += saasRev + sustRev - totalBill;
      totalRevenue += saasRev + sustRev + reserveYield;
      totalExpenses += totalBill;
      unpaidSalaries = computeMonthlyPayroll(next);

      // Auto-cover negative cash from Emergency Reserve if available!
      if (cash < 0 && emergencyReserve > 0) {
        const cover = Math.min(emergencyReserve, Math.abs(cash));
        emergencyReserve -= cover;
        cash += cover;
      }

      if (next.benefits.includes('plr')) {
        reputation = Math.min(100, reputation + 2);
      }

      if (loanPayments > 0) {
        if (cash >= 0) {
          creditScore = Math.min(950, creditScore + 18);
        } else {
          creditScore = Math.max(300, creditScore - 55);
          if (creditScore < 450) loanLockMonths = 2;
        }
      }

      if (activeInvestorGoal && !activeInvestorGoal.achieved) {
        if (grossMonthRev >= activeInvestorGoal.targetMonthlyRevenue) {
          activeInvestorGoal.achieved = true;
          creditScore = Math.min(950, creditScore + 45);
          reputation = Math.min(100, reputation + 5);
          events.investorOutcome = { success: true, roundName: activeInvestorGoal.roundName };
          activeInvestorGoal = null;
        } else {
          activeInvestorGoal.monthsLeft -= 1;
          if (activeInvestorGoal.monthsLeft <= 0) {
            creditScore = Math.max(300, creditScore - 40);
            reputation = Math.max(10, reputation - 6);
            events.investorOutcome = { success: false, roundName: activeInvestorGoal.roundName };
            activeInvestorGoal = null;
          }
        }
      }

      const netProfit = grossMonthRev - totalBill;
      next.consecutiveProfitMonths = netProfit > 0 ? next.consecutiveProfitMonths + 1 : 0;

      if (ipoDone) {
        const val = computeCompanyValuation({ ...next, cash, emergencyReserve });
        const profitBoost = netProfit > 0 ? 1.04 : 0.94;
        stockPrice = Math.max(
          5,
          Number(((val / next.sharesOutstanding) * profitBoost * (0.96 + Math.random() * 0.08)).toFixed(2)),
        );
      }

      const report: MonthlyReport = {
        month: month - 1,
        contractRevenue: currentMonthContractRev,
        saasRevenue: saasRev,
        sustentationRevenue: sustRev,
        reserveYield,
        salaries: salariesDue,
        aiAndServerCosts: officeRent + aiCost + saasCost + serverUpkeep + secCost,
        benefitsAndBranches: benefitsCost + branchesCost + plrCost + lawyerCost,
        dividendsPaid,
        loanPayments,
        taxes,
        netProfit,
      };
      financialHistory = [...financialHistory.slice(-7), report];
      currentMonthContractRev = 0;
      lawsuitOpportunities = generateOutgoingLawsuitOpportunities(
        next.level,
        computeCompanyValuation({ ...next, cash, emergencyReserve }),
        next.acquiredRivals,
        month,
      );
      events.monthSettled = report;
    }
  }

  // Update employee energy, quarterly market salary inflation & PC hardware wear
  const furn = computeFurnitureBonuses(next);
  const ben = computeBenefitBonuses(next);
  const workingCount = next.activeContracts.length;
  const quarterlyRaise =
    events.monthSettled && month % 3 === 1
      ? next.benefits.includes('health_plan')
        ? 1.035
        : 1.065
      : 1.0;

  const employees = next.employees.map((emp) => {
    let energy = emp.energy;
    const isWorking = workingCount > 0 || emp.assignment === 'refactor' || emp.assignment === 'saas';
    if (isWorking) {
      const workaholicDrain = emp.trait === 'workaholic' ? 1.25 : 1.0;
      const drainRate = Math.max(
        0.32,
        1.25 * workaholicDrain * (1 - (furn.energyRecovery + ben.energyRecoveryBonus) * 0.4),
      );
      energy = Math.max(8, energy - drainRate * simDt);
    } else {
      const recRate = 4.5 * (1 + furn.energyRecovery + ben.energyRecoveryBonus);
      energy = Math.min(100, energy + recRate * simDt);
    }
    return {
      ...emp,
      energy,
      monthlySalary:
        quarterlyRaise > 1 ? Math.round(emp.monthlySalary * quarterlyRaise) : emp.monthlySalary,
    };
  });

  const desks = next.desks.map((d) => {
    if (!d.employeeId || (workingCount === 0 && refactoringDaysLeft === 0)) return d;
    const wearDelta = (0.88 / SECONDS_PER_DAY) * simDt;
    return { ...d, health: Math.max(5, d.health - wearDelta) };
  });

  // Dedicated dev roles (refactor & own product building) when not in 100% State Mega or Sprint Refactor
  let refactorDevsOutput = 0;
  let productDevsOutput = 0;
  if (refactoringDaysLeft === 0 && !megaActive) {
    for (const emp of employees) {
      if (emp.assignment === 'refactor') {
        const mult = emp.trait === 'fast_learner' ? 1.35 : 1.0;
        refactorDevsOutput += computeEmployeeOutput(emp, next) * 0.08 * mult;
      } else if (emp.assignment === 'saas') {
        productDevsOutput += computeEmployeeOutput(emp, next);
      }
    }
  }
  if (refactorDevsOutput > 0) {
    techDebt = Math.max(0, techDebt - refactorDevsOutput * simDt);
  }

  // Build proprietary venture simultaneously while serving clients!
  if (!megaActive && refactoringDaysLeft === 0) {
    const buildCandidates = (Object.values(ownProducts) as OwnProductState[]).filter(
      (p) => p.buildingLevel !== null,
    );
    const targetProd =
      (activeBuildProductId && ownProducts[activeBuildProductId]?.buildingLevel !== null
        ? ownProducts[activeBuildProductId]
        : buildCandidates[0]) || null;

    if (targetProd && targetProd.buildingLevel !== null) {
      const passiveShare = employees.reduce((s, e) => s + computeEmployeeOutput(e, next), 0) * 0.14;
      const buildOutput = productDevsOutput * 1.15 + passiveShare;
      targetProd.buildProgress += buildOutput * simDt;
      if (targetProd.buildProgress >= targetProd.buildTarget) {
        targetProd.level = targetProd.buildingLevel;
        targetProd.buildingLevel = null;
        targetProd.buildProgress = 0;
        targetProd.buildTarget = 0;
        const spec = OWN_PRODUCTS_CATALOG.find((s) => s.id === targetProd.id);
        if (spec) {
          events.productUpgraded = { name: spec.name, level: targetProd.level };
        }
        if (activeBuildProductId === targetProd.id) {
          const another = (Object.values(ownProducts) as OwnProductState[]).find(
            (p) => p.id !== targetProd.id && p.buildingLevel !== null,
          );
          activeBuildProductId = another ? another.id : null;
        }
      }
    } else if (productDevsOutput > 0 && (next.saasTier > 0 || Object.values(ownProducts).some((p) => p.level > 0))) {
      saasBoostBonus = Math.min(0.65, saasBoostBonus + 0.004 * simDt);
    }
  }

  // Bug mitigation rate
  const aiSpec = next.aiActive ? AI_TIERS.find((a) => a.tier === next.aiTier) : null;
  let bugReduction = (aiSpec?.bugReduction || 0) + furn.bugReduction + (gameJamBoostDays > 0 ? 0.3 : 0);
  if (next.unlockedTechs.includes('cicd_pipeline')) bugReduction += 0.35;
  const qaCount = employees.filter((e) => e.trait === 'qa_guru').length;
  bugReduction += Math.min(0.35, qaCount * 0.14);
  bugReduction = Math.min(0.95, bugReduction);
  const autoCleanBugs = next.aiActive && next.aiTier >= 3;

  // Advance ALL active contracts simultaneously!
  let xp = next.xp;
  let level = next.level;
  let xpToNext = next.xpToNext;
  let contractsCompleted = next.stats.contractsCompleted;
  let earlyDeliveries = next.stats.earlyDeliveries;
  let availableContracts = next.availableContracts;
  let stateMegaCompleted = next.stateMegaCompleted || false;

  const remainingContracts: ActiveContract[] = [];
  const activeCount = Math.max(1, next.activeContracts.length);
  const branchOutputPerCtr = computeBranchesPassiveOutput(next) / activeCount;

  for (const ctr of next.activeContracts) {
    const updated = { ...ctr };
    let ctrProd = branchOutputPerCtr;

    if (refactoringDaysLeft === 0) {
      for (const emp of employees) {
        if (updated.offer.isStateMega) {
          // 100% of company focuses on the $100M State contract!
          ctrProd += computeEmployeeOutput(emp, next, updated.offer.category) * 1.1;
          continue;
        }
        if (emp.assignment === 'refactor' || emp.assignment === 'saas') continue;
        if (emp.assignment === updated.id) {
          ctrProd += computeEmployeeOutput(emp, next, updated.offer.category) * 1.12;
        } else if (emp.assignment === 'auto' || !next.activeContracts.some((c) => c.id === emp.assignment)) {
          ctrProd += computeEmployeeOutput(emp, next, updated.offer.category) / activeCount;
        }
      }

      for (const fl of freelancers) {
        if (fl.contractId === updated.id || updated.offer.isStateMega) {
          ctrProd += fl.outputPerSec * (fl.specialty === updated.offer.category ? 1.25 : 1.0);
        } else if (fl.contractId === 'auto' || !next.activeContracts.some((c) => c.id === fl.contractId)) {
          ctrProd += fl.outputPerSec / activeCount;
        }
      }
    }

    const workDelta = ctrProd * simDt;
    updated.progress += workDelta;
    updated.daysElapsed += simDt / SECONDS_PER_DAY;

    // Surprise Quality & LGPD Audit check mid-contract on Large / Enterprise / State projects
    if (
      !updated.audited &&
      updated.progress / updated.offer.workRequired >= 0.48 &&
      (updated.offer.tag === 'Grande Porte' ||
        updated.offer.category === 'Enterprise' ||
        updated.offer.isStateMega)
    ) {
      updated.audited = true;
      if (updated.offer.isStateMega || Math.random() < 0.65) {
        const cleanPass = techDebt <= 22 && securityLevel >= 65;
        if (cleanPass) {
          const bonus = Math.round(updated.effectivePayout * (updated.offer.isStateMega ? 0.04 : 0.1));
          cash += bonus;
          totalRevenue += bonus;
          reputation = Math.min(100, reputation + 4);
          events.auditResult = { passed: true, contractTitle: updated.offer.title, amount: bonus };
        } else {
          const fine = Math.round(updated.effectivePayout * (updated.offer.isStateMega ? 0.03 : 0.08));
          let usedReserve = false;
          if (emergencyReserve >= fine) {
            emergencyReserve -= fine;
            usedReserve = true;
          } else {
            const rem = fine - emergencyReserve;
            if (emergencyReserve > 0) usedReserve = true;
            emergencyReserve = 0;
            cash -= rem;
          }
          totalExpenses += fine;
          reputation = Math.max(5, reputation - 5);
          events.auditResult = {
            passed: false,
            contractTitle: updated.offer.title,
            amount: fine,
            usedReserve,
          };
        }
      }
    }

    const debtBugPenalty = 1 + techDebt * 0.006;
    if (
      refactoringDaysLeft === 0 &&
      !autoCleanBugs &&
      Math.random() < (workDelta / 100) * updated.offer.bugRate * debtBugPenalty * (1 - bugReduction)
    ) {
      updated.bugs += 1;
    } else if (autoCleanBugs && updated.bugs > 0 && Math.random() < 0.25) {
      updated.bugs = Math.max(0, updated.bugs - 1);
    }

    if (updated.daysElapsed > updated.offer.deadlineDays * 1.65) {
      const breachPenalty = Math.round(updated.offer.upfrontCost * 0.8);
      if (emergencyReserve >= breachPenalty) {
        emergencyReserve -= breachPenalty;
      } else {
        cash -= breachPenalty - emergencyReserve;
        emergencyReserve = 0;
      }
      totalExpenses += breachPenalty;
      reputation = Math.max(5, reputation - 12);
      vipClients = vipClients.filter((c) => c !== updated.offer.client);
      events.cancelledContracts.push(updated.offer.title);
      continue;
    }

    if (updated.progress >= updated.offer.workRequired) {
      const earlyBonus =
        !updated.offer.isStateMega && updated.daysElapsed <= updated.offer.deadlineDays * 0.75;
      const daysLate = Math.max(0, Math.floor(updated.daysElapsed - updated.offer.deadlineDays));
      const latePenalty = daysLate > 0;
      const deadlineMult = earlyBonus
        ? 1.16
        : latePenalty
        ? Math.max(0.6, 1 - daysLate * 0.045)
        : 1.0;
      const bugMult = Math.max(0.65, 1 - updated.bugs * 0.045);

      const finalPayout = Math.round(updated.effectivePayout * deadlineMult * bugMult);
      const xpGain = updated.offer.xpReward;

      cash += finalPayout;
      totalRevenue += finalPayout;
      currentMonthContractRev += finalPayout;
      contractsCompleted += 1;
      if (earlyBonus) earlyDeliveries += 1;
      if (updated.offer.isStateMega) stateMegaCompleted = true;
      xp += xpGain;

      const debtMult = next.unlockedTechs.includes('cicd_pipeline') ? 0.7 : 1.0;
      const fastLearners = employees.filter((e) => e.trait === 'fast_learner').length;
      const learnerReduction = Math.max(0.5, 1 - fastLearners * 0.12);
      const debtGain =
        (updated.bugs * 3.5 + (updated.offer.tag === 'Urgente' ? 4 : 0)) * debtMult * learnerReduction;
      techDebt = Math.min(100, techDebt + debtGain);

      let vipUnlocked: string | undefined;
      let sustentationCreated: number | undefined;
      if (!latePenalty && updated.bugs === 0) {
        reputation = Math.min(100, reputation + (earlyBonus ? 6 : 4));
        if (!vipClients.includes(updated.offer.client) && (earlyBonus || Math.random() < 0.45)) {
          vipClients.push(updated.offer.client);
          vipUnlocked = updated.offer.client;
        }
        if (!updated.offer.isStateMega && sustentationContracts.length < 6 && Math.random() < 0.65) {
          const susMrr = Math.max(450, Math.round(finalPayout * 0.065));
          sustentationContracts.push({
            id: `sus_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
            clientName: updated.offer.client,
            title: `Sustentação: ${updated.offer.title}`,
            monthlyRevenue: susMrr,
            monthsLeft: 6,
          });
          sustentationCreated = susMrr;
        }
      } else if (latePenalty) {
        reputation = Math.max(5, reputation - 3);
      }

      for (const emp of employees) {
        emp.xp += Math.round(xpGain * (emp.trait === 'fast_learner' ? 0.5 : 0.35));
      }

      events.completedContracts.push({
        title: updated.offer.title,
        payout: finalPayout,
        xp: xpGain,
        earlyBonus,
        latePenalty,
        bugsRemaining: updated.bugs,
        vipUnlocked,
        sustentationCreated,
      });

      while (xp >= xpToNext) {
        xp -= xpToNext;
        level += 1;
        xpToNext = xpForLevel(level);
        events.leveledUp = level;
      }
    } else {
      remainingContracts.push(updated);
    }
  }

  const activeIdSet = new Set(remainingContracts.map((c) => c.id));
  const sanitizedEmployees = employees.map((e) =>
    e.assignment !== 'auto' &&
    e.assignment !== 'refactor' &&
    e.assignment !== 'saas' &&
    !activeIdSet.has(e.assignment)
      ? { ...e, assignment: 'auto' }
      : e,
  );

  if (
    events.completedContracts.length > 0 ||
    events.cancelledContracts.length > 0 ||
    events.economyChanged
  ) {
    availableContracts = generateContractOffers(
      level,
      next.unlockedTechs,
      marketBoomDays > 0,
      economyPhase,
      vipClients,
      reputation,
    );
  }

  const postMetrics = computeServerMetrics({ ...next, ownProducts });

  next = {
    ...next,
    cash,
    emergencyReserve,
    timeOfDay,
    level,
    xp,
    xpToNext,
    day,
    month,
    dayProgress,
    moraleBonusDays,
    marketBoomDays,
    serverPenaltyDays,
    refactoringDaysLeft,
    techDebt: Number(techDebt.toFixed(1)),
    reputation,
    vipClients,
    economyPhase,
    economyDaysLeft,
    slaPercent: postMetrics.slaPercent,
    securityLevel,
    saasBoostBonus,
    unpaidSalaries,
    activeLoans,
    freelancers,
    sustentationContracts,
    supportTickets,
    ownProducts,
    activeBuildProductId,
    candidates,
    activeInvestorGoal,
    ipoDone,
    stockPrice,
    creditScore,
    loanLockMonths,
    currentMonthContractRev,
    financialHistory,
    activeEvent,
    desks,
    employees: sanitizedEmployees,
    activeContracts: remainingContracts,
    availableContracts,
    stateMegaCompleted,
    activeLawsuits,
    lawsuitOpportunities,
    lawsuitsWon,
    lawsuitsLost,
    livingEconomy,
    stockQuotes,
    activityCooldowns,
    celebrationDaysLeft,
    gameJamBoostDays,
    marketingBoostDays,
    stats: {
      ...next.stats,
      contractsCompleted,
      totalRevenue,
      totalExpenses,
      earlyDeliveries,
    },
  };

  const ach = checkAchievements(next);
  if (ach.newlyUnlocked.length > 0) {
    next = {
      ...next,
      cash: next.cash + ach.bonusCash,
      unlockedAchievements: [...next.unlockedAchievements, ...ach.newlyUnlocked],
    };
    events.achievementsUnlocked = ach.newlyUnlocked;
  }

  const goals = checkStrategicGoals(next);
  if (goals.newlyCompleted.length > 0) {
    let gXp = next.xp + goals.bonusXp;
    let gLvl = next.level;
    let gNext = next.xpToNext;
    while (gXp >= gNext) {
      gXp -= gNext;
      gLvl += 1;
      gNext = xpForLevel(gLvl);
      events.leveledUp = gLvl;
    }
    next = {
      ...next,
      cash: next.cash + goals.bonusCash,
      xp: gXp,
      level: gLvl,
      xpToNext: gNext,
      completedGoals: [...next.completedGoals, ...goals.newlyCompleted],
    };
    events.goalsCompleted = goals.newlyCompleted;
  }

  if (!next.victoryAcknowledged && next.level >= 10 && next.officeTier >= 4 && next.cash >= 1500000) {
    next = { ...next, screen: 'victory' };
    events.victory = true;
  } else if (next.cash < -12000 && emergencyReserve <= 0) {
    next = { ...next, screen: 'bankrupt' };
    events.bankrupt = true;
  }

  return { next, events };
}

export function startContractAction(
  state: GameState,
  offer: ContractOffer,
): { next: GameState; ok: boolean; error?: string } {
  if (hasStateMegaActive(state)) {
    return {
      next: state,
      ok: false,
      error: 'Megaprojeto Estatal ($100M) ativo! Empresa 100% concentrada nele.',
    };
  }
  const maxSlots = getMaxActiveContracts(state);
  if (state.activeContracts.length >= maxSlots) {
    return {
      next: state,
      ok: false,
      error: `Limite de ${maxSlots} projeto(s) simultâneo(s) atingido!`,
    };
  }
  if (state.employees.length === 0) {
    return { next: state, ok: false, error: 'Contrate pelo menos 1 desenvolvedor.' };
  }
  if (
    offer.requiredPcTier &&
    !state.desks.some((d) => d.employeeId && d.pcTier >= offer.requiredPcTier!)
  ) {
    return {
      next: state,
      ok: false,
      error: `Requer pelo menos 1 dev com PC Nível ${offer.requiredPcTier}+.`,
    };
  }
  if (offer.requiresLgpd && !hasLgpdCertification(state)) {
    return {
      next: state,
      ok: false,
      error: 'Requer Certificação LGPD & ISO-27001 (em Infra & IA).',
    };
  }
  if (state.cash < offer.upfrontCost) {
    return { next: state, ok: false, error: 'Saldo insuficiente para o custo inicial.' };
  }

  const payoutMult = computeContractPayoutMultiplier(state);
  const hotSectorMult = offer.category === state.livingEconomy?.hotSector ? 1.25 : 1.0;
  const effectivePayout = Math.round(offer.payout * payoutMult * hotSectorMult);

  const newContract: ActiveContract = {
    id: `act_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    offer,
    progress: 0,
    daysElapsed: 0,
    effectivePayout,
    bugs: 0,
  };

  const remainingOffers = state.availableContracts.filter((o) => o.id !== offer.id);
  const replenished =
    remainingOffers.length >= 3
      ? remainingOffers
      : generateContractOffers(
          state.level,
          state.unlockedTechs,
          state.marketBoomDays > 0,
          state.economyPhase,
          state.vipClients,
          state.reputation,
        );

  return {
    ok: true,
    next: {
      ...state,
      cash: state.cash - offer.upfrontCost,
      activeContracts: [...state.activeContracts, newContract],
      availableContracts: replenished,
      stats: {
        ...state.stats,
        totalExpenses: state.stats.totalExpenses + offer.upfrontCost,
      },
    },
  };
}

export function startStateMegaContractAction(
  state: GameState,
): { next: GameState; ok: boolean; error?: string } {
  const offer = STATE_MEGA_CONTRACT;
  if (state.stateMegaCompleted) {
    return {
      next: state,
      ok: false,
      error: 'A Licitação Estatal de $100M já foi concluída por esta empresa!',
    };
  }
  if (state.activeContracts.length > 0) {
    return {
      next: state,
      ok: false,
      error: 'Conclua todos os projetos ativos! O Megaprojeto Estatal exige 100% da empresa.',
    };
  }
  if (state.level < offer.minLevel) {
    return { next: state, ok: false, error: `Requer Empresa Nível ${offer.minLevel}+.` };
  }
  if (state.officeTier < 4) {
    return { next: state, ok: false, error: 'Requer Sede Tier 4 (Hub Tech Enterprise).' };
  }
  if (!state.unlockedTechs.includes('ai_proprietary')) {
    return { next: state, ok: false, error: 'Requer tecnologia LLM Proprietário Nexus.' };
  }
  if (!hasLgpdCertification(state)) {
    return { next: state, ok: false, error: 'O Estado exige Certificação LGPD & ISO-27001.' };
  }
  if (!state.desks.some((d) => d.employeeId && d.pcTier >= 5)) {
    return { next: state, ok: false, error: 'Requer pelo menos 1 Terminal Neural Quantum (PC Nv.5).' };
  }
  if (state.cash < offer.upfrontCost) {
    return {
      next: state,
      ok: false,
      error: `Requer $${offer.upfrontCost.toLocaleString('pt-BR')} para garantias e setup estatal.`,
    };
  }

  const megaId = `mega_${Date.now()}`;
  const newContract: ActiveContract = {
    id: megaId,
    offer,
    progress: 0,
    daysElapsed: 0,
    effectivePayout: offer.payout, // Exact $100,000,000 base contract from the State!
    bugs: 0,
  };

  return {
    ok: true,
    next: {
      ...state,
      cash: state.cash - offer.upfrontCost,
      activeContracts: [newContract],
      employees: state.employees.map((e) => ({ ...e, assignment: megaId })),
      stats: {
        ...state.stats,
        totalExpenses: state.stats.totalExpenses + offer.upfrontCost,
      },
    },
  };
}

export function refreshContractsAction(state: GameState): GameState {
  return {
    ...state,
    availableContracts: generateContractOffers(
      state.level,
      state.unlockedTechs,
      state.marketBoomDays > 0,
      state.economyPhase,
      state.vipClients,
      state.reputation,
    ),
  };
}

export function fixContractBugsAction(
  state: GameState,
  contractId: string,
): { next: GameState; ok: boolean; error?: string } {
  const target = state.activeContracts.find((c) => c.id === contractId);
  if (!target || target.bugs <= 0) {
    return { next: state, ok: false, error: 'Nenhum bug pendente neste contrato.' };
  }
  const fixedCount = target.bugs;
  return {
    ok: true,
    next: {
      ...state,
      activeContracts: state.activeContracts.map((c) =>
        c.id === contractId ? { ...c, bugs: 0 } : c,
      ),
      stats: {
        ...state.stats,
        bugsFixed: state.stats.bugsFixed + fixedCount,
      },
    },
  };
}

export function resolveSupportTicketAction(
  state: GameState,
  ticketId: string,
): { next: GameState; ok: boolean; error?: string } {
  const tk = (state.supportTickets || []).find((t) => t.id === ticketId);
  if (!tk) return { next: state, ok: false, error: 'Chamado não encontrado.' };
  if (state.cash < tk.cost) {
    return { next: state, ok: false, error: `Custa $${tk.cost.toLocaleString('pt-BR')} atender o chamado.` };
  }
  return {
    ok: true,
    next: {
      ...state,
      cash: state.cash - tk.cost + tk.rewardCash,
      reputation: Math.min(100, state.reputation + 2),
      supportTickets: state.supportTickets.filter((t) => t.id !== ticketId),
      stats: {
        ...state.stats,
        totalRevenue: state.stats.totalRevenue + tk.rewardCash,
        totalExpenses: state.stats.totalExpenses + tk.cost,
      },
    },
  };
}

export function startBuildOwnProductAction(
  state: GameState,
  productId: OwnProductId,
): { next: GameState; ok: boolean; error?: string } {
  if (hasStateMegaActive(state)) {
    return {
      next: state,
      ok: false,
      error: 'A empresa está 100% focada no Megaprojeto Estatal!',
    };
  }
  const spec = OWN_PRODUCTS_CATALOG.find((p) => p.id === productId);
  if (!spec) return { next: state, ok: false, error: 'Produto inválido.' };
  const current = state.ownProducts?.[productId] || createDefaultOwnProducts()[productId];
  if (current.buildingLevel !== null) {
    return { next: state, ok: false, error: 'Este produto já está em construção!' };
  }
  const nextLvlSpec = spec.levels.find((l) => l.level === current.level + 1);
  if (!nextLvlSpec) {
    return { next: state, ok: false, error: 'Produto já atingiu o nível máximo!' };
  }
  if (state.level < spec.minLevel) {
    return { next: state, ok: false, error: `Requer Empresa Nível ${spec.minLevel}.` };
  }
  if (spec.requiredTechId && !state.unlockedTechs.includes(spec.requiredTechId)) {
    const tech = TECH_TREE.find((t) => t.id === spec.requiredTechId);
    return { next: state, ok: false, error: `Requer tecnologia "${tech?.name}".` };
  }
  if (state.cash < nextLvlSpec.cost) {
    return {
      next: state,
      ok: false,
      error: `Saldo insuficiente ($${nextLvlSpec.cost.toLocaleString('pt-BR')}).`,
    };
  }

  return {
    ok: true,
    next: {
      ...state,
      cash: state.cash - nextLvlSpec.cost,
      activeBuildProductId: state.activeBuildProductId || productId,
      ownProducts: {
        ...state.ownProducts,
        [productId]: {
          ...current,
          buildingLevel: nextLvlSpec.level,
          buildProgress: 0,
          buildTarget: nextLvlSpec.workRequired,
        },
      },
      stats: {
        ...state.stats,
        totalExpenses: state.stats.totalExpenses + nextLvlSpec.cost,
      },
    },
  };
}

export function selectActiveBuildProductAction(
  state: GameState,
  productId: OwnProductId,
): { next: GameState; ok: boolean; error?: string } {
  return {
    ok: true,
    next: { ...state, activeBuildProductId: productId },
  };
}

export function startRefactorSprintAction(
  state: GameState,
): { next: GameState; ok: boolean; error?: string } {
  if (state.techDebt <= 5) {
    return { next: state, ok: false, error: 'Dívida técnica já está controlada!' };
  }
  if (state.refactoringDaysLeft > 0) {
    return { next: state, ok: false, error: 'Sprint de refatoração já está em andamento!' };
  }
  return {
    ok: true,
    next: {
      ...state,
      refactoringDaysLeft: 3,
    },
  };
}

export function setEmployeeAssignmentAction(
  state: GameState,
  empId: string,
  assignment: string,
): { next: GameState; ok: boolean; error?: string } {
  if (hasStateMegaActive(state)) {
    return {
      next: state,
      ok: false,
      error: 'Megaprojeto Estatal ativo: equipe 100% travada nele.',
    };
  }
  return {
    ok: true,
    next: {
      ...state,
      employees: state.employees.map((e) => (e.id === empId ? { ...e, assignment } : e)),
    },
  };
}

export function refreshCandidatesAction(
  state: GameState,
): { next: GameState; ok: boolean; error?: string } {
  const cost = 200;
  if (state.cash < cost) {
    return { next: state, ok: false, error: 'Custa $200 anunciar novas vagas.' };
  }
  return {
    ok: true,
    next: {
      ...state,
      cash: state.cash - cost,
      candidates: generateCandidatePool(state.level, 4),
      stats: {
        ...state.stats,
        totalExpenses: state.stats.totalExpenses + cost,
      },
    },
  };
}

export function recruitCandidateAction(
  state: GameState,
  candidateId: string,
  negotiation: 'lean' | 'standard' | 'premium',
  targetDeskIndex?: number,
): { next: GameState; ok: boolean; error?: string; rejected?: boolean } {
  const cand = state.candidates.find((c) => c.id === candidateId);
  if (!cand) return { next: state, ok: false, error: 'Candidato não encontrado.' };
  if (state.level < cand.minLevel) {
    return { next: state, ok: false, error: `Requer Empresa Nível ${cand.minLevel}.` };
  }
  if (state.cash < cand.hireCost) {
    return { next: state, ok: false, error: 'Saldo insuficiente para contratar.' };
  }

  const freeDesk =
    typeof targetDeskIndex === 'number'
      ? state.desks.find((d) => d.index === targetDeskIndex && !d.employeeId)
      : state.desks.find((d) => !d.employeeId);
  if (!freeDesk) {
    return { next: state, ok: false, error: 'Sem mesas livres! Expanda o escritório.' };
  }

  const remainingCands = state.candidates.filter((c) => c.id !== candidateId);
  const replenished =
    remainingCands.length >= 2 ? remainingCands : generateCandidatePool(state.level, 4);

  if (negotiation === 'lean' && Math.random() > 0.65) {
    return {
      ok: false,
      rejected: true,
      error: `${cand.name} recusou a proposta enxuta (-15%) e saiu do processo!`,
      next: {
        ...state,
        candidates: replenished,
      },
    };
  }

  const salaryMult = negotiation === 'lean' ? 0.85 : negotiation === 'premium' ? 1.12 : 1.0;
  const finalSalary = Math.round(cand.baseSalary * salaryMult);
  const empId = `emp_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`;
  const idx = state.employees.length;

  const newEmp: Employee = {
    id: empId,
    name: cand.name,
    roleId: cand.roleId,
    roleLabel: cand.roleLabel,
    specialty: cand.specialty,
    trait: cand.trait,
    shirtColor: SHIRT_PALETTE[idx % SHIRT_PALETTE.length],
    deskIndex: freeDesk.index,
    baseOutput: cand.baseOutput,
    monthlySalary: finalSalary,
    hiredDay: (state.month - 1) * 15 + state.day,
    energy: 100,
    xp: 0,
    assignment: 'auto',
  };

  return {
    ok: true,
    next: {
      ...state,
      cash: state.cash - cand.hireCost,
      candidates: replenished,
      desks: state.desks.map((d) =>
        d.index === freeDesk.index ? { ...d, employeeId: empId } : d,
      ),
      employees: [...state.employees, newEmp],
      unpaidSalaries: state.unpaidSalaries + finalSalary,
      moraleBonusDays: negotiation === 'premium' ? Math.max(state.moraleBonusDays, 4) : state.moraleBonusDays,
      stats: {
        ...state.stats,
        totalExpenses: state.stats.totalExpenses + cand.hireCost,
      },
    },
  };
}

export function hireEmployeeAction(
  state: GameState,
  roleId: EmployeeRoleId,
  specialty?: ContractCategory,
  targetDeskIndex?: number,
): { next: GameState; ok: boolean; error?: string } {
  const role = ROLE_SPECS.find((r) => r.id === roleId);
  if (!role) return { next: state, ok: false, error: 'Cargo inválido.' };
  if (state.level < role.minLevel) {
    return { next: state, ok: false, error: `Requer Nível ${role.minLevel}.` };
  }
  if (state.cash < role.hireCost) {
    return { next: state, ok: false, error: 'Saldo insuficiente para contratar.' };
  }
  const freeDesk =
    typeof targetDeskIndex === 'number'
      ? state.desks.find((d) => d.index === targetDeskIndex && !d.employeeId)
      : state.desks.find((d) => !d.employeeId);
  if (!freeDesk) {
    return { next: state, ok: false, error: 'Sem mesas livres! Expanda o escritório.' };
  }

  const empId = `emp_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`;
  const idx = state.employees.length;
  const chosenSpec = specialty || SPECIALTIES[idx % SPECIALTIES.length];

  const newEmp: Employee = {
    id: empId,
    name: DEV_NAMES[idx % DEV_NAMES.length],
    roleId: role.id,
    roleLabel: role.label,
    specialty: chosenSpec,
    trait: 'fast_learner',
    shirtColor: SHIRT_PALETTE[idx % SHIRT_PALETTE.length],
    deskIndex: freeDesk.index,
    baseOutput: role.baseOutput,
    monthlySalary: role.monthlySalary,
    hiredDay: (state.month - 1) * 15 + state.day,
    energy: 100,
    xp: 0,
    assignment: 'auto',
  };

  return {
    ok: true,
    next: {
      ...state,
      cash: state.cash - role.hireCost,
      desks: state.desks.map((d) =>
        d.index === freeDesk.index ? { ...d, employeeId: empId } : d,
      ),
      employees: [...state.employees, newEmp],
      unpaidSalaries: state.unpaidSalaries + role.monthlySalary,
      stats: {
        ...state.stats,
        totalExpenses: state.stats.totalExpenses + role.hireCost,
      },
    },
  };
}

export function hireFreelancerAction(
  state: GameState,
  offerId: string,
  contractId: string | 'auto',
): { next: GameState; ok: boolean; error?: string } {
  const spec = FREELANCER_OFFERS.find((f) => f.id === offerId);
  if (!spec) return { next: state, ok: false, error: 'Freelancer inválido.' };
  if (state.level < spec.minLevel) {
    return { next: state, ok: false, error: `Requer Empresa Nível ${spec.minLevel}.` };
  }
  if (state.freelancers.length >= 2) {
    return { next: state, ok: false, error: 'Máximo de 2 freelancers simultâneos.' };
  }
  if (state.cash < spec.cost) {
    return { next: state, ok: false, error: 'Saldo insuficiente para contratar freelancer.' };
  }

  const active: ActiveFreelancer = {
    id: `fl_${Date.now()}`,
    name: spec.title,
    specialty: spec.specialty,
    outputPerSec: spec.outputPerSec,
    daysLeft: spec.durationDays,
    totalDays: spec.durationDays,
    contractId,
  };

  return {
    ok: true,
    next: {
      ...state,
      cash: state.cash - spec.cost,
      freelancers: [...state.freelancers, active],
      stats: {
        ...state.stats,
        totalExpenses: state.stats.totalExpenses + spec.cost,
      },
    },
  };
}

export function promoteEmployeeAction(
  state: GameState,
  empId: string,
): { next: GameState; ok: boolean; error?: string } {
  const emp = state.employees.find((e) => e.id === empId);
  if (!emp) return { next: state, ok: false, error: 'Funcionário não encontrado.' };
  const currentSpec = ROLE_SPECS.find((r) => r.id === emp.roleId);
  if (!currentSpec || !currentSpec.nextRoleId || !currentSpec.promoteCost) {
    return { next: state, ok: false, error: 'Já está no cargo máximo.' };
  }
  const nextSpec = ROLE_SPECS.find((r) => r.id === currentSpec.nextRoleId);
  if (!nextSpec) return { next: state, ok: false, error: 'Cargo seguinte inválido.' };
  if (state.level < nextSpec.minLevel) {
    return { next: state, ok: false, error: `Requer Empresa Nível ${nextSpec.minLevel}.` };
  }
  if (state.cash < currentSpec.promoteCost) {
    return { next: state, ok: false, error: 'Saldo insuficiente para treinar/promover.' };
  }

  return {
    ok: true,
    next: {
      ...state,
      cash: state.cash - currentSpec.promoteCost,
      employees: state.employees.map((e) =>
        e.id === empId
          ? {
              ...e,
              roleId: nextSpec.id,
              roleLabel: nextSpec.label,
              baseOutput: nextSpec.baseOutput,
              monthlySalary: nextSpec.monthlySalary,
              energy: 100,
            }
          : e,
      ),
      stats: {
        ...state.stats,
        totalExpenses: state.stats.totalExpenses + currentSpec.promoteCost,
      },
    },
  };
}

export function toggleBenefitAction(
  state: GameState,
  benefitId: BenefitId,
): { next: GameState; ok: boolean; error?: string } {
  const active = state.benefits.includes(benefitId);
  const nextBenefits = active
    ? state.benefits.filter((b) => b !== benefitId)
    : [...state.benefits, benefitId];
  return {
    ok: true,
    next: {
      ...state,
      benefits: nextBenefits,
    },
  };
}

export function restTeamAction(
  state: GameState,
): { next: GameState; ok: boolean; error?: string } {
  const cost = Math.max(250, state.employees.length * 180);
  if (state.cash < cost) {
    return { next: state, ok: false, error: `Custa $${cost} para oferecer coffee-break/folga.` };
  }
  return {
    ok: true,
    next: {
      ...state,
      cash: state.cash - cost,
      employees: state.employees.map((e) => ({ ...e, energy: 100 })),
      moraleBonusDays: Math.max(state.moraleBonusDays, 6),
      stats: {
        ...state.stats,
        totalExpenses: state.stats.totalExpenses + cost,
      },
    },
  };
}

export function upgradeDeskPcAction(
  state: GameState,
  deskIndex: number,
): { next: GameState; ok: boolean; error?: string } {
  const desk = state.desks.find((d) => d.index === deskIndex);
  if (!desk) return { next: state, ok: false, error: 'Estação não encontrada.' };
  const nextTier = PC_TIERS.find((p) => p.tier === desk.pcTier + 1);
  if (!nextTier) return { next: state, ok: false, error: 'Hardware já está no nível máximo.' };
  if (state.level < nextTier.minLevel) {
    return { next: state, ok: false, error: `Requer Empresa Nível ${nextTier.minLevel}.` };
  }
  if (nextTier.requiredTechId && !state.unlockedTechs.includes(nextTier.requiredTechId)) {
    const tech = TECH_TREE.find((t) => t.id === nextTier.requiredTechId);
    return {
      next: state,
      ok: false,
      error: `Desbloqueie "${tech?.name || nextTier.requiredTechId}".`,
    };
  }
  if (state.cash < nextTier.cost) {
    return { next: state, ok: false, error: 'Saldo insuficiente para atualizar o PC.' };
  }

  return {
    ok: true,
    next: {
      ...state,
      cash: state.cash - nextTier.cost,
      desks: state.desks.map((d) =>
        d.index === deskIndex ? { ...d, pcTier: nextTier.tier, health: 100 } : d,
      ),
      stats: {
        ...state.stats,
        totalExpenses: state.stats.totalExpenses + nextTier.cost,
      },
    },
  };
}

export function maintainDeskAction(
  state: GameState,
  deskIndex: number,
): { next: GameState; ok: boolean; error?: string } {
  const desk = state.desks.find((d) => d.index === deskIndex);
  if (!desk) return { next: state, ok: false, error: 'Estação não encontrada.' };
  if (desk.health >= 96) {
    return { next: state, ok: false, error: 'Equipamento já está em ótimo estado.' };
  }
  const cost = Math.round(160 * desk.pcTier * ((100 - desk.health) / 100) + 60);
  if (state.cash < cost) {
    return { next: state, ok: false, error: `Manutenção custa $${cost}.` };
  }
  return {
    ok: true,
    next: {
      ...state,
      cash: state.cash - cost,
      desks: state.desks.map((d) => (d.index === deskIndex ? { ...d, health: 100 } : d)),
      stats: {
        ...state.stats,
        totalExpenses: state.stats.totalExpenses + cost,
      },
    },
  };
}

export function maintainAllDesksAction(
  state: GameState,
): { next: GameState; ok: boolean; error?: string } {
  const totalCost = state.desks.reduce((sum, d) => {
    if (d.health >= 96) return sum;
    return sum + Math.round(160 * d.pcTier * ((100 - d.health) / 100) + 60);
  }, 0);
  if (totalCost <= 0) {
    return { next: state, ok: false, error: 'Todas as estações estão com saúde em dia!' };
  }
  if (state.cash < totalCost) {
    return { next: state, ok: false, error: `Custa $${totalCost.toLocaleString('pt-BR')} revisar todos os PCs.` };
  }
  return {
    ok: true,
    next: {
      ...state,
      cash: state.cash - totalCost,
      desks: state.desks.map((d) => ({ ...d, health: 100 })),
      stats: {
        ...state.stats,
        totalExpenses: state.stats.totalExpenses + totalCost,
      },
    },
  };
}

export function buyServerCapacityAction(
  state: GameState,
  packId: string,
): { next: GameState; ok: boolean; error?: string } {
  const pack = SERVER_RACK_PACKS.find((p) => p.id === packId);
  if (!pack) return { next: state, ok: false, error: 'Pacote de servidor inválido.' };
  if (state.officeTier < pack.minOfficeTier) {
    return { next: state, ok: false, error: `Requer Sede Tier ${pack.minOfficeTier}+.` };
  }
  if (state.cash < pack.cost) {
    return { next: state, ok: false, error: 'Saldo insuficiente para expandir servidores.' };
  }

  const nextTemp = {
    ...state,
    extraServerCapacity: state.extraServerCapacity + pack.capacityAdded,
  };
  const { slaPercent } = computeServerMetrics(nextTemp);

  return {
    ok: true,
    next: {
      ...nextTemp,
      cash: state.cash - pack.cost,
      serverMonthlyUpkeep: state.serverMonthlyUpkeep + pack.monthlyCost,
      slaPercent,
      stats: {
        ...state.stats,
        totalExpenses: state.stats.totalExpenses + pack.cost,
      },
    },
  };
}

export function buySecurityUpgradeAction(
  state: GameState,
  upgradeId: SecurityUpgradeId,
): { next: GameState; ok: boolean; error?: string } {
  const spec = SECURITY_UPGRADES.find((s) => s.id === upgradeId);
  if (!spec) return { next: state, ok: false, error: 'Módulo de segurança inválido.' };
  if (state.securityUpgrades.includes(upgradeId)) {
    return { next: state, ok: false, error: 'Módulo de segurança já implantado!' };
  }
  if (state.level < spec.minLevel) {
    return { next: state, ok: false, error: `Requer Empresa Nível ${spec.minLevel}.` };
  }
  if (state.cash < spec.cost) {
    return { next: state, ok: false, error: 'Saldo insuficiente para implantar segurança.' };
  }

  const updatedUpgrades = [...state.securityUpgrades, upgradeId];
  const nextTemp = { ...state, securityUpgrades: updatedUpgrades };
  return {
    ok: true,
    next: {
      ...nextTemp,
      cash: state.cash - spec.cost,
      securityLevel: computeEffectiveSecurity(nextTemp),
      stats: {
        ...state.stats,
        totalExpenses: state.stats.totalExpenses + spec.cost,
      },
    },
  };
}

export function buyFurnitureAction(
  state: GameState,
  furnitureId: FurnitureId,
): { next: GameState; ok: boolean; error?: string } {
  const spec = FURNITURE_CATALOG.find((f) => f.id === furnitureId);
  if (!spec) return { next: state, ok: false, error: 'Item inválido.' };
  if (state.furniture.includes(furnitureId)) {
    return { next: state, ok: false, error: 'Item já instalado no escritório.' };
  }
  if (state.officeTier < spec.minOfficeTier) {
    return { next: state, ok: false, error: `Requer Escritório Tier ${spec.minOfficeTier}.` };
  }
  if (state.cash < spec.cost) {
    return { next: state, ok: false, error: 'Saldo insuficiente.' };
  }

  return {
    ok: true,
    next: {
      ...state,
      cash: state.cash - spec.cost,
      furniture: [...state.furniture, furnitureId],
      stats: {
        ...state.stats,
        totalExpenses: state.stats.totalExpenses + spec.cost,
      },
    },
  };
}

export function upgradeSaasAction(
  state: GameState,
): { next: GameState; ok: boolean; error?: string } {
  const nextSaas = SAAS_TIERS.find((s) => s.tier === state.saasTier + 1);
  if (!nextSaas) return { next: state, ok: false, error: 'SaaS já está no nível máximo.' };
  if (state.level < nextSaas.minLevel) {
    return { next: state, ok: false, error: `Requer Nível ${nextSaas.minLevel}.` };
  }
  if (nextSaas.requiredTechId && !state.unlockedTechs.includes(nextSaas.requiredTechId)) {
    const tech = TECH_TREE.find((t) => t.id === nextSaas.requiredTechId);
    return { next: state, ok: false, error: `Requer tecnologia "${tech?.name}".` };
  }
  if (state.cash < nextSaas.buildCost) {
    return { next: state, ok: false, error: 'Saldo insuficiente para desenvolver o SaaS.' };
  }

  const nextTemp = { ...state, saasTier: nextSaas.tier };
  const { slaPercent } = computeServerMetrics(nextTemp);

  return {
    ok: true,
    next: {
      ...nextTemp,
      cash: state.cash - nextSaas.buildCost,
      slaPercent,
      securityLevel: computeEffectiveSecurity(nextTemp),
      stats: {
        ...state.stats,
        totalExpenses: state.stats.totalExpenses + nextSaas.buildCost,
      },
    },
  };
}

export function upgradeOfficeAction(
  state: GameState,
): { next: GameState; ok: boolean; error?: string } {
  const nextOffice = OFFICE_TIERS.find((t) => t.tier === state.officeTier + 1);
  if (!nextOffice) return { next: state, ok: false, error: 'Escritório já está no nível máximo.' };
  if (state.level < nextOffice.minLevel) {
    return { next: state, ok: false, error: `Requer Empresa Nível ${nextOffice.minLevel}.` };
  }
  if (state.cash < nextOffice.upgradeCost) {
    return { next: state, ok: false, error: 'Saldo insuficiente para expandir o escritório.' };
  }

  const nextDesks = [...state.desks];
  while (nextDesks.length < nextOffice.maxDesks) {
    nextDesks.push({
      index: nextDesks.length,
      pcTier: 1,
      health: 100,
      employeeId: null,
    });
  }

  const nextTemp = { ...state, officeTier: nextOffice.tier, desks: nextDesks };
  const { slaPercent } = computeServerMetrics(nextTemp);

  return {
    ok: true,
    next: {
      ...nextTemp,
      cash: state.cash - nextOffice.upgradeCost,
      slaPercent,
      securityLevel: computeEffectiveSecurity(nextTemp),
      stats: {
        ...state.stats,
        totalExpenses: state.stats.totalExpenses + nextOffice.upgradeCost,
      },
    },
  };
}

export function setAiServiceAction(
  state: GameState,
  targetTier: number,
): { next: GameState; ok: boolean; error?: string } {
  if (targetTier === 0) {
    const nextTemp = { ...state, aiActive: false };
    return {
      ok: true,
      next: { ...nextTemp, slaPercent: computeServerMetrics(nextTemp).slaPercent },
    };
  }
  const spec = AI_TIERS.find((a) => a.tier === targetTier);
  if (!spec) return { next: state, ok: false, error: 'Plano de IA inválido.' };
  if (state.level < spec.minLevel) {
    return { next: state, ok: false, error: `Requer Empresa Nível ${spec.minLevel}.` };
  }
  if (spec.requiredTechId && !state.unlockedTechs.includes(spec.requiredTechId)) {
    const tech = TECH_TREE.find((t) => t.id === spec.requiredTechId);
    return {
      next: state,
      ok: false,
      error: `Desbloqueie "${tech?.name || spec.requiredTechId}" em Tecnologias.`,
    };
  }

  const isUpgrade = targetTier > state.aiTier;
  const cost = isUpgrade ? spec.setupCost : 0;
  if (state.cash < cost) {
    return { next: state, ok: false, error: 'Saldo insuficiente para implantar esta IA.' };
  }

  const nextTemp = {
    ...state,
    aiTier: Math.max(state.aiTier, targetTier),
    aiActive: true,
  };

  return {
    ok: true,
    next: {
      ...nextTemp,
      cash: state.cash - cost,
      slaPercent: computeServerMetrics(nextTemp).slaPercent,
      stats: {
        ...state.stats,
        totalExpenses: state.stats.totalExpenses + cost,
      },
    },
  };
}

export function paySalariesNowAction(
  state: GameState,
): { next: GameState; ok: boolean; error?: string } {
  const payroll = state.unpaidSalaries;
  if (payroll <= 0) {
    return { next: state, ok: false, error: 'Folha do mês já está quitada!' };
  }
  if (state.cash < payroll) {
    return { next: state, ok: false, error: 'Saldo insuficiente para antecipar salários.' };
  }
  return {
    ok: true,
    next: {
      ...state,
      cash: state.cash - payroll,
      unpaidSalaries: 0,
      moraleBonusDays: 12,
      creditScore: Math.min(950, state.creditScore + 12),
      stats: {
        ...state.stats,
        totalExpenses: state.stats.totalExpenses + payroll,
      },
    },
  };
}

export function depositReserveAction(
  state: GameState,
  amount: number,
): { next: GameState; ok: boolean; error?: string } {
  if (amount <= 0 || state.cash < amount) {
    return { next: state, ok: false, error: 'Saldo em caixa insuficiente para reservar.' };
  }
  return {
    ok: true,
    next: {
      ...state,
      cash: state.cash - amount,
      emergencyReserve: (state.emergencyReserve || 0) + amount,
    },
  };
}

export function withdrawReserveAction(
  state: GameState,
  amount: number,
): { next: GameState; ok: boolean; error?: string } {
  const res = state.emergencyReserve || 0;
  if (res <= 0) return { next: state, ok: false, error: 'Reserva de emergência vazia.' };
  const pull = Math.min(res, amount);
  return {
    ok: true,
    next: {
      ...state,
      cash: state.cash + pull,
      emergencyReserve: res - pull,
    },
  };
}

export function takeLoanAction(
  state: GameState,
  offerId: string,
): { next: GameState; ok: boolean; error?: string } {
  if (state.loanLockMonths > 0) {
    return {
      next: state,
      ok: false,
      error: `Crédito bloqueado por ${state.loanLockMonths} mês(es) devido a atrasos.`,
    };
  }
  const dynamicOffers = computeDynamicLoanOffers(state);
  const offer = dynamicOffers.find((l) => l.id === offerId);
  if (!offer) return { next: state, ok: false, error: 'Linha de crédito inválida.' };
  if (state.level < offer.minLevel) {
    return { next: state, ok: false, error: `Requer Nível ${offer.minLevel}.` };
  }
  if (state.creditScore < offer.minCreditScore) {
    return {
      next: state,
      ok: false,
      error: `Score mínimo exigido: ${offer.minCreditScore} (atual: ${state.creditScore}).`,
    };
  }
  if (state.activeLoans.length >= 2) {
    return { next: state, ok: false, error: 'Limite de 2 empréstimos ativos simultâneos.' };
  }

  let discount =
    computeEconomyInterestMultiplier(state.economyPhase) *
    ((state.livingEconomy?.interestRatePct || 10.5) / 10.5);
  if (state.unlockedTechs.includes('prime_credit')) discount *= 0.7;
  if (state.creditScore >= 780) discount *= 0.85;

  const rate = offer.interestRate * discount;
  const totalRepay = Math.round(offer.principal * (1 + rate));
  const monthlyPayment = Math.ceil(totalRepay / offer.installments);

  const newLoan: ActiveLoan = {
    id: `loan_${Date.now()}`,
    name: offer.name,
    principal: offer.principal,
    remainingBalance: totalRepay,
    monthlyPayment,
    installmentsLeft: offer.installments,
  };

  return {
    ok: true,
    next: {
      ...state,
      cash: state.cash + offer.principal,
      activeLoans: [...state.activeLoans, newLoan],
      stats: {
        ...state.stats,
        loansTaken: state.stats.loansTaken + 1,
      },
    },
  };
}

export function payOffLoanAction(
  state: GameState,
  loanId: string,
): { next: GameState; ok: boolean; error?: string } {
  const loan = state.activeLoans.find((l) => l.id === loanId);
  if (!loan) return { next: state, ok: false, error: 'Empréstimo não encontrado.' };
  const payoffAmount = Math.round(loan.remainingBalance * 0.92);
  if (state.cash < payoffAmount) {
    return { next: state, ok: false, error: 'Saldo insuficiente para quitar.' };
  }
  return {
    ok: true,
    next: {
      ...state,
      cash: state.cash - payoffAmount,
      creditScore: Math.min(950, state.creditScore + 35),
      activeLoans: state.activeLoans.filter((l) => l.id !== loanId),
      stats: {
        ...state.stats,
        totalExpenses: state.stats.totalExpenses + payoffAmount,
      },
    },
  };
}

export function raiseFundingRoundAction(
  state: GameState,
  roundId: string,
): { next: GameState; ok: boolean; error?: string } {
  const spec = INVESTOR_ROUNDS.find((r) => r.id === roundId);
  if (!spec) return { next: state, ok: false, error: 'Rodada inválida.' };
  if (state.completedFundingRounds.includes(roundId)) {
    return { next: state, ok: false, error: 'Rodada já captada!' };
  }
  if (state.level < spec.minLevel) {
    return { next: state, ok: false, error: `Requer Empresa Nível ${spec.minLevel}.` };
  }
  if (state.activeInvestorGoal) {
    return { next: state, ok: false, error: 'Cumpra ou encerre a meta dos investidores atuais primeiro.' };
  }
  if (state.equitySold + spec.equityPercent > 65) {
    return { next: state, ok: false, error: 'Limite de diluição societária (65%) atingido.' };
  }

  return {
    ok: true,
    next: {
      ...state,
      cash: state.cash + spec.cashRaised,
      equitySold: state.equitySold + spec.equityPercent,
      completedFundingRounds: [...state.completedFundingRounds, roundId],
      activeInvestorGoal: {
        roundId: spec.id,
        roundName: spec.name,
        targetMonthlyRevenue: spec.targetMonthlyRevenue,
        monthsLeft: spec.goalMonths,
        achieved: false,
      },
    },
  };
}

export function buybackEquityAction(
  state: GameState,
): { next: GameState; ok: boolean; error?: string } {
  if (state.equitySold <= 0) {
    return { next: state, ok: false, error: 'Você já detém 100% da empresa.' };
  }
  const chunk = Math.min(5, state.equitySold);
  const val = computeCompanyValuation(state);
  const cost = Math.max(8000, Math.round(val * (chunk / 100) * 1.15));
  if (state.cash < cost) {
    return { next: state, ok: false, error: `Custa $${cost.toLocaleString('pt-BR')} recomprar ${chunk}% de equity.` };
  }
  return {
    ok: true,
    next: {
      ...state,
      cash: state.cash - cost,
      equitySold: state.equitySold - chunk,
      stats: {
        ...state.stats,
        totalExpenses: state.stats.totalExpenses + cost,
      },
    },
  };
}

export function openBranchAction(
  state: GameState,
  branchId: string,
): { next: GameState; ok: boolean; error?: string } {
  const spec = BRANCH_CATALOG.find((b) => b.id === branchId);
  if (!spec) return { next: state, ok: false, error: 'Filial inválida.' };
  if (state.branches.includes(branchId)) {
    return { next: state, ok: false, error: 'Filial já inaugurada!' };
  }
  if (state.level < spec.minLevel) {
    return { next: state, ok: false, error: `Requer Empresa Nível ${spec.minLevel}.` };
  }
  if (state.cash < spec.openCost) {
    return { next: state, ok: false, error: 'Saldo insuficiente para abrir a filial.' };
  }

  const nextTemp = { ...state, branches: [...state.branches, branchId] };
  return {
    ok: true,
    next: {
      ...nextTemp,
      cash: state.cash - spec.openCost,
      slaPercent: computeServerMetrics(nextTemp).slaPercent,
      stats: {
        ...state.stats,
        totalExpenses: state.stats.totalExpenses + spec.openCost,
      },
    },
  };
}

export function acquireRivalAction(
  state: GameState,
  rivalId: string,
): { next: GameState; ok: boolean; error?: string } {
  const rival = RIVAL_COMPANIES.find((r) => r.id === rivalId);
  if (!rival) return { next: state, ok: false, error: 'Empresa rival não encontrada.' };
  if (state.acquiredRivals.includes(rivalId)) {
    return { next: state, ok: false, error: 'Empresa já adquirida!' };
  }
  const currentVal = Math.round(rival.baseValuation * (1 + (state.month - 1) * 0.04));
  const price = Math.round(currentVal * 1.25);
  if (state.cash < price) {
    return {
      next: state,
      ok: false,
      error: `Requer $${price.toLocaleString('pt-BR')} para comprar a ${rival.name}.`,
    };
  }

  let desks = [...state.desks];
  let employees = [...state.employees];
  let passiveBonus = state.absorbedPassivePts || 0;

  for (let i = 0; i < rival.devsCount; i++) {
    const freeDesk = desks.find((d) => !d.employeeId);
    if (freeDesk) {
      const empId = `emp_ma_${Date.now()}_${i}`;
      const idx = employees.length;
      employees.push({
        id: empId,
        name: DEV_NAMES[idx % DEV_NAMES.length],
        roleId: 'mid',
        roleLabel: 'Dev Pleno (M&A)',
        specialty: rival.specialty,
        trait: 'fast_learner',
        shirtColor: SHIRT_PALETTE[idx % SHIRT_PALETTE.length],
        deskIndex: freeDesk.index,
        baseOutput: 13.5,
        monthlySalary: 1950,
        hiredDay: (state.month - 1) * 15 + state.day,
        energy: 100,
        xp: 0,
        assignment: 'auto',
      });
      desks = desks.map((d) =>
        d.index === freeDesk.index ? { ...d, employeeId: empId } : d,
      );
    } else {
      passiveBonus += 14;
    }
  }

  const nextVip = state.vipClients.includes(rival.vipClient)
    ? state.vipClients
    : [...state.vipClients, rival.vipClient];

  return {
    ok: true,
    next: {
      ...state,
      cash: state.cash - price,
      desks,
      employees,
      vipClients: nextVip,
      acquiredRivals: [...state.acquiredRivals, rival.id],
      absorbedSaasMrr: (state.absorbedSaasMrr || 0) + rival.saasMrr,
      absorbedPassivePts: passiveBonus,
      reputation: Math.min(100, state.reputation + 5),
      stats: {
        ...state.stats,
        totalExpenses: state.stats.totalExpenses + price,
      },
    },
  };
}

export function launchIpoAction(
  state: GameState,
): { next: GameState; ok: boolean; error?: string } {
  if (state.ipoDone) return { next: state, ok: false, error: 'IPO já realizado!' };
  if (state.level < 8) return { next: state, ok: false, error: 'Requer Empresa Nível 8+.' };
  if (!hasLgpdCertification(state)) {
    return { next: state, ok: false, error: 'Requer Certificação LGPD & ISO-27001 para listar na bolsa.' };
  }
  const val = computeCompanyValuation(state);
  if (val < 380000) {
    return { next: state, ok: false, error: 'Requer Valuation mínimo de $380.000.' };
  }

  const ipoProceeds = Math.round(val * 0.42);
  const initialStockPrice = Number(((val + ipoProceeds) / state.sharesOutstanding).toFixed(2));

  return {
    ok: true,
    next: {
      ...state,
      cash: state.cash + ipoProceeds,
      ipoDone: true,
      stockPrice: initialStockPrice,
      reputation: Math.min(100, state.reputation + 15),
      creditScore: 950,
    },
  };
}

export function unlockTechAction(
  state: GameState,
  techId: string,
): { next: GameState; ok: boolean; error?: string } {
  const tech = TECH_TREE.find((t) => t.id === techId);
  if (!tech) return { next: state, ok: false, error: 'Tecnologia inválida.' };
  if (state.unlockedTechs.includes(techId)) {
    return { next: state, ok: false, error: 'Tecnologia já desbloqueada.' };
  }
  if (state.level < tech.minLevel) {
    return { next: state, ok: false, error: `Requer Empresa Nível ${tech.minLevel}.` };
  }
  if (tech.requires && !tech.requires.every((req) => state.unlockedTechs.includes(req))) {
    return { next: state, ok: false, error: 'Desbloqueie os pré-requisitos primeiro.' };
  }
  if (state.cash < tech.cost) {
    return { next: state, ok: false, error: 'Saldo insuficiente para pesquisar.' };
  }

  const nextUnlocked = [...state.unlockedTechs, techId];
  const scoreBoost = techId === 'prime_credit' ? 100 : 0;

  return {
    ok: true,
    next: {
      ...state,
      cash: state.cash - tech.cost,
      creditScore: Math.min(950, state.creditScore + scoreBoost),
      unlockedTechs: nextUnlocked,
      availableContracts: generateContractOffers(
        state.level,
        nextUnlocked,
        state.marketBoomDays > 0,
        state.economyPhase,
        state.vipClients,
        state.reputation,
      ),
      stats: {
        ...state.stats,
        totalExpenses: state.stats.totalExpenses + tech.cost,
      },
    },
  };
}

export function resolveMarketEventAction(
  state: GameState,
  choice: 'accept' | 'decline',
): { next: GameState; ok: boolean; message: string } {
  const evt = state.activeEvent;
  if (!evt) return { next: state, ok: false, message: '' };

  if (evt.type === 'boom') {
    return {
      ok: true,
      message: 'Mercado aquecido! Novos contratos pagam +30%!',
      next: {
        ...state,
        marketBoomDays: 12,
        availableContracts: generateContractOffers(
          state.level,
          state.unlockedTechs,
          true,
          state.economyPhase,
          state.vipClients,
          state.reputation,
        ),
        activeEvent: null,
      },
    };
  }

  if (evt.type === 'grant') {
    const reward = evt.rewardCash || 2000;
    return {
      ok: true,
      message: `Incentivo de +$${reward.toLocaleString('pt-BR')} recebido!`,
      next: {
        ...state,
        cash: state.cash + reward,
        stats: { ...state.stats, totalRevenue: state.stats.totalRevenue + reward },
        activeEvent: null,
      },
    };
  }

  if (evt.type === 'outage') {
    const cost = evt.costToFix || 1000;
    if (choice === 'accept' && (state.cash >= cost || (state.emergencyReserve || 0) >= cost)) {
      const fromReserve = state.cash < cost;
      return {
        ok: true,
        message: fromReserve
          ? 'Servidores estabilizados usando Reserva de Emergência!'
          : 'Servidores estabilizados rapidamente!',
        next: {
          ...state,
          cash: fromReserve ? state.cash : state.cash - cost,
          emergencyReserve: fromReserve ? state.emergencyReserve - cost : state.emergencyReserve,
          stats: { ...state.stats, totalExpenses: state.stats.totalExpenses + cost },
          activeEvent: null,
        },
      };
    }
    return {
      ok: true,
      message: 'Sobrecarga ativa: velocidade reduzida em 35% por 7 dias.',
      next: {
        ...state,
        serverPenaltyDays: 7,
        activeEvent: null,
      },
    };
  }

  if (evt.type === 'cyber') {
    const cost = evt.costToFix || 2500;
    if (choice === 'accept' && (state.cash >= cost || (state.emergencyReserve || 0) >= cost)) {
      const fromReserve = state.cash < cost;
      return {
        ok: true,
        message: fromReserve
          ? 'Ataque contido com Reserva de Emergência!'
          : 'Ataque contido! Dados e clientes protegidos.',
        next: {
          ...state,
          cash: fromReserve ? state.cash : state.cash - cost,
          emergencyReserve: fromReserve ? state.emergencyReserve - cost : state.emergencyReserve,
          stats: { ...state.stats, totalExpenses: state.stats.totalExpenses + cost },
          activeEvent: null,
        },
      };
    }
    return {
      ok: true,
      message: 'Vazamento LGPD afetou a confiança: -12 Reputação B2B.',
      next: {
        ...state,
        reputation: Math.max(5, state.reputation - 12),
        activeEvent: null,
      },
    };
  }

  if (evt.type === 'antitrust') {
    const cost = evt.costToFix || 150000;
    if (choice === 'accept' && (state.cash >= cost || (state.emergencyReserve || 0) >= cost)) {
      const fromReserve = state.cash < cost;
      return {
        ok: true,
        message: fromReserve
          ? 'Acordo Antitruste pago usando Reserva de Emergência!'
          : 'Acordo Antitruste quitado. Operação Big Tech regularizada.',
        next: {
          ...state,
          cash: fromReserve ? state.cash : state.cash - cost,
          emergencyReserve: fromReserve ? state.emergencyReserve - cost : state.emergencyReserve,
          stats: { ...state.stats, totalExpenses: state.stats.totalExpenses + cost },
          activeEvent: null,
        },
      };
    }
    return {
      ok: true,
      message: 'Sanção Antitruste aplicada: -14 Reputação e queda de ritmo por 10 dias.',
      next: {
        ...state,
        reputation: Math.max(5, state.reputation - 14),
        serverPenaltyDays: 10,
        activeEvent: null,
      },
    };
  }

  if (evt.type === 'poach' && evt.targetEmpId) {
    const emp = state.employees.find((e) => e.id === evt.targetEmpId);
    if (!emp) return { ok: true, message: 'Evento encerrado.', next: { ...state, activeEvent: null } };

    if (choice === 'accept') {
      const raiseMult = emp.trait === 'diva' ? 1.22 : 1.15;
      return {
        ok: true,
        message: `${emp.name} ficou na equipe com ajuste salarial!`,
        next: {
          ...state,
          employees: state.employees.map((e) =>
            e.id === emp.id ? { ...e, monthlySalary: Math.round(e.monthlySalary * raiseMult) } : e,
          ),
          activeEvent: null,
        },
      };
    } else {
      return {
        ok: true,
        message: `${emp.name} aceitou a proposta da concorrência e deixou a equipe.`,
        next: {
          ...state,
          employees: state.employees.filter((e) => e.id !== emp.id),
          desks: state.desks.map((d) =>
            d.employeeId === emp.id ? { ...d, employeeId: null } : d,
          ),
          activeEvent: null,
        },
      };
    }
  }

  return { ok: true, message: '', next: { ...state, activeEvent: null } };
}

export function updateCustomizationAction(
  state: GameState,
  companyName: string,
  theme: OfficeTheme,
): GameState {
  return {
    ...state,
    companyName: companyName.trim() || 'NEXUS TI',
    theme,
  };
}

export function hireLawyerAction(
  state: GameState,
  tier: number,
): { next: GameState; ok: boolean; error?: string; message?: string } {
  if (tier === 0) {
    return {
      ok: true,
      message: 'Assessoria jurídica dispensada.',
      next: { ...state, lawyerTier: 0 },
    };
  }
  const spec = LAWYER_TIERS.find((l) => l.tier === tier);
  if (!spec) return { next: state, ok: false, error: 'Plano jurídico inválido.' };
  if (state.level < spec.minLevel) {
    return { next: state, ok: false, error: `Requer Empresa Nível ${spec.minLevel}.` };
  }
  if (state.lawyerTier === tier) {
    return { next: state, ok: false, error: 'Este escritório jurídico já está contratado.' };
  }
  const cost = tier > state.lawyerTier ? spec.retainerCost : 0;
  if (state.cash < cost) {
    return {
      next: state,
      ok: false,
      error: `Requer $${cost.toLocaleString('pt-BR')} de honorários iniciais.`,
    };
  }
  return {
    ok: true,
    message: `${spec.name} contratado! Impostos reduzidos em ${Math.round(spec.taxReduction * 100)}%.`,
    next: {
      ...state,
      cash: state.cash - cost,
      lawyerTier: tier,
      stats: {
        ...state.stats,
        totalExpenses: state.stats.totalExpenses + cost,
      },
    },
  };
}

export function refreshLawsuitOpportunitiesAction(
  state: GameState,
): { next: GameState; ok: boolean; error?: string } {
  const opps = generateOutgoingLawsuitOpportunities(
    state.level,
    computeCompanyValuation(state),
    state.acquiredRivals,
    state.month,
  );
  return {
    ok: true,
    next: {
      ...state,
      lawsuitOpportunities: opps,
    },
  };
}

export function fileOutgoingLawsuitAction(
  state: GameState,
  oppId: string,
): { next: GameState; ok: boolean; error?: string; message?: string } {
  const opp = (state.lawsuitOpportunities || []).find((o) => o.id === oppId);
  if (!opp) return { next: state, ok: false, error: 'Ação judicial não disponível.' };
  if (state.activeLawsuits.length >= 4) {
    return { next: state, ok: false, error: 'Limite de 4 processos simultâneos em pauta.' };
  }
  if (state.cash < opp.filingFee) {
    return {
      next: state,
      ok: false,
      error: `Custas judiciais exigem $${opp.filingFee.toLocaleString('pt-BR')}.`,
    };
  }

  const newSuit: LawsuitCase = {
    id: `suit_out_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    side: 'outgoing',
    title: opp.title,
    opponent: opp.targetName,
    reason: opp.reason,
    claimAmount: opp.potentialAward,
    legalFee: opp.filingFee,
    daysLeft: opp.durationDays,
    totalDays: opp.durationDays,
    baseWinChance: opp.baseWinChance,
  };

  return {
    ok: true,
    message: `Ação protocolada contra ${opp.targetName}! Sentença em ${opp.durationDays} dias.`,
    next: {
      ...state,
      cash: state.cash - opp.filingFee,
      activeLawsuits: [...state.activeLawsuits, newSuit],
      lawsuitOpportunities: (state.lawsuitOpportunities || []).filter((o) => o.id !== oppId),
      stats: {
        ...state.stats,
        totalExpenses: state.stats.totalExpenses + opp.filingFee,
      },
    },
  };
}

export function resolveLawsuitAction(
  state: GameState,
  caseId: string,
  mode: 'settle' | 'trial',
): { next: GameState; ok: boolean; error?: string; message?: string; won?: boolean; amount?: number } {
  const suit = state.activeLawsuits.find((s) => s.id === caseId);
  if (!suit) return { next: state, ok: false, error: 'Processo não encontrado.' };

  const activeLawyer = LAWYER_TIERS.find((l) => l.tier === state.lawyerTier);
  const settlementDiscount = activeLawyer ? activeLawyer.settlementDiscount : 0;

  if (mode === 'settle') {
    if (suit.side === 'incoming') {
      const settleCost = Math.round(suit.claimAmount * 0.62 * (1 - settlementDiscount));
      if (state.cash < settleCost && (state.emergencyReserve || 0) < settleCost) {
        return {
          next: state,
          ok: false,
          error: `Acordo exige $${settleCost.toLocaleString('pt-BR')}.`,
        };
      }
      const useReserve = state.cash < settleCost;
      return {
        ok: true,
        won: true,
        amount: settleCost,
        message: `Acordo extrajudicial fechado com ${suit.opponent} por $${settleCost.toLocaleString('pt-BR')}.`,
        next: {
          ...state,
          cash: useReserve ? state.cash : state.cash - settleCost,
          emergencyReserve: useReserve ? state.emergencyReserve - settleCost : state.emergencyReserve,
          activeLawsuits: state.activeLawsuits.filter((s) => s.id !== caseId),
          stats: {
            ...state.stats,
            totalExpenses: state.stats.totalExpenses + settleCost,
          },
        },
      };
    } else {
      const payout = Math.round(suit.claimAmount * (0.48 + settlementDiscount * 0.45));
      return {
        ok: true,
        won: true,
        amount: payout,
        message: `Acordo fechado! ${suit.opponent} pagou +$${payout.toLocaleString('pt-BR')}.`,
        next: {
          ...state,
          cash: state.cash + payout,
          lawsuitsWon: (state.lawsuitsWon || 0) + 1,
          activeLawsuits: state.activeLawsuits.filter((s) => s.id !== caseId),
          stats: {
            ...state.stats,
            totalRevenue: state.stats.totalRevenue + payout,
          },
        },
      };
    }
  }

  // mode === 'trial' (julgamento imediato pagando custas aceleradas)
  const expediteFee = Math.max(300, Math.round(suit.legalFee * 0.6));
  if (state.cash < expediteFee) {
    return {
      next: state,
      ok: false,
      error: `Taxa de audiência imediata custa $${expediteFee.toLocaleString('pt-BR')}.`,
    };
  }
  const winChance = computeLawsuitWinChance(state, suit.baseWinChance);
  const won = Math.random() < winChance;
  const remaining = state.activeLawsuits.filter((s) => s.id !== caseId);

  if (suit.side === 'incoming') {
    if (won) {
      const comp = Math.round(suit.claimAmount * 0.25);
      return {
        ok: true,
        won: true,
        amount: comp,
        message: `Vitória no tribunal! Ação improcedente e +$${comp.toLocaleString('pt-BR')} de honorários recuperados.`,
        next: {
          ...state,
          cash: state.cash - expediteFee + comp,
          reputation: Math.min(100, state.reputation + 4),
          lawsuitsWon: (state.lawsuitsWon || 0) + 1,
          celebrationDaysLeft: Math.max(state.celebrationDaysLeft || 0, 2),
          activeLawsuits: remaining,
          stats: {
            ...state.stats,
            totalRevenue: state.stats.totalRevenue + comp,
            totalExpenses: state.stats.totalExpenses + expediteFee,
          },
        },
      };
    } else {
      const fine = suit.claimAmount;
      const useReserve = state.cash - expediteFee < fine && (state.emergencyReserve || 0) >= fine;
      return {
        ok: true,
        won: false,
        amount: fine,
        message: `Derrota judicial contra ${suit.opponent}: condenação de -$${fine.toLocaleString('pt-BR')}.`,
        next: {
          ...state,
          cash: useReserve ? state.cash - expediteFee : state.cash - expediteFee - fine,
          emergencyReserve: useReserve ? state.emergencyReserve - fine : state.emergencyReserve,
          reputation: Math.max(5, state.reputation - 5),
          lawsuitsLost: (state.lawsuitsLost || 0) + 1,
          activeLawsuits: remaining,
          stats: {
            ...state.stats,
            totalExpenses: state.stats.totalExpenses + expediteFee + fine,
          },
        },
      };
    }
  } else {
    if (won) {
      return {
        ok: true,
        won: true,
        amount: suit.claimAmount,
        message: `Vitória no julgamento contra ${suit.opponent}: +$${suit.claimAmount.toLocaleString('pt-BR')}!`,
        next: {
          ...state,
          cash: state.cash - expediteFee + suit.claimAmount,
          reputation: Math.min(100, state.reputation + 4),
          lawsuitsWon: (state.lawsuitsWon || 0) + 1,
          celebrationDaysLeft: Math.max(state.celebrationDaysLeft || 0, 2),
          activeLawsuits: remaining,
          stats: {
            ...state.stats,
            totalRevenue: state.stats.totalRevenue + suit.claimAmount,
            totalExpenses: state.stats.totalExpenses + expediteFee,
          },
        },
      };
    } else {
      return {
        ok: true,
        won: false,
        amount: expediteFee,
        message: `Ação contra ${suit.opponent} julgada improcedente.`,
        next: {
          ...state,
          cash: state.cash - expediteFee,
          reputation: Math.max(5, state.reputation - 2),
          lawsuitsLost: (state.lawsuitsLost || 0) + 1,
          activeLawsuits: remaining,
          stats: {
            ...state.stats,
            totalExpenses: state.stats.totalExpenses + expediteFee,
          },
        },
      };
    }
  }
}

export function triggerOfficeActivityAction(
  state: GameState,
  activityId: OfficeActivityId,
): { next: GameState; ok: boolean; error?: string; message?: string } {
  const spec = OFFICE_ACTIVITIES.find((a) => a.id === activityId);
  if (!spec) return { next: state, ok: false, error: 'Evento inválido.' };
  const cd = state.activityCooldowns?.[activityId] || 0;
  if (cd > 0) {
    return { next: state, ok: false, error: `Aguarde ${cd} dia(s) para organizar novamente.` };
  }
  const scaledCost = Math.round(spec.cost * (1 + (state.level - 1) * 0.35));
  if (state.cash < scaledCost) {
    return {
      next: state,
      ok: false,
      error: `Saldo insuficiente ($${scaledCost.toLocaleString('pt-BR')}).`,
    };
  }

  let employees = state.employees.map((e) => ({ ...e }));
  let reputation = state.reputation;
  let moraleBonusDays = state.moraleBonusDays;
  let celebrationDaysLeft = state.celebrationDaysLeft || 0;
  let gameJamBoostDays = state.gameJamBoostDays || 0;
  let marketingBoostDays = state.marketingBoostDays || 0;
  let techDebt = state.techDebt;
  let xp = state.xp;
  let level = state.level;
  let xpToNext = state.xpToNext;
  let saasBoostBonus = state.saasBoostBonus;
  let msg = '';

  if (activityId === 'esports_cup') {
    const bonusEnergy = state.furniture.includes('arcade_zone') || state.furniture.includes('pingpong') ? 45 : 32;
    employees = employees.map((e) => ({ ...e, energy: Math.min(100, e.energy + bonusEnergy) }));
    moraleBonusDays = Math.max(moraleBonusDays, 7);
    celebrationDaysLeft = Math.max(celebrationDaysLeft, 4);
    reputation = Math.min(100, reputation + 2);
    msg = 'Copa de Games & Ping-Pong realizada! Equipe energizada e em festa!';
  } else if (activityId === 'game_jam') {
    gameJamBoostDays = Math.max(gameJamBoostDays, 5);
    celebrationDaysLeft = Math.max(celebrationDaysLeft, 3);
    xp += 180;
    techDebt = Math.max(0, techDebt - 6);
    msg = 'Game Jam & Hackathon 48h concluído! +22% produção e +180 XP!';
  } else if (activityId === 'tech_workshop') {
    employees = employees.map((e) => ({
      ...e,
      baseOutput: Number((e.baseOutput + 0.65).toFixed(2)),
    }));
    techDebt = Math.max(0, techDebt - 8);
    celebrationDaysLeft = Math.max(celebrationDaysLeft, 2);
    msg = 'Bootcamp Técnico concluído! Todos os devs ganharam +0.65 pts/s permanentes!';
  } else if (activityId === 'marketing_blitz') {
    marketingBoostDays = Math.max(marketingBoostDays, 8);
    saasBoostBonus = Number((saasBoostBonus + 0.03).toFixed(3));
    reputation = Math.min(100, reputation + 5);
    celebrationDaysLeft = Math.max(celebrationDaysLeft, 2);
    msg = 'Campanha de Mídia & Viralização no ar! +35% receita SaaS e +5 Reputação!';
  }

  while (xp >= xpToNext) {
    xp -= xpToNext;
    level += 1;
    xpToNext = xpForLevel(level);
  }

  return {
    ok: true,
    message: msg,
    next: {
      ...state,
      cash: state.cash - scaledCost,
      employees,
      reputation,
      moraleBonusDays,
      celebrationDaysLeft,
      gameJamBoostDays,
      marketingBoostDays,
      techDebt,
      xp,
      level,
      xpToNext,
      saasBoostBonus,
      activityCooldowns: {
        ...(state.activityCooldowns || createDefaultActivityCooldowns()),
        [activityId]: spec.cooldownDays,
      },
      stats: {
        ...state.stats,
        totalExpenses: state.stats.totalExpenses + scaledCost,
      },
    },
  };
}

export function buyStockAction(
  state: GameState,
  rivalId: string,
  shares: number,
): { next: GameState; ok: boolean; error?: string; message?: string } {
  if (shares <= 0) return { next: state, ok: false, error: 'Quantidade inválida.' };
  const quote = state.stockQuotes?.[rivalId];
  const rival = RIVAL_COMPANIES.find((r) => r.id === rivalId);
  if (!quote || !rival) return { next: state, ok: false, error: 'Ação não encontrada.' };
  if (state.acquiredRivals.includes(rivalId)) {
    return { next: state, ok: false, error: 'Empresa já incorporada ao grupo.' };
  }
  const cost = Math.round(quote.price * shares);
  if (state.cash < cost) {
    return {
      next: state,
      ok: false,
      error: `Custa $${cost.toLocaleString('pt-BR')} comprar ${shares} ações.`,
    };
  }
  const prev = state.stockPortfolio?.[rivalId] || { shares: 0, avgPrice: 0 };
  const totalShares = prev.shares + shares;
  const nextAvg = Number(
    (((prev.shares * prev.avgPrice) + (shares * quote.price)) / totalShares).toFixed(2),
  );
  return {
    ok: true,
    message: `Comprou ${shares} ações de ${rival.name} por $${cost.toLocaleString('pt-BR')}.`,
    next: {
      ...state,
      cash: state.cash - cost,
      stockPortfolio: {
        ...(state.stockPortfolio || {}),
        [rivalId]: { shares: totalShares, avgPrice: nextAvg },
      },
    },
  };
}

export function sellStockAction(
  state: GameState,
  rivalId: string,
  shares: number,
): { next: GameState; ok: boolean; error?: string; message?: string } {
  const prev = state.stockPortfolio?.[rivalId];
  const quote = state.stockQuotes?.[rivalId];
  const rival = RIVAL_COMPANIES.find((r) => r.id === rivalId);
  if (!prev || prev.shares <= 0 || !quote || !rival) {
    return { next: state, ok: false, error: 'Sem ações em custódia para vender.' };
  }
  const sellQty = Math.min(prev.shares, shares);
  const proceeds = Math.round(quote.price * sellQty);
  const profit = Math.round((quote.price - prev.avgPrice) * sellQty);
  const nextQty = prev.shares - sellQty;
  const nextPortfolio = { ...(state.stockPortfolio || {}) };
  if (nextQty <= 0) {
    delete nextPortfolio[rivalId];
  } else {
    nextPortfolio[rivalId] = { shares: nextQty, avgPrice: prev.avgPrice };
  }
  return {
    ok: true,
    message: `Vendeu ${sellQty} ações de ${rival.name} (+$${proceeds.toLocaleString('pt-BR')}, ${profit >= 0 ? 'lucro' : 'prejuízo'} $${Math.abs(profit).toLocaleString('pt-BR')}).`,
    next: {
      ...state,
      cash: state.cash + proceeds,
      stockPortfolio: nextPortfolio,
    },
  };
}

