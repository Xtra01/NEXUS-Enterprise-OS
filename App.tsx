import React, { useState, useEffect, useRef } from 'react';
import {
  LayoutDashboard,
  TrendingUp,
  Code2,
  Database,
  ShieldCheck,
  Truck,
  Wallet,
  Users,
  Zap,
  Search,
  Send,
  Activity,
  AlertTriangle,
  CheckCircle2,
  Terminal,
  BrainCircuit,
  Lock,
  Server,
  Globe,
  Cpu,
  GitPullRequest,
  Layers,
  Container
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Cell
} from 'recharts';

// --- TYPES ---

type DomainId = 'strategy' | 'growth' | 'product' | 'data' | 'governance' | 'ops' | 'finance' | 'people';

interface Agent {
  id: string;
  name: string;
  role: string;
  domain: DomainId;
  status: 'active' | 'idle' | 'learning' | 'error';
  cpu: number;
  version: string;
}

interface Message {
  id: string;
  role: 'user' | 'ai' | 'system';
  content: string;
  timestamp: Date;
  isThinking?: boolean;
  logs?: string[];
  widget?: 'finance-summary' | 'risk-radar' | 'lead-list' | null;
}

interface MetricCardProps {
  title: string;
  value: string;
  trend: string;
  trendUp: boolean;
  icon: React.ElementType;
}

// --- DETAILED MOCK DATA ---

const MOCK_AGENTS: Agent[] = [
  // Strategy
  { id: 'STR-01', name: 'Strategos Prime', role: 'Market Analyst', domain: 'strategy', status: 'active', cpu: 45, version: 'v9.2' },
  { id: 'STR-02', name: 'ExecuBot', role: 'OKR Tracker', domain: 'strategy', status: 'idle', cpu: 12, version: 'v2.1' },
  // Growth
  { id: 'GRW-01', name: 'Growth Engine V9', role: 'Lead Scraper', domain: 'growth', status: 'active', cpu: 82, version: 'v9.0' },
  { id: 'GRW-02', name: 'Pricing Dynamic', role: 'Revenue Opt', domain: 'growth', status: 'active', cpu: 91, version: 'v4.5' },
  { id: 'GRW-03', name: 'Brand Voice', role: 'Copywriter', domain: 'growth', status: 'idle', cpu: 2, version: 'v1.2' },
  { id: 'GRW-04', name: 'Outreach Node', role: 'Email Automator', domain: 'growth', status: 'learning', cpu: 28, version: 'v3.0' },
  // Product
  { id: 'PRD-01', name: 'Code Architect', role: 'Refactor Bot', domain: 'product', status: 'learning', cpu: 65, version: 'v12.0' },
  { id: 'PRD-02', name: 'DevOps Guardian', role: 'CI/CD Manager', domain: 'product', status: 'active', cpu: 24, version: 'v5.5' },
  { id: 'PRD-03', name: 'Bug Hunter', role: 'QA Automation', domain: 'product', status: 'active', cpu: 44, version: 'v2.8' },
  { id: 'PRD-04', name: 'UX Synth', role: 'Interface Gen', domain: 'product', status: 'idle', cpu: 8, version: 'v1.0' },
  // Data
  { id: 'DAT-01', name: 'Data Sentinel', role: 'Anomaly Detector', domain: 'data', status: 'active', cpu: 33, version: 'v6.1' },
  { id: 'DAT-02', name: 'ETL Weaver', role: 'Pipeline Mgr', domain: 'data', status: 'active', cpu: 78, version: 'v4.2' },
  { id: 'DAT-03', name: 'Schema Keeper', role: 'DB Optimizer', domain: 'data', status: 'error', cpu: 0, version: 'v3.1' },
  // Governance
  { id: 'GOV-01', name: 'Compliance Officer', role: 'GDPR Checker', domain: 'governance', status: 'idle', cpu: 5, version: 'v2.0' },
  { id: 'GOV-02', name: 'Audit Log', role: 'Security Trace', domain: 'governance', status: 'active', cpu: 15, version: 'v1.1' },
  { id: 'GOV-03', name: 'Ethics Core', role: 'Bias Detector', domain: 'governance', status: 'learning', cpu: 88, version: 'v7.0' },
  // Ops
  { id: 'OPS-01', name: 'Supply Chain Node', role: 'Logistics Opt', domain: 'ops', status: 'error', cpu: 99, version: 'v3.4' },
  { id: 'OPS-02', name: 'Inventory Drone', role: 'Stock Leveler', domain: 'ops', status: 'active', cpu: 22, version: 'v2.2' },
  { id: 'OPS-03', name: 'Route Master', role: 'Fleet Coord', domain: 'ops', status: 'active', cpu: 45, version: 'v5.0' },
  // Finance
  { id: 'FIN-01', name: 'Ledger Keeper', role: 'Fraud Detection', domain: 'finance', status: 'active', cpu: 67, version: 'v8.1' },
  { id: 'FIN-02', name: 'Risk Assessor', role: 'Liability Calc', domain: 'finance', status: 'learning', cpu: 55, version: 'v4.4' },
  { id: 'FIN-03', name: 'Payroll Sync', role: 'Salary Dist', domain: 'finance', status: 'idle', cpu: 1, version: 'v1.0' },
  // People
  { id: 'PPL-01', name: 'Talent Scout', role: 'Resume Parser', domain: 'people', status: 'idle', cpu: 8, version: 'v2.5' },
  { id: 'PPL-02', name: 'Culture Pulse', role: 'Sentiment Analysis', domain: 'people', status: 'active', cpu: 30, version: 'v3.1' },
  { id: 'PPL-03', name: 'Onboarder', role: 'Training Bot', domain: 'people', status: 'active', cpu: 12, version: 'v1.5' }
];

