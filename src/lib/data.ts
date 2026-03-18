export type AgentStatus = 'idle' | 'running' | 'completed';
export type Firm = 'infra' | 'pe' | 'vc';
export type ModelType = 'claude' | 'gpt';

export interface Agent {
  id: string;
  name: string;
  role: string;
  model: string;
  modelType: ModelType;
  firm: Firm;
  responsibilities: string;
  status: AgentStatus;
  parentId?: string;
  groupLabel?: string;
}

export const AGENTS: Agent[] = [
  {
    id: 'donna',
    name: 'Donna',
    role: 'Orchestrator',
    model: 'Claude Sonnet 4.6',
    modelType: 'claude',
    firm: 'infra',
    responsibilities: 'Main session orchestrator. Routes tasks, manages all sub-agents, delivers briefs to Yhanic.',
    status: 'running',
  },
  // PE Firm
  {
    id: 'pe-analyst',
    name: 'Analyst',
    role: 'PE Analyst',
    model: 'GPT-5.4',
    modelType: 'gpt',
    firm: 'pe',
    responsibilities: 'Daily deal scraping. Monitors SBA listings, broker feeds, and deal platforms for acquisition targets.',
    status: 'idle',
    parentId: 'donna',
    groupLabel: 'Waypoint PE Firm',
  },
  {
    id: 'pe-associate',
    name: 'Associate',
    role: 'PE Associate',
    model: 'GPT-5.4',
    modelType: 'gpt',
    firm: 'pe',
    responsibilities: 'Financial modeling. Builds LBO models, DCF analyses, and SBA loan projections for target deals.',
    status: 'idle',
    parentId: 'donna',
    groupLabel: 'Waypoint PE Firm',
  },
  {
    id: 'pe-senior',
    name: 'Senior Associate',
    role: 'PE Senior Associate',
    model: 'GPT-5.4',
    modelType: 'gpt',
    firm: 'pe',
    responsibilities: 'Research + NDA drafts. Deep industry research, competitive analysis, and NDA / LOI drafting.',
    status: 'idle',
    parentId: 'donna',
    groupLabel: 'Waypoint PE Firm',
  },
  {
    id: 'pe-md',
    name: 'Managing Director',
    role: 'PE Managing Director',
    model: 'GPT-5.4',
    modelType: 'gpt',
    firm: 'pe',
    responsibilities: 'Deal review. Evaluates deal quality, flags risks, scores acquisition candidates for Donna to escalate.',
    status: 'idle',
    parentId: 'donna',
    groupLabel: 'Waypoint PE Firm',
  },
  {
    id: 'pe-partner',
    name: 'Partner',
    role: 'PE Partner',
    model: 'Claude Sonnet 4.6',
    modelType: 'claude',
    firm: 'pe',
    responsibilities: 'Investment memos → Yhanic. Writes final investment memos and deal recommendations for Yhanic\'s review.',
    status: 'idle',
    parentId: 'donna',
    groupLabel: 'Waypoint PE Firm',
  },
  // VC Firm
  {
    id: 'vc-scout',
    name: 'Scout',
    role: 'VC Scout',
    model: 'GPT-5.4',
    modelType: 'gpt',
    firm: 'vc',
    responsibilities: 'Signal monitoring. Tracks early-stage startups, founder activity, and emerging sectors on X, LinkedIn, and HN.',
    status: 'idle',
    parentId: 'donna',
    groupLabel: 'Waypoint VC Firm',
  },
  {
    id: 'vc-analyst',
    name: 'Analyst',
    role: 'VC Analyst',
    model: 'GPT-5.4',
    modelType: 'gpt',
    firm: 'vc',
    responsibilities: 'Company profiling. Builds founder profiles, TAM analysis, and competitive landscapes for flagged companies.',
    status: 'idle',
    parentId: 'donna',
    groupLabel: 'Waypoint VC Firm',
  },
  {
    id: 'vc-associate',
    name: 'Associate',
    role: 'VC Associate',
    model: 'GPT-5.4',
    modelType: 'gpt',
    firm: 'vc',
    responsibilities: 'Deep dives. Full due diligence packages — tech stack, team background, market timing, and risk factors.',
    status: 'idle',
    parentId: 'donna',
    groupLabel: 'Waypoint VC Firm',
  },
  {
    id: 'vc-partner',
    name: 'Partner',
    role: 'VC Partner',
    model: 'Claude Sonnet 4.6',
    modelType: 'claude',
    firm: 'vc',
    responsibilities: 'Investment memos → Yhanic. Writes VC investment theses and portfolio addition recommendations for Yhanic.',
    status: 'idle',
    parentId: 'donna',
    groupLabel: 'Waypoint VC Firm',
  },
];

