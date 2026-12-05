import {
  AchievementSpec,
  AiTierSpec,
  BenefitSpec,
  BranchSpec,
  CandidateOffer,
  ContractCategory,
  ContractOffer,
  EconomyPhase,
  EmployeeRoleId,
  EmployeeTraitId,
  FreelancerOfferSpec,
  FurnitureSpec,
  InvestorRoundSpec,
  LawyerSpec,
  LoanOffer,
  OfficeActivitySpec,
  OfficeTierSpec,
  OutgoingLawsuitOpportunity,
  OwnProductSpec,
  PcTierSpec,
  RivalCompanySpec,
  SaasTierSpec,
  SecurityUpgradeSpec,
  ServerRackPackSpec,
  TechNode,
  TraitSpec,
} from '../types/game';

export const OFFICE_TIERS: OfficeTierSpec[] = [
  {
    tier: 1,
    name: 'Sala Startup',
    subtitle: 'Espaço compacto para os primeiros contratos B2B',
    maxDesks: 4,
    upgradeCost: 0,
    minLevel: 1,
    width: 4.8,
    depth: 4.6,
    monthlyRent: 1450,
    baseServerCapacity: 12,
    features: ['4 estações', '12 cap. servidor', 'Aluguel $1.450/mês'],
  },
  {
    tier: 2,
    name: 'Estúdio Ágil',
    subtitle: 'Mais mesas, quadro Kanban e área verde',
    maxDesks: 6,
    upgradeCost: 11500,
    minLevel: 2,
    width: 6.4,
    depth: 5.4,
    monthlyRent: 4800,
    baseServerCapacity: 24,
    features: ['6 estações', '24 cap. servidor', 'Aluguel $4.800/mês'],
  },
  {
    tier: 3,
    name: 'Andar Corporativo',
    subtitle: 'Infraestrutura local com rack de servidores e café',
    maxDesks: 8,
    upgradeCost: 42000,
    minLevel: 4,
    width: 7.8,
    depth: 6.6,
    monthlyRent: 14500,
    baseServerCapacity: 48,
    features: ['8 estações', '48 cap. servidor', 'Aluguel $14.500/mês'],
  },
  {
    tier: 4,
    name: 'Hub Tech Enterprise',
    subtitle: 'Sede completa pronta para IA Neural e contratos globais',
    maxDesks: 12,
    upgradeCost: 135000,
    minLevel: 7,
    width: 9.8,
    depth: 7.8,
    monthlyRent: 42000,
    baseServerCapacity: 90,
    features: ['12 estações', '90 cap. servidor', 'Aluguel $42.000/mês'],
  },
  {
    tier: 5,
    name: 'Torre Campus Faria Lima',
    subtitle: 'Andar panorâmico duplo com sala de reuniões VIP e centro de mídia',
    maxDesks: 16,
    upgradeCost: 480000,
    minLevel: 9,
    width: 11.4,
    depth: 9.2,
    monthlyRent: 125000,
    baseServerCapacity: 185,
    features: ['16 estações', '185 cap. servidor', 'Aluguel $125.000/mês'],
  },
  {
    tier: 6,
    name: 'Sede Megacorporação Global',
    subtitle: 'Quartel-general Big Tech com janelas panorâmicas e parque de dados',
    maxDesks: 20,
    upgradeCost: 2400000,
    minLevel: 11,
    width: 13.0,
    depth: 10.6,
    monthlyRent: 360000,
    baseServerCapacity: 380,
    features: ['20 estações', '380 cap. servidor', 'Aluguel $360.000/mês'],
  },
];

export const PC_TIERS: PcTierSpec[] = [
  {
    tier: 1,
    name: 'PC Escritório Básico',
    subtitle: 'Monitor único 60Hz e CPU padrão',
    cost: 0,
    speedMultiplier: 1.0,
    minLevel: 1,
    accentColor: '#9CE840',
  },
  {
    tier: 2,
    name: 'Workstation Dev Pro',
    subtitle: 'SSD NVMe, 32GB RAM e monitor IPS amplo',
    cost: 3200,
    speedMultiplier: 1.65,
    minLevel: 1,
    accentColor: '#7AD41A',
  },
  {
    tier: 3,
    name: 'Setup Dual-Screen Ultra',
    subtitle: 'Dois monitores 4K e torre refrigerada',
    cost: 11500,
    speedMultiplier: 2.6,
    minLevel: 3,
    requiredTechId: 'hardware_dual',
    accentColor: '#22C55E',
  },
  {
    tier: 4,
    name: 'Estação GPU Dedicada',
    subtitle: 'Placa de aceleração local para compilações e modelos',
    cost: 34000,
    speedMultiplier: 4.1,
    minLevel: 4,
    requiredTechId: 'gpu_cluster',
    accentColor: '#06B6D4',
  },
  {
    tier: 5,
    name: 'Terminal Neural Quantum',
    subtitle: 'Visores panorâmicos integrados com co-processamento IA',
    cost: 92000,
    speedMultiplier: 6.8,
    minLevel: 6,
    requiredTechId: 'quantum_workstation',
    accentColor: '#8B5CF6',
  },
];

export const AI_TIERS: AiTierSpec[] = [
  {
    tier: 0,
    name: 'Sem Assistente de IA',
    subtitle: 'Produção 100% manual pela equipe',
    setupCost: 0,
    monthlyCost: 0,
    speedBonus: 0,
    payoutBonus: 0,
    bugReduction: 0,
    serverDemand: 0,
    minLevel: 1,
  },
  {
    tier: 1,
    name: 'IA Copiloto de Código',
    subtitle: 'Autocompletar inteligente e revisão instantânea',
    setupCost: 1100,
    monthlyCost: 750,
    speedBonus: 0.35,
    payoutBonus: 0.05,
    bugReduction: 0.25,
    serverDemand: 6,
    minLevel: 1,
  },
  {
    tier: 2,
    name: 'IA Engenheiro Full-Stack',
    subtitle: 'Gera módulos, testes unitários e APIs completas',
    setupCost: 4800,
    monthlyCost: 2900,
    speedBonus: 0.75,
    payoutBonus: 0.12,
    bugReduction: 0.45,
    serverDemand: 14,
    minLevel: 3,
    requiredTechId: 'ai_copilot',
  },
  {
    tier: 3,
    name: 'Agentes Autônomos QA & Ops',
    subtitle: 'Pipeline contínuo de deploy e correção automática de bugs',
    setupCost: 14500,
    monthlyCost: 8800,
    speedBonus: 1.4,
    payoutBonus: 0.22,
    bugReduction: 0.85,
    serverDemand: 28,
    minLevel: 5,
    requiredTechId: 'ai_agents',
  },
  {
    tier: 4,
    name: 'Enxame Neural Corporativo',
    subtitle: 'Modelo proprietário no servidor local acelerando cada entrega',
    setupCost: 42000,
    monthlyCost: 24000,
    speedBonus: 2.5,
    payoutBonus: 0.38,
    bugReduction: 0.95,
    serverDemand: 55,
    minLevel: 7,
    requiredTechId: 'ai_proprietary',
  },
];

