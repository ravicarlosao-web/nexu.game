export type GameScreen = 'title' | 'playing' | 'paused' | 'victory' | 'bankrupt';

export type ActiveTab =
  | null
  | 'contracts'
  | 'team'
  | 'hardware'
  | 'bank'
  | 'legal'
  | 'tech';

export type ContractCategory = 'Web' | 'Mobile' | 'Cloud' | 'Enterprise' | 'IA';
export type EmployeeRoleId = 'junior' | 'mid' | 'senior' | 'architect';

export type EmployeeTraitId =
  | 'workaholic'
  | 'qa_guru'
  | 'security_expert'
  | 'fast_learner'
  | 'mentor'
  | 'solo_coder'
  | 'diva';

export type EconomyPhase = 'recessao' | 'estavel' | 'expansao';
export type BenefitId = 'health_plan' | 'meal_bonus' | 'plr';
export type SecurityUpgradeId = 'firewall' | 'pentest' | 'lgpd_iso';

export type FurnitureId =
  | 'espresso'
  | 'sofa'
  | 'pingpong'
  | 'fridge'
  | 'ac_unit'
  | 'printer3d'
  | 'arcade_zone'
  | 'meeting_pod'
  | 'robot_assistant'
  | 'led_ticker';

export type OfficeActivityId =
  | 'esports_cup'
  | 'game_jam'
  | 'marketing_blitz'
  | 'tech_workshop';

export interface LawyerSpec {
  tier: number;
  name: string;
  firmName: string;
  description: string;
  retainerCost: number;
  monthlySalary: number;
  taxReduction: number; // 0..0.38
  winRateBonus: number; // 0..0.42
  settlementDiscount: number; // 0..0.4
  minLevel: number;
}

export interface LawsuitCase {
  id: string;
  side: 'incoming' | 'outgoing';
  title: string;
  opponent: string;
  reason: string;
  claimAmount: number;
  legalFee: number;
  daysLeft: number;
  totalDays: number;
  baseWinChance: number;
}

export interface OutgoingLawsuitOpportunity {
  id: string;
  title: string;
  targetName: string;
  rivalId?: string;
  reason: string;
  filingFee: number;
  potentialAward: number;
  durationDays: number;
  baseWinChance: number;
}

export interface LivingEconomyNews {
  id: string;
  day: number;
  month: number;
  text: string;
  tone: 'good' | 'bad' | 'neutral';
}

export interface LivingEconomyState {
  interestRatePct: number;
  marketIndex: number;
  hotSector: ContractCategory;
  hotSectorDaysLeft: number;
  taxClimatePct: number;
  newsFeed: LivingEconomyNews[];
}

export interface OfficeActivitySpec {
  id: OfficeActivityId;
  title: string;
  subtitle: string;
  cost: number;
  cooldownDays: number;
  minLevel: number;
  effectLabel: string;
}

export interface OfficeTheme {
  woodTone: 'oak' | 'walnut' | 'bamboo';
  wallTone: 'cream' | 'ice' | 'mist';
  rugTone: 'slate' | 'mint' | 'navy';
}

export interface TraitSpec {
  id: EmployeeTraitId;
  label: string;
  description: string;
  positive: boolean;
}

export interface Employee {
  id: string;
  name: string;
  roleId: EmployeeRoleId;
  roleLabel: string;
  specialty: ContractCategory;
  trait: EmployeeTraitId;
  shirtColor: string;
  deskIndex: number;
  baseOutput: number; // points per second
  monthlySalary: number;
  hiredDay: number;
  energy: number; // 0..100
  xp: number; // dev XP for promotion
  assignment: 'auto' | 'refactor' | 'saas' | string; // contractId or mode
}

export interface CandidateOffer {
  id: string;
  name: string;
  roleId: EmployeeRoleId;
  roleLabel: string;
  specialty: ContractCategory;
  trait: EmployeeTraitId;
  hireCost: number;
  baseSalary: number;
  baseOutput: number;
  minLevel: number;
}

export interface ActiveFreelancer {
  id: string;
  name: string;
  specialty: ContractCategory;
  outputPerSec: number;
  daysLeft: number;
  totalDays: number;
  contractId: string | 'auto';
}

export interface FreelancerOfferSpec {
  id: string;
  title: string;
  specialty: ContractCategory;
  outputPerSec: number;
  durationDays: number;
  cost: number;
  minLevel: number;
}

export interface DeskStation {
  index: number;
  pcTier: number; // 1..5
  health: number; // 0..100 hardware wear
  employeeId: string | null;
}

export interface ContractOffer {
  id: string;
  title: string;
  client: string;
  category: ContractCategory;
  minLevel: number;
  requiredTechId?: string;
  requiredPcTier?: number;
  requiresLgpd?: boolean;
  isVip?: boolean;
  isStateMega?: boolean;
  upfrontCost: number;
  workRequired: number;
  payout: number;
  xpReward: number;
  deadlineDays: number;
  bugRate: number; // bugs generated per 100 work units
  tag?: 'Normal' | 'Urgente' | 'Grande Porte' | 'VIP Recorrente' | 'Estatal $100M';
}