export type CronCategory = 'infra' | 'pe' | 'vc' | 'stock';

export interface CronJob {
  id: string;
  name: string;
  category: CronCategory;
  schedule: string; // human readable
  hours: number[]; // which hours (0-23) this runs
  days: number[]; // 0=Mon...6=Sun, empty = every day
  comingSoon?: boolean;
  lastRun?: string;
  lastStatus?: 'success' | 'failed' | 'pending';
  description: string;
}

export const CRON_JOBS: CronJob[] = [
  // Infra
  {
    id: 'hourly-backup',
    name: 'Hourly Backup',
    category: 'infra',
    schedule: 'Every hour at :30',
    hours: [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23],
    days: [],
    description: 'Backs up workspace state, memory files, and session logs.',
    lastRun: '30 min ago',
    lastStatus: 'success',
  },
  {
    id: 'browser-watchdog',
    name: 'Browser Watchdog',
    category: 'infra',
    schedule: 'Every hour at :00',
    hours: [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23],
    days: [],
    description: 'Verifies the OpenClaw browser is running; restarts if crashed.',
    lastRun: '58 min ago',
    lastStatus: 'success',
  },
  {
    id: 'email-monitor',
    name: 'Email Monitor',
    category: 'infra',
    schedule: 'Every 2 hours',
    hours: [0,2,4,6,8,10,12,14,16,18,20,22],
    days: [],
    description: 'Checks Gmail for new emails; routes important ones to Yhanic.',
    lastRun: '1h ago',
    lastStatus: 'success',
  },
  {
    id: 'heartbeat',
    name: 'Heartbeat Check',
    category: 'infra',
    schedule: 'Every 2 hours',
    hours: [1,3,5,7,9,11,13,15,17,19,21,23],
    days: [],
    description: 'System health check — calendar, auth tokens, cron health.',
    lastRun: '55 min ago',
    lastStatus: 'success',
  },
  {
    id: 'whatsapp-sync',
    name: 'WhatsApp Sync',
    category: 'infra',
    schedule: 'Every 3 hours',
    hours: [0,3,6,9,12,15,18,21],
    days: [],
    description: 'Syncs WhatsApp messages and surfaces anything requiring action.',
    lastRun: '2h ago',
    lastStatus: 'success',
  },
  {
    id: 'hippocampus',
    name: 'Hippocampus Memory',
    category: 'infra',
    schedule: 'Every 3 hours',
    hours: [1,4,7,10,13,16,19,22],
    days: [],
    description: 'Encodes recent session memories into long-term storage.',
    lastRun: '2h ago',
    lastStatus: 'success',
  },
  {
    id: 'morning-brief',
    name: 'Morning Brief',
    category: 'infra',
    schedule: '8:00 AM daily',
    hours: [8],
    days: [],
    description: 'Delivers morning briefing: calendar, emails, market, priorities.',
    lastRun: 'Today 8:00 AM',
    lastStatus: 'success',
  },
  {
    id: 'evening-brief',
    name: 'Evening Brief',
    category: 'infra',
    schedule: '9:00 PM daily',
    hours: [21],
    days: [],
    description: 'Evening wrap-up: day summary, tomorrow preview, action items.',
    lastRun: 'Yesterday 9:00 PM',
    lastStatus: 'success',
  },
  {
    id: 'self-reflection',
    name: 'Daily Self-Reflection',
    category: 'infra',
    schedule: '2:00 AM daily',
    hours: [2],
    days: [],
    description: 'Reviews session errors, updates learnings, self-improvement loop.',
    lastRun: 'Today 2:00 AM',
    lastStatus: 'success',
  },
  // PE Firm
  {
    id: 'pe-deal-scraping',
    name: 'PE Analyst Deal Scraping',
    category: 'pe',
    schedule: '7:00 AM daily',
    hours: [7],
    days: [],
    comingSoon: true,
    description: 'Scrapes BizBuySell, Axial, and broker feeds for new deal listings.',
    lastStatus: 'pending',
  },
  {
    id: 'pe-financial-models',
    name: 'PE Associate Financial Models',
    category: 'pe',
    schedule: '8:00 AM daily',
    hours: [8],
    days: [],
    comingSoon: true,
    description: 'Runs financial models on deals flagged by the Analyst.',
    lastStatus: 'pending',
  },
  {
    id: 'pe-research',
    name: 'PE Senior Associate Research',
    category: 'pe',
    schedule: '9:00 AM daily',
    hours: [9],
    days: [],
    comingSoon: true,
    description: 'Deep research on top-scored deals; prepares NDA and LOI drafts.',
    lastStatus: 'pending',
  },
  {
    id: 'pe-memos',
    name: 'PE Partner Investment Memos',
    category: 'pe',
    schedule: '10:00 AM daily',
    hours: [10],
    days: [],
    comingSoon: true,
    description: 'Compiles investment memos for Yhanic\'s daily deal review.',
    lastStatus: 'pending',
  },
  // VC Firm
  {
    id: 'vc-signals',
    name: 'VC Scout Signal Monitor',
    category: 'vc',
    schedule: '6:00 AM daily',
    hours: [6],
    days: [],
    comingSoon: true,
    description: 'Monitors X, LinkedIn, and HackerNews for emerging startup signals.',
    lastStatus: 'pending',
  },
  {
    id: 'vc-profiling',
    name: 'VC Analyst Company Profiling',
    category: 'vc',
    schedule: '8:00 AM daily',
    hours: [8],
    days: [],
    comingSoon: true,
    description: 'Builds company profiles for startups flagged by the Scout.',
    lastStatus: 'pending',
  },
  {
    id: 'vc-memos',
    name: 'VC Partner Investment Memos',
    category: 'vc',
    schedule: '11:00 AM daily',
    hours: [11],
    days: [],
    comingSoon: true,
    description: 'Writes VC investment theses for Yhanic\'s review.',
    lastStatus: 'pending',
  },
  // Stock/Research
  {
    id: 'hedge-fund',
    name: 'Hedge Fund Associate',
    category: 'stock',
    schedule: '7:00 AM weekdays',
    hours: [7],
    days: [0,1,2,3,4], // Mon-Fri
    description: 'Pre-market stock analysis, earnings previews, and trade signals.',
    lastRun: 'Today 7:00 AM',
    lastStatus: 'success',
  },
  {
    id: 'topic-monitor-am',
    name: 'Topic Monitor (AM)',
    category: 'stock',
    schedule: '8:00 AM daily',
    hours: [8],
    days: [],
    description: 'Morning run of topic monitoring — news, signals, and alerts.',
    lastRun: 'Today 8:00 AM',
    lastStatus: 'success',
  },
  {
    id: 'topic-monitor-pm',
    name: 'Topic Monitor (PM)',
    category: 'stock',
    schedule: '4:00 PM daily',
    hours: [16],
    days: [],
    description: 'Afternoon run of topic monitoring.',
    lastRun: 'Today 4:00 PM',
    lastStatus: 'success',
  },
  {
    id: 'linkedin-post',
    name: 'LinkedIn Post Draft',
    category: 'stock',
    schedule: '10:00 AM daily',
    hours: [10],
    days: [],
    description: 'Drafts a LinkedIn post for Yhanic\'s review and optional posting.',
    lastRun: 'Today 10:00 AM',
    lastStatus: 'success',
  },
  {
    id: 'last30',
    name: 'Last30 Research',
    category: 'stock',
    schedule: '10:00 AM Sundays',
    hours: [10],
    days: [6], // Sunday
    description: 'Weekly deep-dive research across Reddit, X, and web for key topics.',
    lastRun: 'Sun 10:00 AM',
    lastStatus: 'success',
  },
];

export const OFFICE_ROOMS = {
  floor: {
    label: 'The Floor',
    agents: ['donna'],
  },
  pe: {
    label: 'PE War Room',
    agents: ['pe-analyst', 'pe-associate', 'pe-senior', 'pe-md', 'pe-partner'],
  },
  vc: {
    label: 'VC Hub',
    agents: ['vc-scout', 'vc-analyst', 'vc-associate', 'vc-partner'],
  },
  server: {
    label: 'Server Room',
    agents: ['infra'],
  },
};

export const STATS = {
  totalAgents: 10,
  activeCrons: 14,
  dealsInPipeline: 3,
  vcWatchlist: 7,
};