export const SAAS_TIERS: SaasTierSpec[] = [
  {
    tier: 1,
    name: 'Nexus CRM Lite',
    subtitle: 'Micro-SaaS de gestão de clientes para PMEs',
    buildCost: 5500,
    monthlyServerCost: 450,
    monthlyRevenue: 2100,
    serverDemand: 10,
    minLevel: 2,
  },
  {
    tier: 2,
    name: 'Nexus Cloud ERP',
    subtitle: 'Plataforma B2B de faturamento e estoque em nuvem',
    buildCost: 18500,
    monthlyServerCost: 1600,
    monthlyRevenue: 6800,
    serverDemand: 22,
    minLevel: 3,
    requiredTechId: 'b2b_enterprise',
  },
  {
    tier: 3,
    name: 'Nexus AI Analytics',
    subtitle: 'Suite preditiva de dados com assinaturas corporativas',
    buildCost: 46000,
    monthlyServerCost: 4200,
    monthlyRevenue: 18500,
    serverDemand: 42,
    minLevel: 5,
    requiredTechId: 'ai_agents',
  },
  {
    tier: 4,
    name: 'Nexus Core Global Cloud',
    subtitle: 'Infraestrutura SaaS multi-região de receita recorrente massiva',
    buildCost: 115000,
    monthlyServerCost: 11000,
    monthlyRevenue: 48000,
    serverDemand: 78,
    minLevel: 7,
    requiredTechId: 'ai_proprietary',
  },
];

export const OWN_PRODUCTS_CATALOG: OwnProductSpec[] = [
  {
    id: 'saas_erp',
    name: 'Nexus SaaS Cloud B2B',
    categoryLabel: 'Plataforma SaaS',
    subtitle: 'Software corporativo por assinatura até se tornar um backbone cloud global.',
    minLevel: 2,
    levels: [
      { level: 1, title: 'CRM Lite PMEs', cost: 4800, workRequired: 420, monthlyRevenue: 2900, monthlyServerCost: 550, serverDemand: 10, valuationBonus: 32000 },
      { level: 2, title: 'ERP Cloud Fiscal', cost: 17500, workRequired: 1200, monthlyRevenue: 9800, monthlyServerCost: 1900, serverDemand: 20, valuationBonus: 105000 },
      { level: 3, title: 'Suite Financeira Enterprise', cost: 58000, workRequired: 3400, monthlyRevenue: 29000, monthlyServerCost: 5400, serverDemand: 38, valuationBonus: 310000 },
      { level: 4, title: 'Cloud Global Multi-Tenant', cost: 185000, workRequired: 8500, monthlyRevenue: 84000, monthlyServerCost: 15500, serverDemand: 68, valuationBonus: 920000 },
      { level: 5, title: 'Infraestrutura SaaS Mundial', cost: 520000, workRequired: 21000, monthlyRevenue: 240000, monthlyServerCost: 48000, serverDemand: 110, valuationBonus: 3200000 },
      { level: 6, title: 'Suite Global Fortune 500', cost: 1650000, workRequired: 52000, monthlyRevenue: 760000, monthlyServerCost: 165000, serverDemand: 190, valuationBonus: 12500000 },
      { level: 7, title: 'Nuvem Multi-Continente', cost: 7200000, workRequired: 135000, monthlyRevenue: 2800000, monthlyServerCost: 640000, serverDemand: 340, valuationBonus: 58000000 },
      { level: 8, title: 'Backbone Cloud Mundial (AWS/GCP)', cost: 34000000, workRequired: 360000, monthlyRevenue: 11500000, monthlyServerCost: 2800000, serverDemand: 620, valuationBonus: 320000000 },
    ],
  },
  {
    id: 'social_network',
    name: 'PulseNet Holding (Meta / Alphabet)',
    categoryLabel: 'Rede Social & Big Tech',
    subtitle: 'Evolua de rede universitária para um conglomerado multimilionário/bilionário estilo Meta & Google.',
    minLevel: 3,
    levels: [
      { level: 1, title: 'Beta Universitário', cost: 8500, workRequired: 620, monthlyRevenue: 2600, monthlyServerCost: 850, serverDemand: 14, valuationBonus: 72000 },
      { level: 2, title: 'Comunidades & Feed Viral', cost: 32000, workRequired: 1850, monthlyRevenue: 13500, monthlyServerCost: 3100, serverDemand: 30, valuationBonus: 260000 },
      { level: 3, title: 'Vídeos Curtos & Ads Engine', cost: 115000, workRequired: 5200, monthlyRevenue: 52000, monthlyServerCost: 10500, serverDemand: 55, valuationBonus: 980000 },
      { level: 4, title: 'Rede Nacional 40M Usuários', cost: 420000, workRequired: 13500, monthlyRevenue: 190000, monthlyServerCost: 38000, serverDemand: 95, valuationBonus: 4200000 },
      { level: 5, title: 'Megaplataforma Global Social', cost: 1650000, workRequired: 34000, monthlyRevenue: 740000, monthlyServerCost: 155000, serverDemand: 160, valuationBonus: 22000000 },
      { level: 6, title: 'Ecossistema Mensageria & Stories (Grupo Meta)', cost: 7400000, workRequired: 85000, monthlyRevenue: 3400000, monthlyServerCost: 780000, serverDemand: 280, valuationBonus: 110000000 },
      { level: 7, title: 'Holding Buscador, Vídeo & Ads Global (Alphabet)', cost: 29000000, workRequired: 215000, monthlyRevenue: 14500000, monthlyServerCost: 3500000, serverDemand: 500, valuationBonus: 540000000 },
      { level: 8, title: 'Conglomerado Big Tech Meta-Alphabet ($2B+)', cost: 98000000, workRequired: 540000, monthlyRevenue: 48000000, monthlyServerCost: 12500000, serverDemand: 920, valuationBonus: 2100000000 },
    ],
  },
  {
    id: 'ai_company',
    name: 'NexusAI Labs (Big Tech IA)',
    categoryLabel: 'Empresa de IA Própria',
    subtitle: 'Laboratório próprio de modelos de IA que vende APIs globais e acelera sua engenharia.',
    minLevel: 4,
    requiredTechId: 'ai_copilot',
    levels: [
      { level: 1, title: 'API Copiloto v1', cost: 18500, workRequired: 1200, monthlyRevenue: 6200, monthlyServerCost: 1600, serverDemand: 18, valuationBonus: 125000, speedBonus: 0.08 },
      { level: 2, title: 'Plataforma Agentes B2B', cost: 64000, workRequired: 3500, monthlyRevenue: 24500, monthlyServerCost: 6200, serverDemand: 36, valuationBonus: 420000, speedBonus: 0.15 },
      { level: 3, title: 'Modelo Multimodal Próprio', cost: 210000, workRequired: 9200, monthlyRevenue: 82000, monthlyServerCost: 21000, serverDemand: 68, valuationBonus: 1500000, speedBonus: 0.22 },
      { level: 4, title: 'Cluster Fundacional Enterprise', cost: 680000, workRequired: 22000, monthlyRevenue: 280000, monthlyServerCost: 68000, serverDemand: 115, valuationBonus: 6200000, speedBonus: 0.3 },
      { level: 5, title: 'Superinteligência Comercial', cost: 2100000, workRequired: 52000, monthlyRevenue: 920000, monthlyServerCost: 220000, serverDemand: 185, valuationBonus: 24000000, speedBonus: 0.38 },
      { level: 6, title: 'Nuvem Fundacional Global', cost: 6200000, workRequired: 125000, monthlyRevenue: 2900000, monthlyServerCost: 720000, serverDemand: 300, valuationBonus: 95000000, speedBonus: 0.46 },
      { level: 7, title: 'AGI Corporativa & Robótica', cost: 24000000, workRequired: 290000, monthlyRevenue: 11200000, monthlyServerCost: 2800000, serverDemand: 520, valuationBonus: 430000000, speedBonus: 0.56 },
      { level: 8, title: 'Infraestrutura IA Planetária', cost: 82000000, workRequired: 650000, monthlyRevenue: 38000000, monthlyServerCost: 9800000, serverDemand: 880, valuationBonus: 1650000000, speedBonus: 0.68 },
    ],
  },
];