const REVENUE_DATA = [
  { month: 'Jan', revenue: 4000, cost: 2400, profit: 1600, projected: 4200 },
  { month: 'Feb', revenue: 3000, cost: 1398, profit: 1602, projected: 3500 },
  { month: 'Mar', revenue: 2000, cost: 9800, profit: -7800, projected: 3000 },
  { month: 'Apr', revenue: 2780, cost: 3908, profit: -1128, projected: 3200 },
  { month: 'May', revenue: 1890, cost: 4800, profit: -2910, projected: 2500 },
  { month: 'Jun', revenue: 2390, cost: 3800, profit: -1410, projected: 2900 },
  { month: 'Jul', revenue: 3490, cost: 4300, profit: -810, projected: 4000 },
  { month: 'Aug', revenue: 4200, cost: 2100, profit: 2100, projected: 4500 },
  { month: 'Sep', revenue: 5600, cost: 2300, profit: 3300, projected: 5800 },
  { month: 'Oct', revenue: 6200, cost: 2500, profit: 3700, projected: 6400 },
  { month: 'Nov', revenue: 6800, cost: 2600, profit: 4200, projected: 7000 },
  { month: 'Dec', revenue: 7400, cost: 2800, profit: 4600, projected: 7800 },
];

const RISK_DATA = [
  { subject: 'Cyber', A: 120, fullMark: 150 },
  { subject: 'Market', A: 98, fullMark: 150 },
  { subject: 'Legal', A: 40, fullMark: 150 },
  { subject: 'Ops', A: 90, fullMark: 150 },
  { subject: 'Talent', A: 85, fullMark: 150 },
  { subject: 'Reputation', A: 65, fullMark: 150 },
];

const LEADS_DATA = [
  { name: 'Acme Corp', score: 98, status: 'Hot', value: '$1.2M', date: '2m ago' },
  { name: 'Globex Inc', score: 85, status: 'Warm', value: '$450k', date: '15m ago' },
  { name: 'Soylent Corp', score: 92, status: 'Hot', value: '$2.8M', date: '1h ago' },
  { name: 'Umbrella Corp', score: 45, status: 'Cold', value: '$120k', date: '3h ago' },
  { name: 'Stark Ind', score: 88, status: 'Warm', value: '$900k', date: '5h ago' },
  { name: 'Wayne Ent', score: 95, status: 'Hot', value: '$5.5M', date: '6h ago' },
  { name: 'Cyberdyne', score: 72, status: 'Warm', value: '$800k', date: '1d ago' },
];

const PNL_DATA = [
  { name: 'Revenue', value: 12.5, fill: '#10b981' },
  { name: 'COGS', value: -4.2, fill: '#ef4444' },
  { name: 'R&D', value: -2.1, fill: '#f59e0b' },
  { name: 'S&M', value: -1.8, fill: '#f59e0b' },
  { name: 'Ops', value: -1.5, fill: '#f59e0b' },
  { name: 'Tax', value: -0.8, fill: '#f59e0b' },
  { name: 'Net Income', value: 2.1, fill: '#06b6d4' },
];

// --- DOMAIN SPECIFIC CONFIGURATIONS ---

// Helper for Generic View Icons (since we can't use them in the object above easily without component context sometimes)
const Scale = ShieldCheck; 