export interface ActiveContract {
  id: string;
  offer: ContractOffer;
  progress: number;
  daysElapsed: number;
  effectivePayout: number;
  bugs: number;
  audited?: boolean;
}

export type OwnProductId = 'saas_erp' | 'social_network' | 'ai_company';

export interface OwnProductLevelSpec {
  level: number;
  title: string;
  cost: number;
  workRequired: number;
  monthlyRevenue: number;
  monthlyServerCost: number;
  serverDemand: number;
  valuationBonus: number;
  speedBonus?: number;
}

export interface OwnProductSpec {
  id: OwnProductId;
  name: string;
  categoryLabel: string;
  subtitle: string;
  minLevel: number;
  requiredTechId?: string;
  levels: OwnProductLevelSpec[];
}

export interface OwnProductState {
  id: OwnProductId;
  level: number;
  buildingLevel: number | null;
  buildProgress: number;
  buildTarget: number;
}

export interface SupportTicket {
  id: string;
  clientName: string;
  contractTitle: string;
  issue: string;
  cost: number;
  rewardCash: number;
  daysLeft: number;
}

export interface SustentationContract {
  id: string;
  clientName: string;
  title: string;
  monthlyRevenue: number;
  monthsLeft: number;
}

export interface RivalCompanySpec {
  id: string;
  name: string;
  baseValuation: number;
  saasMrr: number;
  vipClient: string;
  devsCount: number;
  specialty: ContractCategory;
}

export interface PcTierSpec {
  tier: number;
  name: string;
  subtitle: string;
  cost: number;
  speedMultiplier: number;
  minLevel: number;
  requiredTechId?: string;
  accentColor: string;
}

export interface AiTierSpec {
  tier: number;
  name: string;
  subtitle: string;
  setupCost: number;
  monthlyCost: number;
  speedBonus: number;
  payoutBonus: number;
  bugReduction: number; // 0..1
  serverDemand: number;
  minLevel: number;
  requiredTechId?: string;
}

export interface OfficeTierSpec {
  tier: number;
  name: string;
  subtitle: string;
  maxDesks: number;
  upgradeCost: number;
  minLevel: number;
  width: number;
  depth: number;
  monthlyRent: number;
  baseServerCapacity: number;
  features: string[];
}

export interface FurnitureSpec {
  id: FurnitureId;
  name: string;
  description: string;
  cost: number;
  minOfficeTier: number;
  effectLabel: string;
  energyRecoveryBonus: number;
  speedBonus: number;
  bugReductionBonus: number;
}

export interface SaasTierSpec {
  tier: number;
  name: string;
  subtitle: string;
  buildCost: number;
  monthlyServerCost: number;
  monthlyRevenue: number; // MRR
  serverDemand: number;
  minLevel: number;
  requiredTechId?: string;
}

export interface TechNode {
  id: string;
  name: string;
  branch: 'Engenharia' | 'Inteligência Artificial' | 'Infraestrutura' | 'Negócios';
  description: string;
  cost: number;
  minLevel: number;
  requires?: string[];
  effectLabel: string;
}

export interface LoanOffer {
  id: string;
  name: string;
  bankName: string;
  principal: number;
  interestRate: number;
  installments: number;
  minLevel: number;
  minCreditScore: number;
}

export interface ActiveLoan {
  id: string;
  name: string;
  principal: number;
  remainingBalance: number;
  monthlyPayment: number;
  installmentsLeft: number;
}

export interface InvestorRoundSpec {
  id: string;
  name: string;
  investorName: string;
  cashRaised: number;
  equityPercent: number;
  minLevel: number;
  goalMonths: number;
  targetMonthlyRevenue: number;
  goalDescription: string;
}

export interface ActiveInvestorGoal {
  roundId: string;
  roundName: string;
  targetMonthlyRevenue: number;
  monthsLeft: number;
  achieved: boolean;
}

export interface BranchSpec {
  id: string;
  name: string;
  city: string;
  openCost: number;
  monthlyCost: number;
  passivePtsPerSec: number;
  payoutBonus: number;
  extraContractSlot: number;
  minLevel: number;
  description: string;
}

export interface BenefitSpec {
  id: BenefitId;
  name: string;
  description: string;
  costPerDevMonthly: number;
  profitShareRate?: number;
  speedBonus: number;
  poachProtection: number; // 0..1
  energyRecoveryBonus: number;
}

export interface SecurityUpgradeSpec {
  id: SecurityUpgradeId;
  name: string;
  description: string;
  cost: number;
  monthlyCost: number;
  securityPoints: number;
  minLevel: number;
  grantsLgpd?: boolean;
}

export interface ServerRackPackSpec {
  id: string;
  name: string;
  capacityAdded: number;
  cost: number;
  monthlyCost: number;
  minOfficeTier: number;
}