export const STATE_MEGA_CONTRACT: ContractOffer = {
  id: 'state_mega_100m',
  title: 'Sistema Soberano Nacional & Nuvem Estatal',
  client: 'Governo Federal · Ministério da Tecnologia',
  category: 'Enterprise',
  minLevel: 8,
  requiredTechId: 'ai_proprietary',
  requiredPcTier: 5,
  requiresLgpd: true,
  isStateMega: true,
  upfrontCost: 8500000,
  workRequired: 780000,
  payout: 100000000,
  xpReward: 42000,
  deadlineDays: 72,
  bugRate: 2.1,
  tag: 'Estatal $100M',
};

export const SUPPORT_ISSUE_TEMPLATES = [
  { issue: 'Patch de Segurança Urgente em Produção', cost: 750, rewardCash: 2500 },
  { issue: 'Otimização de Banco de Dados em Pico', cost: 950, rewardCash: 3200 },
  { issue: 'Ajuste de Integração Fiscal / API', cost: 600, rewardCash: 2100 },
  { issue: 'Atualização de SLA & Logs de Auditoria', cost: 1250, rewardCash: 3900 },
];

export const SERVER_RACK_PACKS: ServerRackPackSpec[] = [
  {
    id: 'rack_mini',
    name: 'Módulo Rack Edge (+12 Cap.)',
    capacityAdded: 12,
    cost: 2800,
    monthlyCost: 450,
    minOfficeTier: 1,
  },
  {
    id: 'rack_cloud',
    name: 'Cluster Nuvem Redundante (+30 Cap.)',
    capacityAdded: 30,
    cost: 9600,
    monthlyCost: 1350,
    minOfficeTier: 2,
  },
  {
    id: 'rack_datacenter',
    name: 'Bloco Datacenter Dedicado (+70 Cap.)',
    capacityAdded: 70,
    cost: 28000,
    monthlyCost: 3400,
    minOfficeTier: 3,
  },
  {
    id: 'rack_hyperscale',
    name: 'Parque Datacenter Hyperscale (+220 Cap.)',
    capacityAdded: 220,
    cost: 115000,
    monthlyCost: 14500,
    minOfficeTier: 4,
  },
  {
    id: 'rack_global_cdn',
    name: 'Rede Global CDN & Submarina (+600 Cap.)',
    capacityAdded: 600,
    cost: 480000,
    monthlyCost: 58000,
    minOfficeTier: 4,
  },
];

export const SECURITY_UPGRADES: SecurityUpgradeSpec[] = [
  {
    id: 'firewall',
    name: 'Firewall & WAF Zero-Trust',
    description: 'Bloqueia invasões básicas e reduz risco de ataques em servidores.',
    cost: 2600,
    monthlyCost: 380,
    securityPoints: 30,
    minLevel: 1,
  },
  {
    id: 'pentest',
    name: 'Auditoria Pentest & SOC 24h',
    description: 'Monitoramento contínuo contra vazamentos e falhas críticas.',
    cost: 8400,
    monthlyCost: 1150,
    securityPoints: 35,
    minLevel: 3,
  },
  {
    id: 'lgpd_iso',
    name: 'Certificação LGPD & ISO-27001',
    description: 'Credencia a empresa para contratos Enterprise/Bancos com proteção jurídica.',
    cost: 19500,
    monthlyCost: 2200,
    securityPoints: 35,
    minLevel: 4,
    grantsLgpd: true,
  },
];

export const BENEFITS_CATALOG: BenefitSpec[] = [
  {
    id: 'health_plan',
    name: 'Plano de Saúde Corporativo',
    description: 'Reduz em 50% o risco de perda para headhunters e melhora recuperação.',
    costPerDevMonthly: 150,
    speedBonus: 0.03,
    poachProtection: 0.5,
    energyRecoveryBonus: 0.12,
  },
  {
    id: 'meal_bonus',
    name: 'Vale Refeição & Auxílio Home',
    description: 'Aumenta a motivação diária e entrega contínua da equipe.',
    costPerDevMonthly: 120,
    speedBonus: 0.08,
    poachProtection: 0.15,
    energyRecoveryBonus: 0.05,
  },
  {
    id: 'plr',
    name: 'PLR (8% do Lucro Líquido)',
    description: 'Distribui 8% do lucro mensal positivo. +12% velocidade e +2 Reputação/mês.',
    costPerDevMonthly: 0,
    profitShareRate: 0.08,
    speedBonus: 0.12,
    poachProtection: 0.7,
    energyRecoveryBonus: 0.1,
  },
];

export const INVESTOR_ROUNDS: InvestorRoundSpec[] = [
  {
    id: 'angel_round',
    name: 'Rodada Anjo',
    investorName: 'Venture Angels Sul',
    cashRaised: 18000,
    equityPercent: 12,
    minLevel: 1,
    goalMonths: 3,
    targetMonthlyRevenue: 7500,
    goalDescription: 'Atingir $7.500+ de receita mensal em até 3 meses.',
  },
  {
    id: 'seed_round',
    name: 'Rodada Seed',
    investorName: 'Kaszek & LatAm Tech Fund',
    cashRaised: 68000,
    equityPercent: 18,
    minLevel: 3,
    goalMonths: 4,
    targetMonthlyRevenue: 24000,
    goalDescription: 'Atingir $24.000+ de receita mensal em até 4 meses.',
  },
  {
    id: 'series_a',
    name: 'Série A Venture',
    investorName: 'Sequoia Global Tech',
    cashRaised: 240000,
    equityPercent: 22,
    minLevel: 6,
    goalMonths: 5,
    targetMonthlyRevenue: 75000,
    goalDescription: 'Atingir $75.000+ de receita mensal em até 5 meses.',
  },
];

export const BRANCH_CATALOG: BranchSpec[] = [
  {
    id: 'branch_fln',
    name: 'Filial Florianópolis',
    city: 'Ilha do Silício · BR',
    openCost: 42000,
    monthlyCost: 4200,
    passivePtsPerSec: 32,
    payoutBonus: 0.06,
    extraContractSlot: 1,
    minLevel: 5,
    description: 'Adiciona +32 pts/s passivos, +1 vaga de contrato simultâneo e +6% valor.',
  },
  {
    id: 'branch_sp',
    name: 'Filial São Paulo',
    city: 'Faria Lima · B2B',
    openCost: 96000,
    monthlyCost: 8800,
    passivePtsPerSec: 55,
    payoutBonus: 0.16,
    extraContractSlot: 1,
    minLevel: 6,
    description: 'Polo comercial B2B: +55 pts/s, +16% valor dos contratos e +1 vaga de projeto.',
  },
  {
    id: 'branch_lisboa',
    name: 'Filial Lisboa Global',
    city: 'Europa · EUR/USD',
    openCost: 195000,
    monthlyCost: 16500,
    passivePtsPerSec: 95,
    payoutBonus: 0.28,
    extraContractSlot: 1,
    minLevel: 8,
    description: 'Operação internacional: +95 pts/s passivos e +28% valor global dos contratos.',
  },
];