const DOMAIN_METRICS = {
  product: {
    cards: [
      { title: 'Deploy Success', value: '99.8%', trend: '+0.2%', trendUp: true, icon: CheckCircle2 },
      { title: 'Open PRs', value: '24', trend: '-5', trendUp: true, icon: GitPullRequest },
      { title: 'Avg Build Time', value: '4m 12s', trend: '-30s', trendUp: true, icon: Layers },
      { title: 'Code Cov', value: '84%', trend: 'Stable', trendUp: true, icon: Code2 },
    ],
    logs: [
      { time: '00:01', text: 'Release v4.2.1 deployed to prod-eu-west', type: 'success' },
      { time: '00:05', text: 'Hotfix applied to payment-gateway-service', type: 'warning' },
      { time: '00:12', text: 'Automated tests completed: 4502/4502 pass', type: 'success' },
    ]
  },
  data: {
    cards: [
      { title: 'Data Ingest', value: '4.2 TB/d', trend: '+12%', trendUp: true, icon: Database },
      { title: 'Query Latency', value: '12ms', trend: '-2ms', trendUp: true, icon: Zap },
      { title: 'Model Accuracy', value: '94.5%', trend: '+1.2%', trendUp: true, icon: BrainCircuit },
      { title: 'Active Pipelines', value: '142', trend: 'All Green', trendUp: true, icon: Activity },
    ],
    logs: [
      { time: '00:02', text: 'Snowflake warehouse scale-up triggered', type: 'info' },
      { time: '00:15', text: 'Anomaly detected in real-time user stream', type: 'warning' },
      { time: '00:22', text: 'Daily ETL jobs completed successfully', type: 'success' },
    ]
  },
  governance: {
    cards: [
      { title: 'Compliance Score', value: '98/100', trend: '+2', trendUp: true, icon: ShieldCheck },
      { title: 'Policy Violations', value: '0', trend: 'Clean', trendUp: true, icon: CheckCircle2 },
      { title: 'Audit Logs', value: '1.2M', trend: 'Archived', trendUp: true, icon: Database },
      { title: 'AI Bias Check', value: 'Passed', trend: 'v2.1', trendUp: true, icon: Scale },
    ],
    logs: [
      { time: '00:08', text: 'GDPR scrubbing routine initiated', type: 'info' },
      { time: '00:14', text: 'New policy "AI-Safety-v2" broadcasted', type: 'success' },
      { time: '00:30', text: 'Access attempt blocked from unauthorized IP', type: 'warning' },
    ]
  },
  ops: {
    cards: [
      { title: 'On-Time Delivery', value: '92.4%', trend: '-1.2%', trendUp: false, icon: Truck },
      { title: 'Inventory Turnover', value: '4.5x', trend: '+0.2', trendUp: true, icon: Layers },
      { title: 'Active Nodes', value: '18', trend: 'Online', trendUp: true, icon: Globe },
      { title: 'Supply Risk', value: 'Medium', trend: 'Weather', trendUp: false, icon: AlertTriangle },
    ],
    logs: [
      { time: '00:11', text: 'Shipment #4922 rerouted due to weather', type: 'warning' },
      { time: '00:18', text: 'Warehouse Robot A-12 maintenance required', type: 'warning' },
      { time: '00:25', text: 'Asia-Pacific logistics node fully operational', type: 'success' },
    ]
  },
  people: {
    cards: [
      { title: 'eNPS Score', value: '42', trend: '+4', trendUp: true, icon: Users },
      { title: 'Open Roles', value: '12', trend: '-2', trendUp: true, icon: Search },
      { title: 'Retention Rate', value: '96%', trend: 'Stable', trendUp: true, icon: CheckCircle2 },
      { title: 'Training Comp', value: '88%', trend: '+12%', trendUp: true, icon: Layers },
    ],
    logs: [
      { time: '00:09', text: 'Q3 Performance Review cycle initiated', type: 'info' },
      { time: '00:16', text: 'Candidate matching algorithm updated', type: 'success' },
      { time: '00:42', text: 'Sentiment analysis flagged "Burnout Risk" in Eng', type: 'warning' },
    ]
  }
};

// --- COMPONENT: DOMAIN SIDEBAR ---