export interface MonthlyReport {
  month: number;
  contractRevenue: number;
  saasRevenue: number;
  sustentationRevenue?: number;
  reserveYield?: number;
  salaries: number;
  aiAndServerCosts: number;
  benefitsAndBranches: number;
  dividendsPaid: number;
  loanPayments: number;
  taxes: number;
  netProfit: number;
}

export interface MarketEvent {
  id: string;
  title: string;
  description: string;
  type: 'boom' | 'outage' | 'poach' | 'grant' | 'cyber' | 'audit' | 'antitrust';
  daysLeft: number;
  resolved: boolean;
  costToFix?: number;
  targetEmpId?: string;
  rewardCash?: number;
}

export interface AchievementSpec {
  id: string;
  title: string;
  description: string;
  rewardCash: number;
}

export interface GameStats {
  contractsCompleted: number;
  totalRevenue: number;
  totalExpenses: number;
  loansTaken: number;
  bugsFixed: number;
  earlyDeliveries: number;
}

export interface GameState {
  screen: GameScreen;
  companyName: string;
  theme: OfficeTheme;
  dayNightAuto: boolean;
  timeOfDay: number; // 0..1
  cash: number;
  level: number;
  xp: number;
  xpToNext: number;
  day: number;
  month: number;
  dayProgress: number;
  speed: 0 | 1 | 2 | 4;
  officeTier: number;
  aiTier: number;
  aiActive: boolean;
  saasTier: number; // 0..4
  saasBoostBonus: number; // permanent MRR % boost earned by devs assigned to SaaS
  desks: DeskStation[];
  employees: Employee[];
  candidates: CandidateOffer[];
  freelancers: ActiveFreelancer[];
  furniture: FurnitureId[];
  activeContracts: ActiveContract[];
  availableContracts: ContractOffer[];
  unlockedTechs: string[];
  activeLoans: ActiveLoan[];
  creditScore: number; // 300..950
  loanLockMonths: number;
  unpaidSalaries: number;
  moraleBonusDays: number;
  currentMonthContractRev: number;
  financialHistory: MonthlyReport[];
  activeEvent: MarketEvent | null;
  marketBoomDays: number;
  serverPenaltyDays: number;
  unlockedAchievements: string[];
  completedGoals: string[];
  consecutiveProfitMonths: number;
  // Deep simulation systems
  techDebt: number; // 0..100
  refactoringDaysLeft: number;
  reputation: number; // 0..100
  vipClients: string[];
  economyPhase: EconomyPhase;
  economyDaysLeft: number;
  extraServerCapacity: number;
  serverMonthlyUpkeep: number;
  slaPercent: number; // 40..100
  benefits: BenefitId[];
  securityUpgrades: SecurityUpgradeId[];
  securityLevel: number; // 0..100
  equitySold: number; // 0..65%
  completedFundingRounds: string[];
  activeInvestorGoal: ActiveInvestorGoal | null;
  branches: string[];
  ipoDone: boolean;
  stockPrice: number;
  sharesOutstanding: number;
  ownProducts: Record<OwnProductId, OwnProductState>;
  activeBuildProductId: OwnProductId | null;
  sustentationContracts: SustentationContract[];
  supportTickets: SupportTicket[];
  acquiredRivals: string[];
  absorbedSaasMrr: number;
  absorbedPassivePts: number;
  emergencyReserve: number;
  stateMegaCompleted: boolean;
  lawyerTier: number;
  activeLawsuits: LawsuitCase[];
  lawsuitOpportunities: OutgoingLawsuitOpportunity[];
  lawsuitsWon: number;
  lawsuitsLost: number;
  livingEconomy: LivingEconomyState;
  stockQuotes: Record<string, { price: number; prevPrice: number }>;
  stockPortfolio: Record<string, { shares: number; avgPrice: number }>;
  activityCooldowns: Record<OfficeActivityId, number>;
  celebrationDaysLeft: number;
  gameJamBoostDays: number;
  marketingBoostDays: number;
  stats: GameStats;
  victoryAcknowledged: boolean;
}

export interface WorldCallout {
  id: string;
  type: 'hire' | 'contract' | 'upgrade_office' | 'upgrade_pc';
  label: string;
  sublabel: string;
  deskIndex?: number;
  x: number;
  y: number;
  visible: boolean;
  affordable: boolean;
}

export interface HoveredDeskInfo {
  deskIndex: number;
  x: number;
  y: number;
  employeeName: string | null;
  roleLabel: string;
  specialty: ContractCategory | null;
  traitLabel: string | null;
  assignmentLabel: string;
  pcName: string;
  pcHealth: number;
  energy: number;
  outputPerSec: number;
  statusText: string;
}

export interface FloatingPopup3D {
  id: string;
  text: string;
  color: string;
  worldX: number;
  worldY: number;
  worldZ: number;
  age: number;
  duration: number;
}

export interface FloatingToast {
  id: string;
  text: string;
  tone: 'positive' | 'negative' | 'info' | 'level';
}