export const EMPLOYEE_TRAITS: Record<EmployeeTraitId, TraitSpec> = {
  workaholic: {
    id: 'workaholic',
    label: 'Workaholic',
    description: '+18% velocidade, mas consome 25% mais energia.',
    positive: true,
  },
  qa_guru: {
    id: 'qa_guru',
    label: 'Mestre QA',
    description: '-35% geração de bugs nos contratos em que atua.',
    positive: true,
  },
  security_expert: {
    id: 'security_expert',
    label: 'Guardião Cyber',
    description: '+15 Segurança Corporativa e reduz chance de incidentes.',
    positive: true,
  },
  fast_learner: {
    id: 'fast_learner',
    label: 'Polivalente',
    description: 'Reduz 20% da Dívida Técnica gerada e acelera limpeza.',
    positive: true,
  },
  mentor: {
    id: 'mentor',
    label: 'Mentor Ágil',
    description: '+6% velocidade bônus para toda a equipe do escritório.',
    positive: true,
  },
  solo_coder: {
    id: 'solo_coder',
    label: 'Lobo Solitário',
    description: '+20% velocidade em equipes pequenas (até 5 devs), -10% acima disso.',
    positive: true,
  },
  diva: {
    id: 'diva',
    label: 'Exigente',
    description: '+14% velocidade, porém exige aumento maior se assediado (+22%).',
    positive: false,
  },
};

export const FREELANCER_OFFERS: FreelancerOfferSpec[] = [
  {
    id: 'free_fullstack',
    title: 'Squad Freelancer Full-Stack',
    specialty: 'Web',
    outputPerSec: 20,
    durationDays: 6,
    cost: 1450,
    minLevel: 1,
  },
  {
    id: 'free_cloud',
    title: 'Especialista DevOps & Cloud',
    specialty: 'Cloud',
    outputPerSec: 36,
    durationDays: 7,
    cost: 3400,
    minLevel: 3,
  },
  {
    id: 'free_ai',
    title: 'Consultor Sênior de IA',
    specialty: 'IA',
    outputPerSec: 64,
    durationDays: 8,
    cost: 7600,
    minLevel: 5,
  },
];

export const FURNITURE_CATALOG: FurnitureSpec[] = [
  {
    id: 'espresso',
    name: 'Barista Expresso Pro',
    description: 'Café especial sempre fresco para manter o foco do time.',
    cost: 1600,
    minOfficeTier: 1,
    effectLabel: '+25% recuperação de energia',
    energyRecoveryBonus: 0.25,
    speedBonus: 0.04,
    bugReductionBonus: 0,
  },
  {
    id: 'fridge',
    name: 'Frigobar Energético',
    description: 'Bebidas geladas e snacks próximos às estações.',
    cost: 2400,
    minOfficeTier: 1,
    effectLabel: '+5% velocidade & +20% energia',
    energyRecoveryBonus: 0.2,
    speedBonus: 0.05,
    bugReductionBonus: 0,
  },
  {
    id: 'sofa',
    name: 'Sofá Lounge Criativo',
    description: 'Espaço de descanso confortável para evitar burnout.',
    cost: 4200,
    minOfficeTier: 2,
    effectLabel: '+40% recuperação de energia',
    energyRecoveryBonus: 0.4,
    speedBonus: 0,
    bugReductionBonus: 0.05,
  },
  {
    id: 'ac_unit',
    name: 'Climatização Inverter',
    description: 'Temperatura ideal para humanos e servidores.',
    cost: 5800,
    minOfficeTier: 2,
    effectLabel: '+8% velocidade global',
    energyRecoveryBonus: 0.1,
    speedBonus: 0.08,
    bugReductionBonus: 0,
  },
  {
    id: 'pingpong',
    name: 'Mesa de Ping-Pong',
    description: 'Partidas rápidas entre sprints aumentam a moral.',
    cost: 9500,
    minOfficeTier: 3,
    effectLabel: '+10% velocidade & +35% energia',
    energyRecoveryBonus: 0.35,
    speedBonus: 0.1,
    bugReductionBonus: 0,
  },
  {
    id: 'printer3d',
    name: 'Lab Prototipagem 3D',
    description: 'Estação de P&D com cabeçote animado e hardware experimental.',
    cost: 18000,
    minOfficeTier: 3,
    effectLabel: '+12% velocidade & -15% bugs',
    energyRecoveryBonus: 0,
    speedBonus: 0.12,
    bugReductionBonus: 0.15,
  },
  {
    id: 'arcade_zone',
    name: 'Sala de Jogos & Arcade',
    description: 'Fliperamas luminosos e TV para organizar torneios internos no escritório.',
    cost: 24000,
    minOfficeTier: 2,
    effectLabel: '+10% vel. & +35% energia (Turbina Jogos)',
    energyRecoveryBonus: 0.35,
    speedBonus: 0.1,
    bugReductionBonus: 0.05,
  },
  {
    id: 'meeting_pod',
    name: 'Sala Executiva & Jurídica',
    description: 'Cabine de vidro com mesa holográfica para fechar contratos e audiências.',
    cost: 38000,
    minOfficeTier: 3,
    effectLabel: '+10% vel. & +8% bônus de defesa jurídica',
    energyRecoveryBonus: 0.1,
    speedBonus: 0.1,
    bugReductionBonus: 0.08,
  },
  {
    id: 'led_ticker',
    name: 'Painel Bolsa & Economia 3D',
    description: 'Telão panorâmico na parede mostrando em tempo real o mercado financeiro.',
    cost: 62000,
    minOfficeTier: 4,
    effectLabel: '+12% velocidade & melhora negociações',
    energyRecoveryBonus: 0,
    speedBonus: 0.12,
    bugReductionBonus: 0.05,
  },
  {
    id: 'robot_assistant',
    name: 'Robô Autônomo de Café & Ops',
    description: 'Robô móvel animado que patrulha os corredores entregando café e peças.',
    cost: 95000,
    minOfficeTier: 4,
    effectLabel: '+14% velocidade & +40% energia contínua',
    energyRecoveryBonus: 0.4,
    speedBonus: 0.14,
    bugReductionBonus: 0.08,
  },
];

export const LAWYER_TIERS: LawyerSpec[] = [
  {
    tier: 1,
    name: 'Consultor Tributário Júnior',
    firmName: 'Silva & Associados Legal',
    description: 'Reduz impostos mensais via planejamento fiscal e defende ações pequenas.',
    retainerCost: 4500,
    monthlySalary: 1400,
    taxReduction: 0.12,
    winRateBonus: 0.16,
    settlementDiscount: 0.15,
    minLevel: 1,
  },
  {
    tier: 2,
    name: 'Banca Financeira & Contratos',
    firmName: 'Vanguard Direito Digital',
    description: 'Especialista em disputas B2B, proteção de caixa e blindagem contratual.',
    retainerCost: 22000,
    monthlySalary: 5800,
    taxReduction: 0.22,
    winRateBonus: 0.28,
    settlementDiscount: 0.25,
    minLevel: 3,
  },
  {
    tier: 3,
    name: 'Escritório Big Law Corporativo',
    firmName: 'Pinheiro & Nexus Partners',
    description: 'Alta taxa de vitória em patentes, redução forte de tributos e acordos favoráveis.',
    retainerCost: 95000,
    monthlySalary: 22000,
    taxReduction: 0.3,
    winRateBonus: 0.38,
    settlementDiscount: 0.34,
    minLevel: 6,
  },
  {
    tier: 4,
    name: 'Conselho Jurídico Wall Street',
    firmName: 'Apex Global Antitrust & Tax',
    description: 'Elite mundial para defender conglomerados, vencer antitruste e processar rivais.',
    retainerCost: 420000,
    monthlySalary: 88000,
    taxReduction: 0.38,
    winRateBonus: 0.46,
    settlementDiscount: 0.42,
    minLevel: 8,
  },
];

