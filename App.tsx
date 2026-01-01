
import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, PieChart, Pie, Cell, Legend 
} from 'recharts';
import { 
  TrendingUp, Users, DollarSign, Package, 
  Sparkles, RefreshCw, ChevronRight, TrendingDown, Minus, 
  Activity, Clock, ShieldCheck, X, Server, Globe, Zap, Lock
} from 'lucide-react';
import { salesService } from './services/salesService';
import { getExecutiveInsights } from './services/geminiService';
import KpiCard from './components/KpiCard';
import { DashboardMetrics, SalesData } from './types';

const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#f97316'];

const App: React.FC = () => {
  const [metrics, setMetrics] = useState<DashboardMetrics>(() => salesService.getMetrics());
  const [salesHistory, setSalesHistory] = useState<SalesData[]>(() => salesService.getHistory());
  const [insights, setInsights] = useState<string>('Analyzing business patterns...');
  const [loadingInsights, setLoadingInsights] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdateTime, setLastUpdateTime] = useState(new Date());
  
  // Fake System Overlay State
  const [activeOverlay, setActiveOverlay] = useState<string | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const { metrics: newMetrics } = salesService.simulateNewOrder();
      setMetrics({ ...newMetrics });
      setSalesHistory(salesService.getHistory());
      setLastUpdateTime(new Date());
    }, 10000 + Math.random() * 5000);

    return () => clearInterval(interval);
  }, []);

  const refreshDashboard = async () => {
    setIsRefreshing(true);
    setLoadingInsights(true);
    await new Promise(r => setTimeout(r, 800));
    
    const currentMetrics = salesService.getMetrics();
    const history = salesService.getHistory();
    const regional = salesService.getRegionalData();
    
    setMetrics({ ...currentMetrics });
    setSalesHistory([...history]);
    
    const result = await getExecutiveInsights(currentMetrics, history, regional);
    setInsights(result);
    setLoadingInsights(false);
    setIsRefreshing(false);
    setLastUpdateTime(new Date());
  };

  useEffect(() => {
    refreshDashboard();
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'trending': return <TrendingUp className="w-3 h-3 text-emerald-500" />;
      case 'stable': return <Minus className="w-3 h-3 text-blue-500" />;
      case 'declining': return <TrendingDown className="w-3 h-3 text-rose-500" />;
      default: return null;
    }
  };

  // Render content for fake overlays
  const renderOverlayContent = () => {
    switch (activeOverlay) {
      case 'Compliance':
        return (
          <div className="space-y-6">
            <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-emerald-600">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900">PCI-DSS Level 1 Certified</h4>
                <p className="text-xs text-slate-500">Valid through Dec 2025 • ID: NX-99210</p>
              </div>
            </div>
            <div className="p-4 bg-blue-50 border border-blue-100 rounded-2xl flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-blue-600">
                <Lock className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900">SOC2 Type II Compliant</h4>
                <p className="text-xs text-slate-500">Last Audit: 14 days ago • Zero findings</p>
              </div>
            </div>
          </div>
        );
      case 'Network Status':
        return (
          <div className="space-y-3 font-mono">
            {[
              { node: 'Intelligence-US-East', ping: '12ms', status: 'Optimal' },
              { node: 'Edge-Gateway-EU', ping: '48ms', status: 'Optimal' },
              { node: 'Analytics-Node-JP', ping: '112ms', status: 'Active' },
              { node: 'Storage-Cold-01', ping: '2ms', status: 'Operational' },
            ].map((s, i) => (
              <div key={i} className="flex justify-between items-center p-3 bg-slate-900 rounded-xl text-xs">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                  <span className="text-slate-300">{s.node}</span>
                </div>
                <div className="flex gap-4">
                  <span className="text-slate-500">{s.ping}</span>
                  <span className="text-emerald-400 font-bold">{s.status}</span>
                </div>
              </div>
            ))}
          </div>
        );
      case 'API Gateway':
        return (
          <div className="space-y-4">
            <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
              <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-2">Endpoint URI</p>
              <code className="text-sm font-mono text-indigo-900">https://api.nexus-intel.io/v3/sales/stream</code>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Request Load</p>
                <p className="text-xl font-bold text-slate-800">14.2k <span className="text-xs text-slate-400">rps</span></p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Uptime</p>
                <p className="text-xl font-bold text-slate-800">99.998%</p>
              </div>
            </div>
          </div>
        );
      case 'Privacy':
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 border border-slate-100 rounded-2xl">
              <Globe className="w-8 h-8 text-indigo-500 opacity-20" />
              <div>
                <h4 className="font-bold text-sm text-slate-800">Global Data Residency</h4>
                <p className="text-xs text-slate-500">Data strictly processed within sovereign jurisdictions (EU-West / US-Central).</p>
              </div>
            </div>
            <div className="p-4 bg-slate-900 rounded-2xl text-slate-300 text-xs leading-relaxed italic">
              "Zero-knowledge encryption layer active. Personal identifying information (PII) is automatically scrubbed by the intelligence engine prior to indexing."
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex flex-col font-['Inter']">
      {/* Fake Overlay Modal */}
      {activeOverlay && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm" onClick={() => setActiveOverlay(null)}></div>
          <div className="relative bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl shadow-indigo-500/10 overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b border-slate-50 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-black text-slate-900 tracking-tight">{activeOverlay}</h3>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Nexus Core Infrastructure</p>
              </div>
              <button 
                onClick={() => setActiveOverlay(null)}
                className="w-10 h-10 flex items-center justify-center bg-slate-50 hover:bg-slate-100 text-slate-400 hover:text-slate-900 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-8">
              {renderOverlayContent()}
            </div>
            <div className="px-8 pb-8">
              <button 
                onClick={() => setActiveOverlay(null)}
                className="w-full py-4 bg-slate-900 text-white rounded-2xl text-sm font-black hover:bg-slate-800 transition-all shadow-lg shadow-slate-200"
              >
                Return to Dashboard
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-gradient-to-br from-indigo-600 to-violet-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-100">
            <ShieldCheck className="text-white w-5 h-5" />
          </div>
          <div>
            <span className="font-bold text-lg tracking-tight block leading-none">Nexus Intelligence</span>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Live Engine Active</span>
            </div>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-8 text-sm font-semibold text-slate-500">
          <button className="text-indigo-600 border-b-2 border-indigo-600 pb-1">Executive Hub</button>
          <button className="hover:text-indigo-600 transition-colors">Forecasting</button>
          <button className="hover:text-indigo-600 transition-colors">Regions</button>
          <button className="hover:text-indigo-600 transition-colors">Audit Trail</button>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:block text-right mr-2">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Last Update</p>
            <p className="text-xs font-mono text-slate-600">{lastUpdateTime.toLocaleTimeString()}</p>
          </div>
          <button 
            disabled={isRefreshing}
            onClick={refreshDashboard}
            className={`p-2.5 hover:bg-slate-100 rounded-xl text-slate-500 transition-all ${isRefreshing ? 'animate-spin text-indigo-500' : ''}`}
          >
            <RefreshCw className="w-5 h-5" />
          </button>
          <div className="h-8 w-[1px] bg-slate-200"></div>
          <div className="w-9 h-9 rounded-xl bg-slate-200 overflow-hidden border-2 border-white shadow-sm">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
          </div>
        </div>
      </nav>

      <main className={`flex-1 p-6 max-w-[1600px] mx-auto w-full space-y-6 transition-opacity duration-500 ${isRefreshing ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">System Overview</h1>
            <p className="text-slate-500 font-medium">Global sales metrics and AI-driven growth forecasting.</p>
          </div>
          <div className="flex bg-white p-1 rounded-xl border border-slate-200 shadow-sm">
            <button className="px-4 py-2 text-xs font-bold rounded-lg bg-indigo-50 text-indigo-700">Real-time</button>
            <button className="px-4 py-2 text-xs font-bold rounded-lg text-slate-500 hover:text-slate-700">Historical</button>
          </div>
        </div>

        {/* KPI Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <KpiCard 
            title="Total Pipeline" 
            value={`$${(metrics.totalRevenue / 1000).toFixed(1)}k`}
            subValue="Run Rate: +15%"
            trend={metrics.yoyGrowth}
            icon={<DollarSign className="w-5 h-5" />}
          />
          <KpiCard 
            title="Net Growth (MoM)" 
            value={`${metrics.momGrowth.toFixed(1)}%`}
            subValue="Velocity: Steady"
            trend={metrics.momGrowth}
            icon={<TrendingUp className="w-5 h-5" />}
          />
          <KpiCard 
            title="Avg. Deal Size" 
            value={`$${metrics.avgOrderValue.toFixed(0)}`}
            subValue="LTM Basis"
            trend={4.8}
            icon={<Package className="w-5 h-5" />}
          />
          <KpiCard 
            title="Client Retention" 
            value={`${metrics.activeCustomers}`}
            subValue="Net New: +2"
            trend={12.4}
            icon={<Users className="w-5 h-5" />}
          />
        </div>

        {/* Intelligence Layer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="font-bold text-lg text-slate-800">Growth Performance Matrix</h3>
                <p className="text-xs text-slate-400 font-medium">Revenue split by business unit (12-Month LTM)</p>
              </div>
              <div className="flex gap-2">
                <span className="px-3 py-1 bg-slate-50 text-[10px] font-bold text-slate-500 rounded-full border border-slate-100">USD</span>
              </div>
            </div>
            <div className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={salesHistory}>
                  <defs>
                    <linearGradient id="primaryGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11}} tickFormatter={(v) => `$${v/1000}k`} />
                  <Tooltip 
                    contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '11px', padding: '12px'}} 
                    formatter={(val: number) => [`$${val.toLocaleString()}`, 'Revenue']}
                  />
                  <Legend iconType="circle" wrapperStyle={{fontSize: '11px', paddingTop: '20px'}} />
                  
                  <Area type="monotone" dataKey="enterprise" stackId="1" stroke="#6366f1" strokeWidth={2} fillOpacity={0.05} fill="#6366f1" />
                  <Area type="monotone" dataKey="cloud" stackId="1" stroke="#8b5cf6" strokeWidth={2} fillOpacity={0.05} fill="#8b5cf6" />
                  <Area type="monotone" dataKey="revenue" name="Consolidated" stroke="#4f46e5" strokeWidth={4} fill="url(#primaryGrad)" fillOpacity={1} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-4 bg-indigo-950 rounded-3xl p-7 text-white shadow-2xl relative flex flex-col group transition-all duration-300">
            <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity">
              <Activity className="w-32 h-32" />
            </div>
            
            <div className="flex items-center gap-3 mb-6 relative">
              <div className="p-2 bg-indigo-500/20 rounded-2xl border border-indigo-400/20">
                <Sparkles className="w-5 h-5 text-indigo-300" />
              </div>
              <div>
                <h3 className="font-bold text-lg tracking-tight">Executive Summary</h3>
                <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider">Gemini 3 Intelligence</p>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 relative">
              {loadingInsights ? (
                <div className="flex flex-col items-center justify-center h-full gap-5">
                  <div className="relative">
                    <div className="w-12 h-12 border-4 border-indigo-500/30 border-t-indigo-400 rounded-full animate-spin"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full animate-ping"></div>
                    </div>
                  </div>
                  <p className="text-indigo-200 text-sm font-medium">Ingesting real-time deal data...</p>
                </div>
              ) : (
                <div className="space-y-5 text-sm font-medium leading-relaxed text-indigo-100">
                  {insights.split('\n').map((line, i) => (
                    <p key={i} className={line.startsWith('#') ? 'text-xl font-black text-white border-b border-indigo-900 pb-3 mb-4' : ''}>
                      {line}
                    </p>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-8 pt-6 border-t border-indigo-900 flex items-center justify-between">
              <div className="flex -space-x-2">
                {[1,2,3].map(i => (
                  <div key={i} className="w-7 h-7 rounded-full border-2 border-indigo-950 bg-indigo-800 flex items-center justify-center text-[10px] font-bold">
                    {String.fromCharCode(64+i)}
                  </div>
                ))}
                <div className="w-7 h-7 rounded-full border-2 border-indigo-950 bg-indigo-500 flex items-center justify-center text-[10px] font-bold">+4</div>
              </div>
              <button className="bg-white text-indigo-950 px-5 py-2.5 rounded-xl text-xs font-black hover:bg-indigo-50 transition-all flex items-center gap-2 shadow-lg shadow-indigo-900/40">
                Strategy Brief <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Intelligence Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-slate-800 flex items-center gap-2">
                <Activity className="w-4 h-4 text-indigo-500" /> Real-time Activity
              </h3>
              <span className="text-[10px] font-black text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md">LIVE FEED</span>
            </div>
            <div className="flex-1 space-y-4">
              {metrics.activityLog.map((item) => (
                <div key={item.id} className="flex gap-3 items-start p-3 rounded-2xl bg-slate-50/50 border border-slate-100 animate-in fade-in slide-in-from-top-2 duration-500">
                  <div className={`p-2 rounded-xl mt-0.5 ${item.type === 'new_customer' ? 'bg-indigo-100 text-indigo-600' : 'bg-emerald-100 text-emerald-600'}`}>
                    {item.type === 'new_customer' ? <Users className="w-3.5 h-3.5" /> : <DollarSign className="w-3.5 h-3.5" />}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-800 leading-tight">{item.message}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Clock className="w-3 h-3 text-slate-400" />
                      <span className="text-[10px] font-semibold text-slate-400">
                        {item.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Package className="w-4 h-4 text-indigo-500" /> Performance Mix
            </h3>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={salesService.getCategoryData() as any}
                    innerRadius={70}
                    outerRadius={95}
                    paddingAngle={10}
                    dataKey="value"
                  >
                    {salesService.getCategoryData().map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="white" strokeWidth={2} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend verticalAlign="bottom" wrapperStyle={{paddingTop: '30px', fontSize: '12px'}} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col">
            <h3 className="font-bold text-slate-800 mb-6 flex items-center justify-between">
              Top Assets
              <button className="text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors">Audit All</button>
            </h3>
            <div className="space-y-3 overflow-y-auto">
              {salesService.getTopProducts().map((product) => (
                <div key={product.id} className="group flex items-center justify-between p-3.5 rounded-2xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className={`w-11 h-11 rounded-2xl flex items-center justify-center font-black text-sm shadow-sm group-hover:scale-110 transition-transform ${
                      product.status === 'trending' ? 'bg-emerald-50 text-emerald-600' : 
                      product.status === 'stable' ? 'bg-blue-50 text-blue-600' : 'bg-rose-50 text-rose-600'
                    }`}>
                      {product.name[0]}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-bold text-sm text-slate-900 tracking-tight">{product.name}</p>
                        {getStatusIcon(product.status)}
                      </div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{product.category}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-black text-sm ${product.growth >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                      ${(product.revenue / 1000).toFixed(1)}k
                    </p>
                    <p className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full inline-block ${product.growth >= 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                      {product.growth >= 0 ? '+' : ''}{product.growth}%
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 p-8 mt-12">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <ShieldCheck className="w-4 h-4 text-slate-400" />
              <span className="font-black text-xs text-slate-500 uppercase tracking-widest">Nexus Security Infrastructure</span>
            </div>
            <p className="text-slate-400 text-xs font-medium">© 2024 Nexus Intelligence Systems. End-to-end encrypted business analytics. Data verified by BlockAudit.</p>
          </div>
          <div className="flex flex-wrap justify-end gap-x-8 gap-y-2">
            {['Compliance', 'Privacy', 'Network Status', 'API Gateway'].map(item => (
              <button 
                key={item} 
                onClick={() => setActiveOverlay(item)}
                className="text-xs font-bold text-slate-400 hover:text-indigo-600 transition-colors uppercase tracking-tighter"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