const Sidebar = ({ activeDomain, setDomain }: { activeDomain: DomainId; setDomain: (d: DomainId) => void }) => {
  const items: { id: DomainId; icon: any; label: string }[] = [
    { id: 'strategy', icon: LayoutDashboard, label: 'Strategy & Exec' },
    { id: 'growth', icon: TrendingUp, label: 'Growth & Market' },
    { id: 'product', icon: Code2, label: 'Product & Eng' },
    { id: 'data', icon: Database, label: 'Data & Analytics' },
    { id: 'governance', icon: ShieldCheck, label: 'AI Governance' },
    { id: 'ops', icon: Truck, label: 'Ops & Supply' },
    { id: 'finance', icon: Wallet, label: 'Finance & Risk' },
    { id: 'people', icon: Users, label: 'People & Culture' },
  ];

  return (
    <div className="w-64 bg-slate-900/50 backdrop-blur-xl border-r border-slate-800 flex flex-col h-full shrink-0">
      <div className="p-6 border-b border-slate-800 flex items-center gap-3">
        <div className="w-8 h-8 bg-cyan-500 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.5)]">
          <BrainCircuit className="text-white w-5 h-5" />
        </div>
        <span className="font-bold text-lg tracking-wider text-slate-100">NEXUS<span className="text-cyan-500">.OS</span></span>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => setDomain(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 group ${
              activeDomain === item.id
                ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-[0_0_10px_rgba(6,182,212,0.1)]'
                : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
            }`}
          >
            <item.icon className={`w-4 h-4 ${activeDomain === item.id ? 'text-cyan-400' : 'text-slate-500 group-hover:text-slate-300'}`} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="bg-slate-950 rounded-lg p-3 border border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>CPU Load</span>
            <span className="text-cyan-400">78%</span>
          </div>
          <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-cyan-500 to-violet-500 w-[78%] animate-pulse" />
          </div>
          <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            System Online
          </div>
        </div>
      </div>
    </div>
  );
};

// --- COMPONENT: OMNI-CORTEX (CHAT) ---

const OmniCortex = () => {
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<Message[]>([
    { id: 'welcome', role: 'ai', content: 'Nexus Cortex initialized. Awaiting directives.', timestamp: new Date() }
  ]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  // Effect to scroll while thinking logs are updating
  useEffect(() => {
    if (isProcessing) {
      scrollToBottom();
    }
  }, [messages, isProcessing]);

  const simulateThinking = async (userCmd: string) => {
    const msgId = Date.now().toString();
    
    // 1. Add empty "thinking" message
    setMessages(prev => [...prev, { 
      id: msgId, 
      role: 'ai', 
      content: '', 
      timestamp: new Date(), 
      isThinking: true, 
      logs: ['Initializing sequence...', 'Parsing semantics...'] 
    }]);

    // 2. Simulate steps with progressive logs based on command context
    const cmd = userCmd.toLowerCase();
    let steps = [
      { log: 'Accessing Data Lake...', delay: 600 },
      { log: 'Running Neural Inference...', delay: 1200 },
      { log: 'Synthesizing...', delay: 1800 },
    ];

    if (cmd.includes('finance') || cmd.includes('revenue')) {
       steps = [
         { log: 'Connecting to Ledger Node...', delay: 500 },
         { log: 'Aggregating P&L Real-time stream...', delay: 1200 },
         { log: 'Calculating Variance Analysis...', delay: 2000 },
       ];
    } else if (cmd.includes('agent') || cmd.includes('status')) {
      steps = [
        { log: 'Pinging Mesh Network...', delay: 500 },
        { log: 'Health Check: 740 Nodes...', delay: 1000 },
        { log: 'Optimizing CPU Allocation...', delay: 1500 },
      ];
    }

    for (const step of steps) {
      await new Promise(r => setTimeout(r, step.delay - (steps[steps.indexOf(step)-1]?.delay || 0)));
      setMessages(prev => prev.map(m => m.id === msgId ? { ...m, logs: [...(m.logs || []), step.log] } : m));
    }

    // 3. Finalize Response
    await new Promise(r => setTimeout(r, 800));
    
    let finalContent = '';
    let widget: Message['widget'] = null;

    if (cmd.includes('finance') || cmd.includes('profit')) {
      finalContent = "P&L Analysis generated. EBITDA is up 2.9M, though COGS has increased by 4% due to supply chain latency. Visualizing data now.";
      widget = 'finance-summary';
    } else if (cmd.includes('risk') || cmd.includes('threat')) {
      finalContent = "Risk Profile updated. Cyber threat level elevated (Score: 120/150). Intrusion detection systems are active and mitigating.";
      widget = 'risk-radar';
    } else {
      finalContent = `Directive confirmed: "${userCmd}". Task delegated to relevant agent swarm. Execution in progress.`;
    }

    setMessages(prev => prev.map(m => m.id === msgId ? { ...m, isThinking: false, content: finalContent, widget } : m));
    setIsProcessing(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isProcessing) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsProcessing(true);
    simulateThinking(input);
  };

  return (
    <div className="w-96 bg-slate-900/80 backdrop-blur-md border-l border-slate-800 flex flex-col h-full shadow-2xl shrink-0">
      <div className="p-4 border-b border-slate-800 bg-slate-900/50 flex justify-between items-center">
        <h2 className="font-semibold text-slate-100 flex items-center gap-2">
          <Zap className="w-4 h-4 text-yellow-400" />
          OMNI-CORTEX
        </h2>
        <span className="text-xs font-mono text-cyan-500 bg-cyan-500/10 px-2 py-1 rounded border border-cyan-500/20">v4.2.0</span>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
            <div className={`max-w-[90%] rounded-xl p-3 text-sm shadow-lg ${
              msg.role === 'user' 
                ? 'bg-gradient-to-br from-cyan-600 to-blue-700 text-white rounded-tr-none' 
                : 'bg-slate-800 border border-slate-700 text-slate-200 rounded-tl-none'
            }`}>
              {msg.content}
              
              {msg.isThinking && (
                <div className="mt-2 space-y-1">
                   {msg.logs?.map((log, idx) => (
                     <div key={idx} className="text-xs font-mono text-cyan-400 flex items-center gap-2">
                       <span className="w-1 h-1 bg-cyan-400 rounded-full animate-pulse"/>
                       {log}
                     </div>
                   ))}
                   <div className="text-xs font-mono text-slate-500 animate-pulse mt-2">> Processing...</div>
                </div>
              )}

              {msg.widget === 'finance-summary' && (
                 <div className="mt-3 bg-slate-900 p-2 rounded border border-slate-700 h-32 w-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={PNL_DATA}>
                        <Bar dataKey="value" radius={[2, 2, 0, 0]}>
                           {PNL_DATA.map((entry, index) => (
                             <Cell key={`cell-${index}`} fill={entry.fill} />
                           ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                 </div>
              )}

              {msg.widget === 'risk-radar' && (
                <div className="mt-3 bg-slate-900 p-2 rounded border border-slate-700 h-40 w-64">
                   <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={RISK_DATA}>
                      <PolarGrid stroke="#334155" />
                      <PolarAngleAxis dataKey="subject" tick={{fill: '#94a3b8', fontSize: 8}} />
                      <Radar name="Risk" dataKey="A" stroke="#ef4444" fill="#ef4444" fillOpacity={0.4} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              )}

            </div>
            <span className="text-[10px] text-slate-600 mt-1 px-1">
              {msg.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
            </span>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSubmit} className="p-4 border-t border-slate-800 bg-slate-900/50">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isProcessing}
            placeholder={isProcessing ? "Processing..." : "Enter command..."}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-4 pr-12 py-3 text-sm text-slate-100 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 placeholder-slate-600 font-mono transition-colors disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={!input.trim() || isProcessing}
            className="absolute right-2 top-2 p-1.5 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-500 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
};

// --- DOMAIN VIEWS ---

const MetricCard = ({ title, value, trend, trendUp, icon: Icon }: MetricCardProps) => (
  <div className="bg-slate-900/40 backdrop-blur-sm border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-colors group">
    <div className="flex justify-between items-start mb-4">
      <div className="p-2 bg-slate-800 rounded-lg group-hover:bg-cyan-500/10 group-hover:text-cyan-400 transition-colors text-slate-400">
        <Icon className="w-5 h-5" />
      </div>
      <span className={`text-xs font-medium px-2 py-1 rounded-full ${trendUp ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
        {trend}
      </span>
    </div>
    <div className="text-slate-400 text-sm">{title}</div>
    <div className="text-2xl font-bold text-slate-100 mt-1">{value}</div>
  </div>
);

const GrowthView = () => (
  <div className="space-y-6 animate-in fade-in duration-500">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <MetricCard title="Total Leads" value="1,248" trend="+12%" trendUp={true} icon={Users} />
      <MetricCard title="Conversion Rate" value="4.8%" trend="+0.2%" trendUp={true} icon={Activity} />
      <MetricCard title="CAC" value="$340" trend="-5%" trendUp={true} icon={Wallet} />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-6 h-80">
        <h3 className="text-lg font-semibold text-slate-100 mb-4">Pipeline Velocity</h3>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={REVENUE_DATA}>
            <defs>
              <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            <XAxis dataKey="month" stroke="#64748b" fontSize={12} tickLine={false} />
            <YAxis stroke="#64748b" fontSize={12} tickLine={false} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f8fafc' }}
              itemStyle={{ color: '#8b5cf6' }}
            />
            <Area type="monotone" dataKey="revenue" stroke="#8b5cf6" strokeWidth={2} fillOpacity={1} fill="url(#colorRev)" />
            <Area type="monotone" dataKey="projected" stroke="#64748b" strokeDasharray="5 5" strokeWidth={1} fillOpacity={0} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-6 h-80 overflow-hidden flex flex-col">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-slate-100">Enriched Leads (AI Scored)</h3>
          <span className="text-xs text-slate-500">Updated: Now</span>
        </div>
        <div className="flex-1 overflow-y-auto space-y-3 pr-2">
          {LEADS_DATA.map((lead, i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-slate-950/50 rounded border border-slate-800/50 hover:border-cyan-500/30 transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-400">
                  {lead.name.substring(0,2).toUpperCase()}
                </div>
                <div>
                  <div className="text-sm font-medium text-slate-200">{lead.name}</div>
                  <div className="flex gap-2 text-xs text-slate-500">
                     <span>Val: {lead.value}</span>
                     <span>•</span>
                     <span>{lead.date}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                 <div className={`text-sm font-bold ${lead.score > 90 ? 'text-emerald-400' : lead.score > 70 ? 'text-yellow-400' : 'text-slate-400'}`}>
                   {lead.score}
                 </div>
                 <div className="text-[10px] uppercase tracking-wider text-slate-600">Score</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const FinanceView = () => (
  <div className="space-y-6 animate-in fade-in duration-500">
     <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <MetricCard title="EBITDA" value="$2.9M" trend="+8%" trendUp={true} icon={TrendingUp} />
      <MetricCard title="Burn Rate" value="$450k/mo" trend="-2%" trendUp={true} icon={AlertTriangle} />
      <MetricCard title="Runway" value="18 Mo" trend="Stable" trendUp={true} icon={Activity} />
      <MetricCard title="Risk Score" value="Low" trend="12/100" trendUp={true} icon={ShieldCheck} />
    </div>

    <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-6 h-96">
        <h3 className="text-lg font-semibold text-slate-100 mb-2">P&L Waterfall</h3>
        <div className="h-full w-full">
        <ResponsiveContainer width="100%" height="90%">
          <BarChart data={PNL_DATA}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} />
            <YAxis stroke="#64748b" fontSize={12} tickLine={false} />
            <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f8fafc' }}/>
            <Bar dataKey="value" radius={[4, 4, 0, 0]}>
              {PNL_DATA.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        </div>
    </div>
  </div>
);

const AgentsView = () => (
  <div className="animate-in fade-in duration-500 h-full flex flex-col">
    <div className="flex items-center justify-between mb-6">
       <div className="flex items-center gap-4">
         <h2 className="text-2xl font-bold text-slate-100">Agent Matrix</h2>
         <div className="px-2 py-1 rounded bg-slate-800 border border-slate-700 text-xs text-slate-400">
           Total Nodes: {MOCK_AGENTS.length}
         </div>
       </div>
       <div className="flex gap-2">
          <button className="px-3 py-1.5 text-xs font-medium bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 rounded hover:bg-cyan-500/30">Deploy New Agent</button>
          <button className="px-3 py-1.5 text-xs font-medium bg-slate-800 text-slate-400 border border-slate-700 rounded hover:bg-slate-700">Logs</button>
       </div>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 overflow-y-auto pb-20">
      {MOCK_AGENTS.map((agent) => (
        <div key={agent.id} className="bg-slate-900/60 border border-slate-800 hover:border-cyan-500/50 transition-colors p-4 rounded-xl group relative overflow-hidden">
          <div className={`absolute top-0 left-0 w-full h-0.5 ${
            agent.status === 'active' ? 'bg-emerald-500' : 
            agent.status === 'learning' ? 'bg-violet-500' : 
            agent.status === 'error' ? 'bg-rose-500' : 'bg-slate-600'
          }`} />
          
          <div className="flex justify-between items-start mb-3">
            <div className="p-2 bg-slate-950 rounded-lg border border-slate-800 group-hover:border-slate-600">
               <Terminal className="w-5 h-5 text-slate-400 group-hover:text-cyan-400 transition-colors" />
            </div>
            <div className={`px-2 py-0.5 text-[10px] uppercase font-bold rounded-full border ${
               agent.status === 'active' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 
               agent.status === 'learning' ? 'bg-violet-500/10 text-violet-400 border-violet-500/20' :
               agent.status === 'error' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' :
               'bg-slate-500/10 text-slate-400 border-slate-500/20'
            }`}>
              {agent.status}
            </div>
          </div>
          
          <div className="flex justify-between items-start">
             <h3 className="text-slate-100 font-medium">{agent.name}</h3>
             <span className="text-[10px] font-mono text-slate-600">{agent.version}</span>
          </div>
          <p className="text-xs text-slate-500 mb-4">{agent.role}</p>
          
          <div className="flex items-center justify-between text-xs text-slate-400">
             <span>CPU Usage</span>
             <span className="font-mono">{agent.cpu}%</span>
          </div>
          <div className="w-full bg-slate-800 h-1 rounded-full mt-1 overflow-hidden">
            <div 
              className={`h-full rounded-full ${agent.cpu > 80 ? 'bg-rose-500' : agent.cpu > 50 ? 'bg-cyan-500' : 'bg-slate-500'}`} 
              style={{width: `${agent.cpu}%`}}
            />
          </div>
          <div className="mt-3 flex gap-1 flex-wrap">
            <span className="px-1.5 py-0.5 bg-slate-800 rounded text-[9px] text-slate-500 uppercase">{agent.domain}</span>
            <span className="px-1.5 py-0.5 bg-slate-800 rounded text-[9px] text-slate-500 uppercase">ID: {agent.id}</span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const DefaultDashboard = () => (
  <div className="space-y-6 animate-in fade-in duration-500">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="col-span-2 bg-slate-900/40 border border-slate-800 rounded-xl p-6 h-80">
        <div className="flex justify-between items-center mb-4">
           <h3 className="text-lg font-semibold text-slate-100">Company Health</h3>
           <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded">+4.5% vs prev month</span>
        </div>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={REVENUE_DATA}>
             <defs>
                <linearGradient id="colorHealth" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                </linearGradient>
             </defs>
             <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
             <XAxis dataKey="month" stroke="#64748b" fontSize={12} tickLine={false} />
             <YAxis stroke="#64748b" fontSize={12} tickLine={false} />
             <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f8fafc' }} />
             <Area type="monotone" dataKey="revenue" stroke="#06b6d4" strokeWidth={2} fill="url(#colorHealth)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      
      <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-6 h-80">
        <h3 className="text-lg font-semibold text-slate-100 mb-4">System Risk Radar</h3>
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={RISK_DATA}>
            <PolarGrid stroke="#334155" />
            <PolarAngleAxis dataKey="subject" tick={{fill: '#94a3b8', fontSize: 10}} />
            <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
            <Radar name="Current Risk" dataKey="A" stroke="#ef4444" fill="#ef4444" fillOpacity={0.3} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
       {/* Agent Activity Log */}
       <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-100 mb-4">Live Agent Operations</h3>
          <div className="space-y-4">
            {[
              { time: '10:42:05', agent: 'Growth Engine', action: 'Enriched 50 leads from LinkedIn', type: 'success' },
              { time: '10:41:12', agent: 'Data Sentinel', action: 'Detected anomaly in EU-West Cluster', type: 'warning' },
              { time: '10:40:00', agent: 'Strategos Prime', action: 'Quarterly forecast adjustment complete', type: 'info' },
              { time: '10:38:15', agent: 'Compliance Bot', action: 'GDPR scrub on User Table #441', type: 'success' },
            ].map((log, i) => (
              <div key={i} className="flex items-start gap-3 text-sm">
                 <span className="font-mono text-xs text-slate-600 mt-0.5">{log.time}</span>
                 {log.type === 'success' ? <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> : 
                  log.type === 'warning' ? <AlertTriangle className="w-4 h-4 text-yellow-500 shrink-0" /> :
                  <Activity className="w-4 h-4 text-cyan-500 shrink-0" />}
                 <div>
                    <span className="text-cyan-400 font-medium">{log.agent}</span>
                    <span className="text-slate-400"> {log.action}</span>
                 </div>
              </div>
            ))}
          </div>
       </div>

       {/* Mini Actions */}
       <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-6 flex flex-col justify-center gap-4">
          <div className="flex items-center justify-between bg-slate-950 p-4 rounded-lg border border-slate-800">
             <div className="flex items-center gap-3">
                <div className="p-2 bg-violet-500/20 rounded text-violet-400"><BrainCircuit className="w-5 h-5" /></div>
                <div>
                   <div className="text-slate-200 font-medium">Auto-Scheduling</div>
                   <div className="text-xs text-slate-500">Optimizing agent workloads</div>
                </div>
             </div>
             <div className="text-xs font-mono text-cyan-500 animate-pulse">RUNNING</div>
          </div>
          <div className="flex items-center justify-between bg-slate-950 p-4 rounded-lg border border-slate-800 opacity-75">
             <div className="flex items-center gap-3">
                <div className="p-2 bg-slate-800 rounded text-slate-400"><Database className="w-5 h-5" /></div>
                <div>
                   <div className="text-slate-200 font-medium">Data Backups</div>
                   <div className="text-xs text-slate-500">Scheduled for 23:00 UTC</div>
                </div>
             </div>
             <div className="text-xs font-mono text-slate-500">PENDING</div>
          </div>
       </div>
    </div>
  </div>
);

// --- GENERIC VIEW WITH DYNAMIC DATA ---
const GenericView = ({ domain }: { domain: DomainId }) => {
  const config = {
    product: { title: 'Product Engineering', icon: Code2, color: 'text-violet-400' },
    data: { title: 'Data & Analytics', icon: Database, color: 'text-blue-400' },
    governance: { title: 'Governance & Compliance', icon: ShieldCheck, color: 'text-emerald-400' },
    ops: { title: 'Operations & Supply', icon: Truck, color: 'text-orange-400' },
    people: { title: 'People & Culture', icon: Users, color: 'text-pink-400' }
  };

  const info = config[domain as keyof typeof config] || { title: 'Unknown Domain', icon: Lock, color: 'text-slate-400' };
  const metrics = DOMAIN_METRICS[domain as keyof typeof DOMAIN_METRICS];

  // Fallback if no metrics defined for this domain (though we defined them all above)
  const cards = metrics?.cards || [
    { title: 'Active Agents', value: '0', trend: '-', trendUp: false, icon: info.icon },
    { title: 'Metric B', value: '0', trend: '-', trendUp: false, icon: Activity },
    { title: 'Metric C', value: '0', trend: '-', trendUp: false, icon: Activity },
    { title: 'Status', value: 'Offline', trend: '-', trendUp: false, icon: Activity },
  ];

  const logs = metrics?.logs || [];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
       <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
         {cards.map((card, i) => (
            <MetricCard 
              key={i} 
              title={card.title} 
              value={card.value} 
              trend={card.trend} 
              trendUp={card.trendUp} 
              icon={card.icon}
            />
         ))}
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         <div className="col-span-2 bg-slate-900/40 border border-slate-800 rounded-xl p-6 h-[400px] flex flex-col justify-center items-center text-slate-500 gap-4 relative overflow-hidden">
            {/* Decorative background for generic view */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(15,23,42,0),rgba(15,23,42,1))] z-0" />
            <div className={`p-6 bg-slate-900 rounded-full ${info.color} bg-opacity-10 z-10 ring-1 ring-white/5`}>
              <info.icon className={`w-16 h-16 ${info.color}`} />
            </div>
            <div className="text-center z-10">
               <h3 className="text-xl font-medium text-slate-200">{info.title} Hub</h3>
               <p className="max-w-md mx-auto mt-2 text-sm text-slate-400">
                 Orchestrating {MOCK_AGENTS.filter(a => a.domain === domain).length} autonomous agents. 
                 Real-time data streams are active.
               </p>
            </div>
            <div className="w-64 h-1 bg-slate-800 rounded-full overflow-hidden mt-8 z-10">
               <div className="h-full bg-cyan-500 w-2/3 animate-[scanline_3s_ease-in-out_infinite]" />
            </div>
            <div className="absolute bottom-4 flex gap-4 text-[10px] font-mono text-slate-600">
               <span>LATENCY: 12ms</span>
               <span>UPTIME: 99.99%</span>
               <span>PACKETS: 4.2TB</span>
            </div>
         </div>

         <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-6 h-[400px] overflow-y-auto flex flex-col">
            <h3 className="text-lg font-semibold text-slate-100 mb-4 flex items-center gap-2">
               <Activity className="w-4 h-4 text-cyan-500" />
               Domain Events
            </h3>
            <div className="space-y-3 flex-1">
               {logs.map((log, i) => (
                 <div key={i} className="p-3 rounded bg-slate-950/50 border border-slate-800 hover:border-slate-700 transition-colors">
                    <div className="flex justify-between items-center mb-1">
                       <span className="text-xs font-mono text-slate-500">{log.time}</span>
                       {log.type === 'success' ? <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> : 
                        log.type === 'warning' ? <div className="w-1.5 h-1.5 rounded-full bg-yellow-500 animate-pulse" /> :
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />}
                    </div>
                    <div className="text-sm text-slate-300 leading-snug">{log.text}</div>
                 </div>
               ))}
               {/* Fill with generic logs if list is short */}
               {[1,2].map((i) => (
                  <div key={`g-${i}`} className="p-3 rounded bg-slate-950/30 border border-slate-800/50">
                     <div className="flex justify-between items-center mb-1">
                       <span className="text-xs font-mono text-slate-600">--:--</span>
                       <div className="w-1.5 h-1.5 rounded-full bg-slate-700" />
                     </div>
                     <div className="text-sm text-slate-500">Background process...</div>
                  </div>
               ))}
            </div>
         </div>
       </div>
    </div>
  );
};

// --- MAIN APP COMPONENT ---

const App = () => {
  const [domain, setDomain] = useState<DomainId>('strategy');
  const [showAgentMatrix, setShowAgentMatrix] = useState(false);
  const [booted, setBooted] = useState(false);

  useEffect(() => {
    setTimeout(() => setBooted(true), 1200);
  }, []);

  // Helper to switch content based on domain
  const renderContent = () => {
    if (showAgentMatrix) return <AgentsView />;

    switch (domain) {
      case 'growth': return <GrowthView />;
      case 'finance': return <FinanceView />;
      case 'strategy': return <DefaultDashboard />;
      default: return <GenericView domain={domain} />;
    }
  };

  if (!booted) {
    return (
      <div className="h-screen w-screen bg-black flex items-center justify-center text-cyan-500 font-mono relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(transparent_2px,#000_2px),linear-gradient(90deg,transparent_2px,#000_2px)] bg-[size:30px_30px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_100%)] opacity-20" />
        <div className="space-y-4 text-center z-10">
           <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto" />
           <div className="text-xl tracking-widest animate-pulse">INITIALIZING NEXUS CORE</div>
           <div className="text-xs text-slate-600 flex flex-col gap-1">
              <span>Loading Semantic Layers... OK</span>
              <span>Hydrating Agent Neural Mesh... OK</span>
              <span>Decrypting Secure Enclaves... OK</span>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-screen bg-slate-950 text-slate-200 overflow-hidden font-sans selection:bg-cyan-500/30">
      {/* Left Navigation */}
      <Sidebar activeDomain={domain} setDomain={(d) => { setDomain(d); setShowAgentMatrix(false); }} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Background Grid Effect */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_800px_at_50%_50%,rgba(6,182,212,0.05),transparent)] pointer-events-none" />

        {/* Top Header Status Bar */}
        <header className="h-14 shrink-0 border-b border-slate-800 bg-slate-900/30 backdrop-blur-sm flex items-center justify-between px-6 z-10">
           <div className="flex items-center gap-6 text-xs font-mono hidden md:flex">
              <div className="flex items-center gap-2 text-emerald-400">
                 <div className="w-2 h-2 bg-emerald-400 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
                 SYSTEM ONLINE
              </div>
              <div className="text-slate-500">|</div>
              <div className="text-slate-400">
                 ACTIVE AGENTS: <span className="text-cyan-400">{MOCK_AGENTS.filter(a => a.status === 'active').length}/{MOCK_AGENTS.length}</span>
              </div>
              <div className="text-slate-500">|</div>
              <div className="text-slate-400">
                 NEXT ACTION: <span className="text-slate-200">Auto-Scheduling</span>
              </div>
           </div>

           <div className="flex items-center gap-4 ml-auto">
              <button 
                onClick={() => setShowAgentMatrix(!showAgentMatrix)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded text-xs font-medium transition-all ${showAgentMatrix ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/20' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
              >
                <Users className="w-3 h-3" />
                Agent Matrix
              </button>
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-xs font-bold text-white shadow-lg">
                 OP
              </div>
           </div>
        </header>

        {/* Dynamic View Container */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 z-10 scroll-smooth">
           {/* Breadcrumbs / Title */}
           <div className="mb-8">
              <h1 className="text-3xl font-bold text-white tracking-tight flex items-center gap-3">
                {showAgentMatrix ? 'Central Agent Registry' : 
                 domain === 'strategy' ? 'Strategy & Execution' :
                 domain === 'growth' ? 'Growth & Marketing' :
                 domain === 'finance' ? 'Finance & Risk Control' :
                 domain === 'product' ? 'Product Engineering' :
                 domain === 'data' ? 'Data Intelligence' :
                 domain === 'governance' ? 'Governance & Compliance' :
                 domain === 'people' ? 'People & Culture' :
                 domain === 'ops' ? 'Global Operations' :
                 'Domain Dashboard'}
                 <span className="text-xs font-normal font-mono text-slate-500 py-1 px-2 border border-slate-800 rounded bg-slate-900">
                    ID: {domain.toUpperCase()}-001
                 </span>
              </h1>
              <p className="text-slate-500 mt-2 max-w-2xl">
                 {showAgentMatrix ? 'Monitor, deploy, and debug autonomous agents across all domains.' :
                  'Real-time orchestration of strategic initiatives and AI agent operational metrics.'}
              </p>
           </div>

           {renderContent()}
        </main>
      </div>

      {/* Right Sidebar - Omni-Cortex */}
      <OmniCortex />
    </div>
  );
};

export default App;