export const OFFICE_ACTIVITIES: OfficeActivitySpec[] = [
  {
    id: 'esports_cup',
    title: 'Organizar Copa de Games & Ping-Pong',
    subtitle: 'Torneio interno animado no escritório que recarrega energia e moral da equipe.',
    cost: 1200,
    cooldownDays: 10,
    minLevel: 1,
    effectLabel: 'Energia 100%, +8d Moral (+20% vel.) & festa 3D',
  },
  {
    id: 'game_jam',
    title: 'Organizar Game Jam & Hackathon 48h',
    subtitle: 'A equipe cria protótipos de jogos/apps em alta velocidade e limpa bugs!',
    cost: 3400,
    cooldownDays: 14,
    minLevel: 2,
    effectLabel: '+22% produção por 6d, -12% Dívida Téc., +XP e bônus viral',
  },
  {
    id: 'tech_workshop',
    title: 'Bootcamp & Mentoria Técnica',
    subtitle: 'Treinamento intensivo para evoluir os devs e reduzir vulnerabilidades.',
    cost: 4200,
    cooldownDays: 12,
    minLevel: 2,
    effectLabel: '+XP para todos os devs, +4 Segurança e -10% Dívida Téc.',
  },
  {
    id: 'marketing_blitz',
    title: 'Campanha de Mídia & Viralização',
    subtitle: 'Impulsiona suas Redes Sociais, SaaS e IA própria para atrair usuários pagos.',
    cost: 9500,
    cooldownDays: 15,
    minLevel: 3,
    effectLabel: '+35% receita de Produtos Próprios por 12d e +3 Reputação',
  },
];

export interface RoleSpec {
  id: EmployeeRoleId;
  label: string;
  description: string;
  hireCost: number;
  monthlySalary: number;
  baseOutput: number;
  minLevel: number;
  nextRoleId?: EmployeeRoleId;
  promoteCost?: number;
}

export const ROLE_SPECS: RoleSpec[] = [
  {
    id: 'junior',
    label: 'Dev Júnior',
    description: 'Ideal para iniciar projetos web e manutenção.',
    hireCost: 1800,
    monthlySalary: 950,
    baseOutput: 6.5,
    minLevel: 1,
    nextRoleId: 'mid',
    promoteCost: 2400,
  },
  {
    id: 'mid',
    label: 'Dev Pleno',
    description: 'Entrega consistente em apps, APIs e cloud.',
    hireCost: 4400,
    monthlySalary: 1950,
    baseOutput: 12.5,
    minLevel: 1,
    nextRoleId: 'senior',
    promoteCost: 6500,
  },
  {
    id: 'senior',
    label: 'Dev Sênior',
    description: 'Alta velocidade em arquitetura crítica e escalável.',
    hireCost: 11500,
    monthlySalary: 4200,
    baseOutput: 24.0,
    minLevel: 3,
    nextRoleId: 'architect',
    promoteCost: 15500,
  },
  {
    id: 'architect',
    label: 'Arquiteto de IA',
    description: 'Multiplica entregas de alta complexidade e IA.',
    hireCost: 28000,
    monthlySalary: 8800,
    baseOutput: 45.0,
    minLevel: 5,
  },
];

export const SPECIALTIES: ContractCategory[] = ['Web', 'Mobile', 'Cloud', 'Enterprise', 'IA'];

export const DEV_NAMES = [
  'Lucas',
  'Mariana',
  'Gabriel',
  'Beatriz',
  'Rafael',
  'Camila',
  'Thiago',
  'Larissa',
  'Matheus',
  'Juliana',
  'Bruno',
  'Helena',
  'Pedro',
  'Sofia',
  'Diego',
  'Amanda',
  'Caio',
  'Fernanda',
  'Gustavo',
  'Isabela',
];

export const SHIRT_PALETTE = [
  '#2563EB',
  '#DC2626',
  '#16A34A',
  '#7C3AED',
  '#D97706',
  '#0891B2',
  '#DB2777',
  '#4F46E5',
  '#059669',
  '#EA580C',
  '#0284C7',
  '#9333EA',
];

export const TECH_TREE: TechNode[] = [
  {
    id: 'agile_sprint',
    name: 'Metodologia Ágil & Git',
    branch: 'Engenharia',
    description: 'Padroniza sprints e acelera toda a entrega de código.',
    cost: 1800,
    minLevel: 1,
    effectLabel: '+15% velocidade global da equipe',
  },
  {
    id: 'ai_copilot',
    name: 'Integração IA Generativa',
    branch: 'Inteligência Artificial',
    description: 'Desbloqueia assinatura de IA Engenheiro Full-Stack.',
    cost: 4200,
    minLevel: 2,
    effectLabel: 'Libera IA Nível 2 e +8% eficiência',
  },
  {
    id: 'hardware_dual',
    name: 'Estações Multi-Monitor',
    branch: 'Infraestrutura',
    description: 'Habilita compra de Setups Dual-Screen Ultra para os devs.',
    cost: 5600,
    minLevel: 2,
    effectLabel: 'Libera PCs Tier 3',
  },
  {
    id: 'multi_squad',
    name: 'Gestão Multi-Squad',
    branch: 'Engenharia',
    description: 'Permite +1 contrato simultâneo além do limite da equipe.',
    cost: 6200,
    minLevel: 2,
    requires: ['agile_sprint'],
    effectLabel: '+1 vaga de projeto simultâneo',
  },
  {
    id: 'b2b_enterprise',
    name: 'Certificação B2B Cloud',
    branch: 'Negócios',
    description: 'Credencia a empresa para contratos corporativos e SaaS ERP.',
    cost: 7500,
    minLevel: 3,
    requires: ['agile_sprint'],
    effectLabel: '+15% valor de contratos & SaaS Nv.2',
  },
  {
    id: 'cicd_pipeline',
    name: 'Pipeline CI/CD Automatizado',
    branch: 'Engenharia',
    description: 'Testes e deploys automáticos reduzem bugs e dívida técnica.',
    cost: 14000,
    minLevel: 3,
    requires: ['agile_sprint'],
    effectLabel: '+25% velocidade, -35% bugs & -30% dívida',
  },
  {
    id: 'gpu_cluster',
    name: 'Computação GPU Local',
    branch: 'Infraestrutura',
    description: 'Permite instalar estações com GPUs dedicadas.',
    cost: 19500,
    minLevel: 4,
    requires: ['hardware_dual'],
    effectLabel: 'Libera PCs Tier 4',
  },
  {
    id: 'ai_agents',
    name: 'Orquestração de Agentes IA',
    branch: 'Inteligência Artificial',
    description: 'Desbloqueia agentes autônomos de QA e contratos de IA.',
    cost: 24000,
    minLevel: 4,
    requires: ['ai_copilot'],
    effectLabel: 'Libera IA Nível 3 & SaaS Nv.3',
  },
  {
    id: 'prime_credit',
    name: 'Rating Bancário AAA',
    branch: 'Negócios',
    description: 'Reduz juros bancários em 30% e libera crédito Venture.',
    cost: 28000,
    minLevel: 5,
    requires: ['b2b_enterprise'],
    effectLabel: '-30% juros & +100 Score de Crédito',
  },
  {
    id: 'quantum_workstation',
    name: 'Arquitetura Neural & Quantum',
    branch: 'Infraestrutura',
    description: 'Libera os terminais de ponta para toda a equipe.',
    cost: 52000,
    minLevel: 6,
    requires: ['gpu_cluster'],
    effectLabel: 'Libera PCs Tier 5',
  },
  {
    id: 'ai_proprietary',
    name: 'LLM Proprietário Nexus',
    branch: 'Inteligência Artificial',
    description: 'Modelo exclusivo rodando no núcleo holográfico do escritório.',
    cost: 68000,
    minLevel: 7,
    requires: ['ai_agents'],
    effectLabel: 'Libera IA Nv.4, SaaS Nv.4 & +30% contratos',
  },
];

