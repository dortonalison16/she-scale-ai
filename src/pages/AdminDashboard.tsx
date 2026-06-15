import { useState, useEffect } from 'react';
import { 
  Users, Activity, ShieldAlert, BarChart3, TrendingUp, 
  Calendar, CreditCard, Settings, Search, Filter, MoreHorizontal, 
  ArrowUpRight, AlertCircle, CheckCircle2, Terminal,
  DollarSign, Sparkles
} from 'lucide-react';

const AdminDashboard = () => {
  const [members, setMembers] = useState<any[]>([]);
  const [leads, setLeads] = useState<any[]>([]);
  const [funnelData, setFunnelData] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMembers();
    fetchFunnelStats();
    fetchLeads();
  }, []);

  const fetchMembers = async () => {
    try {
      const res = await fetch('/api/admin/members');
      const data = await res.json();
      setMembers(data);
      setLoading(false);
    } catch (e) {
      console.error(e);
      setLoading(false);
    }
  };

  const fetchLeads = async () => {
    try {
      const res = await fetch('/api/admin/leads');
      const data = await res.json();
      setLeads(data);
    } catch (e) {
      console.error(e);
    }
  };

  const fetchFunnelStats = async () => {
    try {
      const res = await fetch('/api/admin/funnel/stats');
      const data = await res.json();
      setFunnelData(data);
    } catch (e) {
      console.error(e);
    }
  };

  const updateRole = async (id: string, role: string) => {
    await fetch(`/api/admin/members/${id}/role`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role })
    });
    fetchMembers();
  };

  const updateTier = async (id: string, tier: string) => {
    await fetch(`/api/admin/members/${id}/tier`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tier })
    });
    fetchMembers();
  };

  const tabs = [
    { id: 'overview', name: 'Overview', icon: BarChart3 },
    { id: 'members', name: 'Members', icon: Users },
    { id: 'funnels', name: 'Funnels', icon: Activity },
    { id: 'cohorts', name: 'Cohorts', icon: Calendar },
    { id: 'revenue', name: 'Revenue', icon: CreditCard },
    { id: 'system', name: 'System', icon: Settings }
  ];

  if (loading) return (
    <div className="flex flex-col items-center justify-center h-[60vh] space-y-4 animate-pulse">
      <div className="w-12 h-12 bg-brand-primary/20 rounded-2xl flex items-center justify-center">
         <ShieldAlert className="text-brand-primary" size={32} />
      </div>
      <p className="text-brand-secondary font-black text-xs uppercase tracking-[0.3em]">Decrypting Admin Intel...</p>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto space-y-10 animate-in fade-in duration-700 pb-20">
      {/* Admin Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-brand-charcoal tracking-tight flex items-center">
            Admin <span className="bg-brand-primary/10 text-brand-primary px-3 py-1 rounded-xl text-sm font-black tracking-widest uppercase ml-4 border border-brand-primary/20">Command Center</span>
          </h1>
          <p className="text-brand-secondary font-medium mt-2">Maya, you are viewing high-level operations for SheScale AI Elite.</p>
        </div>
        <div className="flex items-center space-x-3">
           <button className="bg-brand-bg-soft text-brand-charcoal px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-brand-slate/10 transition-all border border-brand-bg-soft">
              Export Global Report
           </button>
           <button className="bg-brand-primary text-white px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest shadow-lg shadow-brand-primary/20 hover:opacity-90 transition-all active:scale-95">
              + New Cohort
           </button>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-2 border-b border-brand-bg-soft pb-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center space-x-3 px-6 py-4 rounded-t-2xl transition-all relative ${
              activeTab === tab.id 
                ? 'text-brand-primary' 
                : 'text-brand-secondary hover:text-brand-charcoal'
            }`}
          >
            <tab.icon size={18} />
            <span className="text-sm font-black uppercase tracking-widest">{tab.name}</span>
            {activeTab === tab.id && (
              <div className="absolute bottom-0 left-0 w-full h-1 bg-brand-primary rounded-full"></div>
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="space-y-8">
        {activeTab === 'overview' && (
          <div className="space-y-10 animate-in slide-in-from-bottom-4 duration-500">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              {[
                { name: 'Total Members', val: '247', trend: '+12% MoM', icon: Users },
                { name: 'Active This Week', val: '182', trend: '+8% WoW', icon: Activity },
                { name: 'MRR', val: '$23,959', trend: '+15% MoM', icon: DollarSign },
                { name: 'Cohort Completion', val: '78%', trend: 'Target: 70%', icon: CheckCircle2 },
                { name: 'Upgrade Rate', val: '12%', trend: 'Target: 15%', icon: TrendingUp }
              ].map((kpi, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl border border-brand-bg-soft shadow-sm space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="p-3 bg-brand-bg-soft rounded-xl text-brand-secondary"><kpi.icon size={18} /></div>
                    <span className={`text-[10px] font-black uppercase ${kpi.trend.includes('+') ? 'text-green-500' : 'text-brand-primary'}`}>{kpi.trend}</span>
                  </div>
                  <div>
                    <div className="text-3xl font-black text-brand-charcoal tracking-tighter">{kpi.val}</div>
                    <div className="text-[9px] font-black text-brand-secondary uppercase tracking-widest mt-1">{kpi.name}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Middle Section Charts/Metrics */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
               <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-brand-bg-soft shadow-sm space-y-8">
                  <div className="flex justify-between items-center">
                    <h3 className="font-black text-brand-charcoal uppercase tracking-widest text-sm">Growth Dynamics (30 Days)</h3>
                    <div className="flex space-x-2">
                       <div className="flex items-center space-x-1 text-[9px] font-black text-brand-primary uppercase">
                          <div className="w-2 h-2 bg-brand-primary rounded-full"></div>
                          <span>Acquisitions</span>
                       </div>
                       <div className="flex items-center space-x-1 text-[9px] font-black text-brand-secondary uppercase">
                          <div className="w-2 h-2 bg-brand-bg-soft rounded-full"></div>
                          <span>Churn</span>
                       </div>
                    </div>
                  </div>
                  <div className="h-48 flex items-end justify-between px-4 pb-2 border-b border-brand-bg-soft">
                     {[40, 65, 45, 90, 55, 75, 45, 80, 60, 45, 70, 95].map((h, i) => (
                       <div key={i} className="w-8 bg-brand-primary rounded-t-lg transition-all hover:opacity-80 cursor-pointer relative group" style={{ height: `${h}%` }}>
                          <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                             +{h}
                          </div>
                       </div>
                     ))}
                  </div>
                  <div className="flex justify-between text-[10px] font-black text-brand-secondary uppercase tracking-widest">
                     <span>May 15</span>
                     <span>May 25</span>
                     <span>June 5</span>
                     <span>June 14</span>
                  </div>
               </div>

               <div className="bg-white p-8 rounded-[2.5rem] border border-brand-bg-soft shadow-sm space-y-8 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-48 h-48 bg-brand-primary/5 blur-[80px]"></div>
                  <h3 className="font-black uppercase tracking-widest text-sm text-brand-charcoal">Live Notifications</h3>
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4 group cursor-pointer">
                       <div className="p-3 bg-red-500/10 rounded-xl text-red-500 group-hover:scale-110 transition-transform"><AlertCircle size={20} /></div>
                       <div>
                          <p className="text-sm font-bold text-brand-charcoal">3 members inactive 7+ days</p>
                          <p className="text-xs text-brand-secondary mt-1">Re-engagement sequence required.</p>
                       </div>
                    </div>
                    <div className="flex items-start space-x-4 group cursor-pointer">
                       <div className="p-3 bg-brand-primary/10 rounded-xl text-brand-primary group-hover:scale-110 transition-transform"><Sparkles size={20} /></div>
                       <div>
                          <p className="text-sm font-bold text-brand-charcoal">5 new qualified applicants</p>
                          <p className="text-xs text-brand-secondary mt-1">Cohort #4 enrollment pipeline.</p>
                       </div>
                    </div>
                    <div className="flex items-start space-x-4 group cursor-pointer">
                       <div className="p-3 bg-green-500/10 rounded-xl text-green-500 group-hover:scale-110 transition-transform"><CreditCard size={20} /></div>
                       <div>
                          <p className="text-sm font-bold text-brand-charcoal">Payout processing successful</p>
                          <p className="text-xs text-brand-secondary mt-1">All affiliate commissions settled.</p>
                       </div>
                    </div>
                  </div>
                  <button className="w-full py-4 bg-brand-bg-soft border border-brand-bg-soft rounded-2xl text-[10px] font-black uppercase tracking-widest text-brand-secondary hover:bg-brand-slate/10 transition-all">Clear All Intel</button>
               </div>
            </div>
          </div>
        )}

        {activeTab === 'members' && (
          <div className="bg-white rounded-[2.5rem] border border-brand-bg-soft shadow-sm overflow-hidden animate-in slide-in-from-bottom-4 duration-500">
            <div className="p-10 border-b border-brand-bg-soft flex flex-col md:flex-row md:items-center justify-between gap-6">
               <div className="relative flex-1 max-w-md group">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-secondary group-focus-within:text-brand-primary transition-colors" size={18} />
                  <input 
                    type="text" 
                    placeholder="Search by name, email, or niche..."
                    className="w-full pl-12 pr-4 py-4 bg-brand-bg-soft/50 border border-brand-bg-soft rounded-2xl text-sm font-bold outline-none focus:ring-1 focus:ring-brand-primary/50 transition-all"
                  />
               </div>
               <div className="flex items-center space-x-3">
                  <button className="flex items-center space-x-2 bg-brand-bg-soft px-6 py-4 rounded-2xl text-xs font-black uppercase tracking-widest text-brand-secondary hover:text-brand-charcoal transition-all">
                    <Filter size={16} />
                    <span>Filters</span>
                  </button>
                  <button className="bg-slate-900 text-white px-8 py-4 rounded-2xl text-xs font-black uppercase tracking-widest hover:opacity-90 transition-all">
                    Bulk Action
                  </button>
               </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-brand-bg-soft/30">
                    <th className="px-10 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-brand-secondary">Name</th>
                    <th className="px-10 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-brand-secondary">Tier</th>
                    <th className="px-10 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-brand-secondary">Joined</th>
                    <th className="px-10 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-brand-secondary">Status</th>
                    <th className="px-10 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-brand-secondary">Revenue</th>
                    <th className="px-10 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-brand-secondary text-right">Last Active</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-bg-soft">
                  {members.map((m, i) => (
                    <tr key={i} className="hover:bg-brand-bg-soft/20 transition-all cursor-pointer group">
                      <td className="px-10 py-8">
                        <div className="flex items-center space-x-4">
                           <img src={m.avatar_url} className="w-10 h-10 rounded-xl bg-brand-bg-soft" alt={m.name} />
                           <div>
                              <div className="font-black text-brand-charcoal text-sm">{m.name}</div>
                              <div className="text-[10px] text-brand-secondary font-bold uppercase tracking-tighter">{m.email}</div>
                           </div>
                        </div>
                      </td>
                      <td className="px-10 py-8">
                         <select 
                            value={m.tier} 
                            onChange={(e) => updateTier(m.id, e.target.value)}
                            className="text-[9px] font-black px-2 py-1 rounded-lg uppercase tracking-widest bg-brand-bg-soft border-none outline-none"
                         >
                            <option value="Engine">Engine</option>
                            <option value="Sprint">Sprint</option>
                            <option value="Mastermind">Mastermind</option>
                         </select>
                      </td>
                      <td className="px-10 py-8 text-xs font-bold text-brand-secondary">
                        <select 
                            value={m.role} 
                            onChange={(e) => updateRole(m.id, e.target.value)}
                            className="text-[9px] font-black px-2 py-1 rounded-lg uppercase tracking-widest bg-brand-bg-soft border-none outline-none"
                         >
                            <option value="Client">Client</option>
                            <option value="Admin">Admin</option>
                            <option value="Owner">Owner</option>
                         </select>
                      </td>
                      <td className="px-10 py-8">
                         <div className="flex items-center space-x-2">
                            <div className={`w-2 h-2 rounded-full bg-green-500`}></div>
                            <span className="text-xs font-black text-brand-charcoal uppercase tracking-tighter">Active</span>
                         </div>
                      </td>
                      <td className="px-10 py-8 font-black text-brand-charcoal text-sm">{m.industry}</td>
                      <td className="px-10 py-8 text-right font-bold text-brand-secondary text-xs">{new Date(m.created_at).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-8 border-t border-brand-bg-soft flex justify-between items-center">
               <span className="text-xs font-bold text-brand-secondary">Showing 1 to 4 of 247 members</span>
               <div className="flex space-x-2">
                  <button className="px-4 py-2 rounded-lg bg-brand-bg-soft text-brand-secondary text-xs font-black uppercase disabled:opacity-30" disabled>Prev</button>
                  <button className="px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-black uppercase">Next</button>
               </div>
            </div>
          </div>
        )}

        {activeTab === 'funnels' && funnelData && (
          <div className="space-y-10 animate-in slide-in-from-bottom-4 duration-500">
            {/* Funnel Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-[2.5rem] border border-brand-bg-soft shadow-sm space-y-6">
                <h3 className="font-black text-brand-charcoal uppercase tracking-widest text-sm">Lead Capture</h3>
                <div className="flex items-end justify-between">
                  <div>
                    <div className="text-4xl font-black text-brand-charcoal tracking-tighter">{funnelData.conversions.totalLeads}</div>
                    <div className="text-[10px] font-black text-brand-secondary uppercase tracking-widest mt-1">Total Nurture Leads</div>
                  </div>
                  <TrendingUp className="text-green-500" size={32} />
                </div>
              </div>
              <div className="bg-white p-8 rounded-[2.5rem] border border-brand-bg-soft shadow-sm space-y-6">
                <h3 className="font-black text-brand-charcoal uppercase tracking-widest text-sm">Conversion: Engine</h3>
                <div className="flex items-end justify-between">
                  <div>
                    <div className="text-4xl font-black text-brand-charcoal tracking-tighter">{funnelData.conversions.engine}</div>
                    <div className="text-[10px] font-black text-brand-secondary uppercase tracking-widest mt-1">Total Engine Conversions</div>
                  </div>
                  <div className="bg-brand-primary/10 text-brand-primary p-2 rounded-xl font-black text-xs">
                    {funnelData.conversions.totalLeads > 0 ? ((funnelData.conversions.engine / funnelData.conversions.totalLeads) * 100).toFixed(1) : 0}%
                  </div>
                </div>
              </div>
              <div className="bg-white p-8 rounded-[2.5rem] border border-brand-bg-soft shadow-sm space-y-6">
                <h3 className="font-black text-brand-charcoal uppercase tracking-widest text-sm">Conversion: Sprint</h3>
                <div className="flex items-end justify-between">
                  <div>
                    <div className="text-4xl font-black text-brand-charcoal tracking-tighter">{funnelData.conversions.sprint}</div>
                    <div className="text-[10px] font-black text-brand-secondary uppercase tracking-widest mt-1">Total Sprint Conversions</div>
                  </div>
                  <div className="bg-brand-primary/10 text-brand-primary p-2 rounded-xl font-black text-xs">
                    {funnelData.conversions.totalLeads > 0 ? ((funnelData.conversions.sprint / funnelData.conversions.totalLeads) * 100).toFixed(1) : 0}%
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Funnel */}
            <div className="bg-white p-10 rounded-[3rem] border border-brand-bg-soft shadow-sm space-y-12">
               <h3 className="font-black text-brand-charcoal uppercase tracking-widest text-sm text-center">5-Phase Nurture Funnel Health</h3>
               <div className="space-y-8 max-w-4xl mx-auto">
                 {funnelData.phases.map((p: any, i: number) => (
                   <div key={i} className="relative">
                      <div className="flex items-center space-x-8">
                         <div className="w-24 text-right">
                            <span className="text-[10px] font-black text-brand-secondary uppercase tracking-widest">Phase {p.phase}</span>
                         </div>
                         <div className="flex-1 relative">
                            <div className="h-12 bg-brand-bg-soft rounded-2xl overflow-hidden relative border border-brand-bg-soft shadow-inner">
                               <div 
                                 className="h-full bg-gradient-to-r from-brand-primary/80 to-brand-primary transition-all duration-1000"
                                 style={{ width: `${(p.count / funnelData.conversions.totalLeads) * 100}%`, minWidth: p.count > 0 ? '5%' : '0' }}
                               ></div>
                               <div className="absolute inset-0 flex items-center justify-center">
                                  <span className="text-xs font-black text-white mix-blend-difference uppercase tracking-widest">{p.count} Leads</span>
                               </div>
                            </div>
                         </div>
                         <div className="w-32">
                            <div className="flex flex-col">
                               <span className="text-sm font-black text-brand-charcoal">{p.openRate}%</span>
                               <span className="text-[8px] font-black text-brand-secondary uppercase tracking-widest">Avg Open Rate</span>
                            </div>
                         </div>
                      </div>
                      {i < 4 && (
                        <div className="absolute left-32 top-12 h-8 w-px bg-brand-bg-soft"></div>
                      )}
                   </div>
                 ))}
               </div>
            </div>

            {/* Leads Table */}
            <div className="bg-white rounded-[2.5rem] border border-brand-bg-soft shadow-sm overflow-hidden">
               <div className="p-10 border-b border-brand-bg-soft flex items-center justify-between">
                  <h3 className="font-black text-brand-charcoal uppercase tracking-widest text-sm">Individual Lead Tracking</h3>
                  <div className="bg-brand-bg-soft px-4 py-2 rounded-xl text-[10px] font-black uppercase text-brand-secondary">
                     {leads.length} Active Leads
                  </div>
               </div>
               <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                     <thead>
                        <tr className="bg-brand-bg-soft/30">
                           <th className="px-10 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-brand-secondary">Lead</th>
                           <th className="px-10 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-brand-secondary">Niche</th>
                           <th className="px-10 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-brand-secondary text-center">Phase</th>
                           <th className="px-10 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-brand-secondary">Source</th>
                           <th className="px-10 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-brand-secondary text-right">Captured</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-brand-bg-soft">
                        {leads.map((l, i) => (
                           <tr key={i} className="hover:bg-brand-bg-soft/20 transition-all cursor-pointer group">
                              <td className="px-10 py-6">
                                 <div className="flex items-center space-x-3">
                                    <div className="w-8 h-8 rounded-lg bg-brand-primary/10 flex items-center justify-center text-brand-primary font-black text-xs">
                                       {l.name.charAt(0)}
                                    </div>
                                    <div>
                                       <div className="font-black text-brand-charcoal text-sm">{l.name}</div>
                                       <div className="text-[10px] text-brand-secondary font-bold uppercase tracking-tighter">{l.email}</div>
                                    </div>
                                 </div>
                              </td>
                              <td className="px-10 py-6">
                                 <div className="text-xs font-bold text-brand-charcoal">{l.niche}</div>
                                 <div className="text-[9px] text-brand-secondary uppercase tracking-widest">{l.expertise}</div>
                              </td>
                              <td className="px-10 py-6 text-center">
                                 <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                                    l.phase === 5 ? 'bg-green-500 text-white' : 'bg-brand-bg-soft text-brand-secondary'
                                 }`}>
                                    Phase {l.phase}
                                 </span>
                              </td>
                              <td className="px-10 py-6">
                                 <span className="text-[10px] font-black uppercase tracking-widest text-brand-secondary">{l.source}</span>
                              </td>
                              <td className="px-10 py-6 text-right text-[10px] font-bold text-brand-secondary uppercase">
                                 {new Date(l.created_at).toLocaleDateString()}
                              </td>
                           </tr>
                        ))}
                     </tbody>
                  </table>
               </div>
            </div>
          </div>
        )}

        {activeTab === 'cohorts' && (
          <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  { name: 'Launch #1 (Beta)', status: 'Live', members: '20/20', progress: 78, type: 'Accelerator' },
                  { name: 'Mastermind Q2', status: 'Live', members: '6/8', progress: 45, type: 'Mastermind' },
                  { name: 'Launch #2', status: 'Open', members: '8/12', progress: 0, type: 'Accelerator' }
                ].map((c, i) => (
                  <div key={i} className="bg-white p-10 rounded-[2.5rem] border border-brand-bg-soft shadow-sm space-y-8 group hover:border-brand-primary/20 transition-all cursor-pointer">
                     <div className="flex justify-between items-start">
                        <div className="space-y-1">
                           <div className="text-[9px] font-black text-brand-primary uppercase tracking-[0.2em]">{c.type}</div>
                           <h4 className="text-xl font-black text-brand-charcoal">{c.name}</h4>
                        </div>
                        <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${c.status === 'Live' ? 'bg-green-500/10 text-green-500' : 'bg-brand-primary/10 text-brand-primary'}`}>
                           {c.status}
                        </span>
                     </div>
                     <div className="space-y-3">
                        <div className="flex justify-between text-[10px] font-black text-brand-secondary uppercase tracking-widest">
                           <span>Curriculum Progress</span>
                           <span>{c.progress}%</span>
                        </div>
                        <div className="h-2 bg-brand-bg-soft rounded-full overflow-hidden">
                           <div className="h-full bg-brand-primary rounded-full transition-all duration-1000" style={{ width: `${c.progress}%` }}></div>
                        </div>
                     </div>
                     <div className="pt-6 border-t border-brand-bg-soft flex justify-between items-center">
                        <div className="flex items-center space-x-2">
                           <Users size={14} className="text-brand-secondary" />
                           <span className="text-xs font-black text-brand-charcoal uppercase tracking-widest">{c.members}</span>
                        </div>
                        <button className="text-brand-primary text-xs font-black uppercase tracking-widest flex items-center group-hover:translate-x-2 transition-transform">
                           Inspect <ArrowUpRight size={14} className="ml-1" />
                        </button>
                     </div>
                  </div>
                ))}
             </div>
          </div>
        )}

        {activeTab === 'revenue' && (
          <div className="space-y-10 animate-in slide-in-from-bottom-4 duration-500">
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-10 rounded-[3rem] border border-brand-bg-soft shadow-sm space-y-10">
                   <div className="flex justify-between items-center">
                      <h3 className="font-black text-brand-charcoal uppercase tracking-widest text-sm">Revenue Ecosystem</h3>
                      <button className="p-2 bg-brand-bg-soft rounded-xl text-brand-secondary"><MoreHorizontal size={18} /></button>
                   </div>
                   <div className="space-y-8">
                      <div className="flex justify-between items-end">
                         <div>
                            <div className="text-[10px] font-black text-brand-secondary uppercase tracking-widest mb-1">Combined MRR</div>
                            <div className="text-5xl font-black text-brand-charcoal tracking-tighter">$23,959</div>
                         </div>
                         <div className="text-right">
                            <div className="text-sm font-black text-green-500 uppercase">+15.2%</div>
                            <div className="text-[9px] font-bold text-brand-secondary uppercase">From May</div>
                         </div>
                      </div>
                      
                      <div className="space-y-6">
                         {[
                           { label: 'Engine (SaaS)', amount: '$19,400', percent: 65, color: '#BF00FF' },
                           { label: 'Elite Sprint', amount: '$5,994', percent: 20, color: '#708090' },
                           { label: 'Mastermind', amount: '$1,500/mo', percent: 15, color: '#0A0A0A' }
                         ].map((rev, i) => (
                           <div key={i} className="space-y-2">
                              <div className="flex justify-between text-[10px] font-black text-brand-secondary uppercase tracking-widest">
                                 <span>{rev.label}</span>
                                 <span>{rev.amount}</span>
                              </div>
                              <div className="h-2 bg-brand-bg-soft rounded-full overflow-hidden">
                                 <div className="h-full rounded-full" style={{ width: `${rev.percent}%`, backgroundColor: rev.color }}></div>
                              </div>
                           </div>
                         ))}
                      </div>
                   </div>
                </div>

                <div className="bg-white p-10 rounded-[3rem] border border-brand-bg-soft shadow-sm space-y-10">
                   <h3 className="font-black uppercase tracking-widest text-sm text-brand-charcoal">LTV & Funnel Analytics</h3>
                   <div className="grid grid-cols-2 gap-6">
                      <div className="bg-brand-bg-soft/50 p-6 rounded-[2rem] border border-brand-bg-soft">
                         <div className="text-[9px] font-black text-brand-primary uppercase tracking-[0.2em] mb-2">Churn Rate</div>
                         <div className="text-3xl font-black text-brand-charcoal">5.2%</div>
                         <div className="text-[9px] font-bold text-brand-secondary uppercase mt-2">Target: &lt; 5%</div>
                      </div>
                      <div className="bg-brand-bg-soft/50 p-6 rounded-[2rem] border border-brand-bg-soft">
                         <div className="text-[9px] font-black text-brand-primary uppercase tracking-[0.2em] mb-2">Refund Rate</div>
                         <div className="text-3xl font-black text-brand-charcoal">2.1%</div>
                         <div className="text-[9px] font-bold text-brand-secondary uppercase mt-2">Target: &lt; 3%</div>
                      </div>
                   </div>
                   <div className="space-y-6">
                      <div className="p-6 bg-brand-bg-soft/30 rounded-[2rem] border border-brand-bg-soft space-y-4">
                         <div className="text-[10px] font-black uppercase tracking-widest text-brand-charcoal">Upgrade Funnel</div>
                         <div className="flex justify-between items-center">
                            <span className="text-xs font-bold text-brand-secondary">Engine → Sprint</span>
                            <span className="text-sm font-black text-brand-primary">12.4%</span>
                         </div>
                         <div className="flex justify-between items-center">
                            <span className="text-xs font-bold text-brand-secondary">Sprint → Mastermind</span>
                            <span className="text-sm font-black text-brand-primary">8.7%</span>
                         </div>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        )}

        {activeTab === 'system' && (
          <div className="space-y-10 animate-in slide-in-from-bottom-4 duration-500">
             <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                <div className="lg:col-span-1 space-y-6">
                   <div className="bg-white p-8 rounded-[2rem] border border-brand-bg-soft shadow-sm space-y-6">
                      <h4 className="font-black text-brand-charcoal uppercase tracking-widest text-[10px]">Service Status</h4>
                      <div className="space-y-4">
                        {[
                          { name: 'Frontend', status: '✅ Running' },
                          { name: 'Backend API', status: '✅ Active' },
                          { name: 'Database', status: '✅ Connected' },
                          { name: 'Trend Engine', status: '⏰ Scheduled' },
                          { name: 'Email Svc', status: '✅ Active' }
                        ].map((svc, i) => (
                          <div key={i} className="flex justify-between items-center">
                             <span className="text-xs font-bold text-brand-secondary">{svc.name}</span>
                             <span className="text-[10px] font-black uppercase">{svc.status}</span>
                          </div>
                        ))}
                      </div>
                   </div>
                </div>

                <div className="lg:col-span-3 space-y-6">
                   <div className="bg-white rounded-[2.5rem] p-10 border border-brand-bg-soft shadow-sm relative overflow-hidden">
                      <div className="flex items-center space-x-3 mb-8">
                         <Terminal size={20} className="text-brand-primary" />
                         <h4 className="font-black text-brand-charcoal uppercase tracking-widest text-xs">Live System Logs</h4>
                      </div>
                      <div className="font-mono text-[11px] space-y-3 h-64 overflow-y-auto custom-scrollbar pr-4">
                         <p className="text-green-600">[0.0.0.0:3000] Server active - uptime 100%</p>
                         <p className="text-brand-secondary">[SYSTEM] Scrapers scheduled: 24h cycle (06:00 UTC)</p>
                         <p className="text-brand-secondary">[API] /api/trends/brief - 200 OK (0.4ms)</p>
                         <p className="text-brand-secondary">[API] /api/admin/stats - 200 OK (1.2ms)</p>
                         <p className="text-brand-primary">[AUTH] Admin login successful: Maya-Lead-Eng</p>
                         <p className="text-brand-secondary">[WEBHOOK] Stripe checkout.session.completed received - ID: cs_test_123</p>
                         <p className="text-brand-secondary">[ARIA] Analysis complete for user_88 - 4 hook ideas generated</p>
                         <p className="text-green-600">[EMAIL] Service handshake successful - ready for distribution</p>
                         <p className="text-brand-secondary">[DB] Synchronization with Turso successful - 32 rows updated</p>
                         <p className="text-brand-secondary">[SYSTEM] Health check ping: 2ms</p>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