export const LOAN_OFFERS: LoanOffer[] = [
  {
    id: 'loan_seed',
    name: 'Capital de Giro Rápido',
    bankName: 'Banco Startup Brasil',
    principal: 5000,
    interestRate: 0.14,
    installments: 5,
    minLevel: 1,
    minCreditScore: 450,
  },
  {
    id: 'loan_growth',
    name: 'Crédito Expansão Tech',
    bankName: 'Banco Digital B2B',
    principal: 18000,
    interestRate: 0.18,
    installments: 6,
    minLevel: 2,
    minCreditScore: 550,
  },
  {
    id: 'loan_scale',
    name: 'Fundo Infraestrutura Cloud',
    bankName: 'Nexus Capital Bank',
    principal: 55000,
    interestRate: 0.2,
    installments: 8,
    minLevel: 4,
    minCreditScore: 650,
  },
  {
    id: 'loan_enterprise',
    name: 'Linha Venture Enterprise',
    bankName: 'Global Tech Reserve',
    principal: 140000,
    interestRate: 0.22,
    installments: 10,
    minLevel: 6,
    minCreditScore: 720,
  },
];

export const ACHIEVEMENTS: AchievementSpec[] = [
  {
    id: 'first_contract',
    title: 'Primeiro Deploy',
    description: 'Conclua seu 1º contrato B2B.',
    rewardCash: 800,
  },
  {
    id: 'multi_task',
    title: 'Multitarefa Ágil',
    description: 'Trabalhe em 2 contratos ao mesmo tempo.',
    rewardCash: 1500,
  },
  {
    id: 'full_house',
    title: 'Escritório Lotado',
    description: 'Atinja pelo menos 6 desenvolvedores na equipe.',
    rewardCash: 3500,
  },
  {
    id: 'ai_powered',
    title: 'Produção Aumentada por IA',
    description: 'Ative qualquer serviço de Inteligência Artificial.',
    rewardCash: 1200,
  },
  {
    id: 'saas_founder',
    title: 'Receita Recorrente (MRR)',
    description: 'Lance seu primeiro produto SaaS próprio.',
    rewardCash: 2500,
  },
  {
    id: 'bug_hunter',
    title: 'Caçador de Bugs',
    description: 'Corrija 10 bugs durante os projetos.',
    rewardCash: 2000,
  },
  {
    id: 'early_bird',
    title: 'Entrega Relâmpago',
    description: 'Conclua 5 contratos com bônus de entrega antecipada.',
    rewardCash: 4000,
  },
  {
    id: 'credit_master',
    title: 'Score Excelente',
    description: 'Alcance 800+ de Score de Crédito Bancário.',
    rewardCash: 5000,
  },
  {
    id: 'ipo_listed',
    title: 'Empresa Listada (IPO)',
    description: 'Abra capital na bolsa de valores com sucesso.',
    rewardCash: 40000,
  },
  {
    id: 'million_club',
    title: 'Clube do Meio Milhão',
    description: 'Acumule $500.000 em caixa.',
    rewardCash: 25000,
  },
];

export const RIVAL_COMPANIES: RivalCompanySpec[] = [
  { id: 'rival_pixel', name: 'PixelCraft Studio', baseValuation: 35000, saasMrr: 1400, vipClient: 'Varejo Digital BR', devsCount: 1, specialty: 'Web' },
  { id: 'rival_byte', name: 'ByteWave Sistemas', baseValuation: 95000, saasMrr: 3800, vipClient: 'TransLog Express', devsCount: 1, specialty: 'Mobile' },
  { id: 'rival_cloud', name: 'CloudNine Brasil', baseValuation: 240000, saasMrr: 8200, vipClient: 'Rede Saúde Total', devsCount: 2, specialty: 'Cloud' },
  { id: 'rival_vortex', name: 'Vortex Dev Labs', baseValuation: 580000, saasMrr: 18500, vipClient: 'Banco Atlântico', devsCount: 2, specialty: 'Enterprise' },
  { id: 'rival_titan', name: 'Titan IA Corp', baseValuation: 1450000, saasMrr: 44000, vipClient: 'Holding Energia S.A.', devsCount: 2, specialty: 'IA' },
  { id: 'rival_omni', name: 'OmniTech Global', baseValuation: 4200000, saasMrr: 115000, vipClient: 'Consórcio Global Tech', devsCount: 3, specialty: 'IA' },
  { id: 'rival_apex_holding', name: 'Apex Social & Ads Group', baseValuation: 18500000, saasMrr: 420000, vipClient: 'Rede Mídia Américas', devsCount: 3, specialty: 'Cloud' },
  { id: 'rival_novasearch', name: 'NovaSearch Alphabet Corp', baseValuation: 64000000, saasMrr: 1450000, vipClient: 'Consórcio BigTech Global', devsCount: 4, specialty: 'IA' },
];

export interface StrategicGoalSpec {
  id: string;
  phase: string;
  title: string;
  description: string;
  rewardCash: number;
  rewardXp: number;
}

export const STRATEGIC_GOALS: StrategicGoalSpec[] = [
  {
    id: 'goal_bootstrap',
    phase: 'Fase 1 · Sobrevivência',
    title: 'Operação Sustentável',
    description: 'Feche 2 meses consecutivos com lucro líquido positivo e tenha 3+ devs.',
    rewardCash: 3500,
    rewardXp: 250,
  },
  {
    id: 'goal_scale_studio',
    phase: 'Fase 2 · Expansão',
    title: 'Estúdio Ágil Equipado',
    description: 'Expanda para a Sede Tier 2 e tenha pelo menos 2 estações com PC Tier 2+.',
    rewardCash: 8000,
    rewardXp: 450,
  },
  {
    id: 'goal_saas_mrr',
    phase: 'Fase 2 · Recorrência',
    title: 'Independência SaaS',
    description: 'Atinja $6.500+/mês em MRR de SaaS com SLA em 100%.',
    rewardCash: 15000,
    rewardXp: 700,
  },
  {
    id: 'goal_credit_clean',
    phase: 'Fase 3 · Solidez',
    title: 'Governança & Segurança',
    description: 'Alcance Reputação 75+, Certificação LGPD ativa e 12 contratos B2B.',
    rewardCash: 24000,
    rewardXp: 1150,
  },
  {
    id: 'goal_ai_enterprise',
    phase: 'Fase 3 · Escala',
    title: 'Multinacional & IA',
    description: 'Opere com IA Nível 3+, Sede Tier 3+ e pelo menos 1 filial aberta.',
    rewardCash: 48000,
    rewardXp: 1850,
  },
  {
    id: 'goal_empire',
    phase: 'Fase 4 · Liderança',
    title: 'Gigante da Bolsa (IPO)',
    description: 'Realize IPO, alcance Nível 10, Sede Tier 4 e $1.500.000 em caixa.',
    rewardCash: 150000,
    rewardXp: 4000,
  },
];

interface ContractBlueprint {
  title: string;
  category: ContractCategory;
  minLevel: number;
  requiredTechId?: string;
  requiredPcTier?: number;
  requiresLgpd?: boolean;
  baseWork: number;
  basePayout: number;
  baseUpfront: number;
  baseDeadline: number;
  bugRate: number;
}

const CONTRACT_BLUEPRINTS: ContractBlueprint[] = [
  { title: 'Landing Page Institucional', category: 'Web', minLevel: 1, baseWork: 210, basePayout: 2400, baseUpfront: 550, baseDeadline: 12, bugRate: 0.7 },
  { title: 'Portal E-commerce B2B', category: 'Web', minLevel: 1, baseWork: 360, basePayout: 4300, baseUpfront: 950, baseDeadline: 15, bugRate: 0.9 },
  { title: 'Dashboard Financeiro SaaS', category: 'Web', minLevel: 1, baseWork: 290, basePayout: 3400, baseUpfront: 750, baseDeadline: 14, bugRate: 0.8 },
  { title: 'Sistema de Agendamento Clínico', category: 'Web', minLevel: 1, baseWork: 410, basePayout: 4900, baseUpfront: 1100, baseDeadline: 16, bugRate: 0.95 },
  { title: 'App Delivery & Rastreio GPS', category: 'Mobile', minLevel: 1, baseWork: 490, basePayout: 6100, baseUpfront: 1450, baseDeadline: 18, bugRate: 1.0 },
  { title: 'Aplicativo Carteira Digital', category: 'Mobile', minLevel: 2, requiredPcTier: 2, baseWork: 620, basePayout: 8400, baseUpfront: 1950, baseDeadline: 19, bugRate: 1.1 },
  { title: 'App Fitness & Wearables', category: 'Mobile', minLevel: 2, requiredPcTier: 2, baseWork: 740, basePayout: 10200, baseUpfront: 2400, baseDeadline: 20, bugRate: 1.15 },
  { title: 'Integração Pix & Open Finance', category: 'Mobile', minLevel: 2, requiredPcTier: 2, baseWork: 890, basePayout: 13200, baseUpfront: 3100, baseDeadline: 21, bugRate: 1.2 },
  { title: 'Marketplace Multi-Lojas', category: 'Web', minLevel: 2, baseWork: 820, basePayout: 11800, baseUpfront: 2700, baseDeadline: 20, bugRate: 1.1 },
  { title: 'Migração Microsserviços AWS', category: 'Cloud', minLevel: 2, requiredPcTier: 2, baseWork: 1050, basePayout: 16400, baseUpfront: 3900, baseDeadline: 22, bugRate: 1.2 },
  { title: 'Cluster Kubernetes Multi-Zona', category: 'Cloud', minLevel: 3, requiredPcTier: 3, baseWork: 1480, basePayout: 24500, baseUpfront: 5800, baseDeadline: 24, bugRate: 1.3 },
  { title: 'Plataforma Telemedicina HD', category: 'Cloud', minLevel: 3, requiredPcTier: 2, baseWork: 1650, basePayout: 27800, baseUpfront: 6400, baseDeadline: 25, bugRate: 1.3 },
  { title: 'ERP Corporativo em Nuvem', category: 'Enterprise', minLevel: 3, requiredTechId: 'b2b_enterprise', requiredPcTier: 3, baseWork: 2100, basePayout: 36000, baseUpfront: 8500, baseDeadline: 27, bugRate: 1.4 },
  { title: 'Gateway Bancário LGPD Compliance', category: 'Enterprise', minLevel: 4, requiredTechId: 'b2b_enterprise', requiredPcTier: 3, requiresLgpd: true, baseWork: 2750, basePayout: 54000, baseUpfront: 11500, baseDeadline: 28, bugRate: 1.45 },
  { title: 'Pipeline Streaming & IoT Industrial', category: 'Cloud', minLevel: 4, requiredPcTier: 3, baseWork: 2400, basePayout: 42000, baseUpfront: 9800, baseDeadline: 26, bugRate: 1.35 },
  { title: 'Copiloto IA de Atendimento', category: 'IA', minLevel: 4, requiredTechId: 'ai_agents', requiredPcTier: 4, baseWork: 3200, basePayout: 62000, baseUpfront: 14500, baseDeadline: 28, bugRate: 1.5 },
  { title: 'Visão Computacional Logística', category: 'IA', minLevel: 5, requiredTechId: 'ai_agents', requiredPcTier: 4, baseWork: 4100, basePayout: 84000, baseUpfront: 19500, baseDeadline: 30, bugRate: 1.55 },
  { title: 'Data Lake & BI Preditivo', category: 'Enterprise', minLevel: 5, requiredTechId: 'b2b_enterprise', requiredPcTier: 4, requiresLgpd: true, baseWork: 4600, basePayout: 108000, baseUpfront: 23000, baseDeadline: 32, bugRate: 1.5 },
  { title: 'Motor Antifraude Neural', category: 'IA', minLevel: 6, requiredTechId: 'ai_agents', requiredPcTier: 4, requiresLgpd: true, baseWork: 6400, basePayout: 164000, baseUpfront: 36000, baseDeadline: 34, bugRate: 1.6 },
  { title: 'Arquitetura Bancária Zero-Trust', category: 'Enterprise', minLevel: 6, requiredTechId: 'b2b_enterprise', requiredPcTier: 4, requiresLgpd: true, baseWork: 7200, basePayout: 185000, baseUpfront: 41000, baseDeadline: 36, bugRate: 1.55 },
  { title: 'Núcleo Corporativo IA Global', category: 'IA', minLevel: 7, requiredTechId: 'ai_proprietary', requiredPcTier: 5, baseWork: 9800, basePayout: 275000, baseUpfront: 65000, baseDeadline: 38, bugRate: 1.7 },
  { title: 'Supercomputação Quantum Finance', category: 'IA', minLevel: 8, requiredTechId: 'ai_proprietary', requiredPcTier: 5, requiresLgpd: true, baseWork: 12500, basePayout: 380000, baseUpfront: 85000, baseDeadline: 40, bugRate: 1.75 },
];

const CLIENT_NAMES = [
  'Grupo Varejo Sul',
  'Fintech Aurora',
  'Contabiliza Já',
  'Rota Express',
  'Logística Atlântico',
  'Indústrias Horizonte',
  'Rede Vida Saúde',
  'MegaStore Nacional',
  'AgroTech Brasil',
  'Banco Meridional',
  'OmniCorp Global',
  'NovaEnergia S.A.',
  'Veloce Pagamentos',
  'MedPlus Diagnósticos',
  'Construtora Apex',
  'Porto Digital Sul',
  'EducaMais EdTech',
  'Seguros Aliança',
];

export function generateContractOffers(
  level: number,
  unlockedTechs: string[],
  marketBoomActive = false,
  economyPhase: EconomyPhase = 'estavel',
  vipClients: string[] = [],
  reputation = 50,
): ContractOffer[] {
  const eligible = CONTRACT_BLUEPRINTS.filter(
    (c) =>
      c.minLevel <= level + 1 &&
      (!c.requiredTechId || unlockedTechs.includes(c.requiredTechId)),
  );
  const pool = eligible.length >= 4 ? eligible : CONTRACT_BLUEPRINTS.slice(0, 6);
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  const chosen = shuffled.slice(0, Math.min(6, shuffled.length));

  const levelScale = 1 + Math.max(0, level - 1) * 0.085;
  const boomMult = marketBoomActive ? 1.25 : 1.0;
  const ecoMult = economyPhase === 'expansao' ? 1.15 : economyPhase === 'recessao' ? 0.78 : 1.0;
  const repMult = 1 + (reputation - 50) * 0.0025;

  return chosen.map((bp, idx) => {
    const roll = Math.random();
    let tag: ContractOffer['tag'] = 'Normal';
    let workMult = 1.05 + Math.random() * 0.25;
    let payMult = 0.88 + Math.random() * 0.22;
    let deadlineMult = 0.92;

    const client =
      vipClients.length > 0 && idx === 0 && Math.random() < 0.7
        ? vipClients[Math.floor(Math.random() * vipClients.length)]
        : CLIENT_NAMES[(Math.floor(Math.random() * CLIENT_NAMES.length) + idx) % CLIENT_NAMES.length];
    const isVip = vipClients.includes(client);

    if (isVip) {
      tag = 'VIP Recorrente';
      payMult *= 1.18;
      deadlineMult = 1.08;
    } else if (roll > 0.72) {
      tag = 'Urgente';
      payMult *= 1.22;
      deadlineMult = 0.72;
    } else if (roll < 0.25) {
      tag = 'Grande Porte';
      workMult *= 1.5;
      payMult *= 1.38;
      deadlineMult = 1.18;
    }

    const workRequired = Math.round(bp.baseWork * workMult * (1 + Math.max(0, level - bp.minLevel) * 0.14));
    const payout = Math.round(bp.basePayout * payMult * levelScale * boomMult * ecoMult * repMult);
    const upfrontCost = Math.round(
      bp.baseUpfront * (isVip ? 0.8 : 1) * (0.95 + Math.random() * 0.25) * (1 + Math.max(0, level - 1) * 0.09),
    );
    const deadlineDays = Math.max(7, Math.round(bp.baseDeadline * deadlineMult));
    const xpReward = Math.round(workRequired * 0.24 + level * 14);

    return {
      id: `ctr_${Date.now()}_${idx}_${Math.random().toString(36).slice(2, 6)}`,
      title: bp.title,
      client,
      category: bp.category,
      minLevel: bp.minLevel,
      requiredTechId: bp.requiredTechId,
      requiredPcTier: bp.requiredPcTier,
      requiresLgpd: bp.requiresLgpd,
      isVip,
      upfrontCost,
      workRequired,
      payout,
      xpReward,
      deadlineDays,
      bugRate: bp.bugRate,
      tag,
    };
  });
}

const TRAIT_IDS = Object.keys(EMPLOYEE_TRAITS) as EmployeeTraitId[];

export function generateCandidatePool(level: number, count = 4): CandidateOffer[] {
  const eligibleRoles = ROLE_SPECS.filter((r) => r.minLevel <= level + 1);
  const candidates: CandidateOffer[] = [];
  for (let i = 0; i < count; i++) {
    const role = eligibleRoles[Math.floor(Math.random() * eligibleRoles.length)] || ROLE_SPECS[0];
    const trait = TRAIT_IDS[Math.floor(Math.random() * TRAIT_IDS.length)];
    const specialty = SPECIALTIES[Math.floor(Math.random() * SPECIALTIES.length)];
    const name = DEV_NAMES[Math.floor(Math.random() * DEV_NAMES.length)];
    const variance = 0.92 + Math.random() * 0.16;
    const securityAdj = trait === 'security_expert' ? 1.08 : 1.0;

    candidates.push({
      id: `cand_${Date.now()}_${i}_${Math.random().toString(36).slice(2, 5)}`,
      name,
      roleId: role.id,
      roleLabel: role.label,
      specialty,
      trait,
      hireCost: Math.round(role.hireCost * variance),
      baseSalary: Math.round(role.monthlySalary * variance * securityAdj),
      baseOutput: Number((role.baseOutput * (0.94 + Math.random() * 0.14)).toFixed(1)),
      minLevel: role.minLevel,
    });
  }
  return candidates;
}

export function generateOutgoingLawsuitOpportunities(
  level: number,
  valuation: number,
  acquiredRivals: string[],
  month = 1,
): OutgoingLawsuitOpportunity[] {
  const activeRivals = RIVAL_COMPANIES.filter((r) => !acquiredRivals.includes(r.id));
  const list: OutgoingLawsuitOpportunity[] = [];
  const scale = Math.max(8000, valuation * 0.08 + level * 6000);

  if (activeRivals.length > 0) {
    const rival = activeRivals[Math.floor(Math.random() * activeRivals.length)];
    const rVal = Math.round(rival.baseValuation * (1 + (month - 1) * 0.04));
    list.push({
      id: `opp_${Date.now()}_1`,
      title: 'Ação de Patente & Cópia de Interface',
      targetName: rival.name,
      rivalId: rival.id,
      reason: `${rival.name} lançou recursos idênticos ao seu código proprietário.`,
      filingFee: Math.max(1500, Math.round(Math.min(rVal * 0.045, scale * 0.18))),
      potentialAward: Math.max(6500, Math.round(Math.min(rVal * 0.22, scale * 0.85 + rVal * 0.06))),
      durationDays: 6,
      baseWinChance: 0.34,
    });
  }

  list.push({
    id: `opp_${Date.now()}_2`,
    title: 'Cobrança Judicial por Quebra de NDA',
    targetName: CLIENT_NAMES[Math.floor(Math.random() * CLIENT_NAMES.length)],
    reason: 'Ex-parceiro vazou especificações técnicas e atrasou repasse contratual.',
    filingFee: Math.max(1200, Math.round(scale * 0.09)),
    potentialAward: Math.max(5200, Math.round(scale * 0.42)),
    durationDays: 5,
    baseWinChance: 0.42,
  });

  if (activeRivals.length > 1) {
    const rival2 = activeRivals[Math.floor(Math.random() * activeRivals.length)];
    const rVal2 = Math.round(rival2.baseValuation * (1 + (month - 1) * 0.04));
    list.push({
      id: `opp_${Date.now()}_3`,
      title: 'Denúncia de Dumping & Aliciamento',
      targetName: rival2.name,
      rivalId: rival2.id,
      reason: `Prática predatória de preços e tentativa de aliciamento ilegal de talentos.`,
      filingFee: Math.max(2400, Math.round(Math.min(rVal2 * 0.055, scale * 0.24))),
      potentialAward: Math.max(9500, Math.round(Math.min(rVal2 * 0.28, scale * 1.05 + rVal2 * 0.08))),
      durationDays: 7,
      baseWinChance: 0.28,
    });
  }

  return list;
}

export function xpForLevel(level: number): number {
  return Math.round(520 * Math.pow(1.85, level - 1));
}
