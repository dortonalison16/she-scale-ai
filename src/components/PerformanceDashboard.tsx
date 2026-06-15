import { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, TrendingDown, Users, Clock, AlertCircle, Target } from 'lucide-react';

interface Stats {
  mrr: number;
  burn: number;
  profit_margin: string;
  leads: number;
  active_customers: number;
  churn_rate: string;
}

const PerformanceDashboard = ({ user }: { user: any }) => {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [globalView, setGlobalView] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch('/api/operations/stats', {
      headers: {
        'x-user-id': user?.id || 'u1',
        'x-user-role': user?.role || 'Owner',
        'x-global-view': globalView ? 'true' : 'false'
      }
    })
      .then(res => res.json())
      .then(data => {
        setStats(data);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, [user, globalView]);

  if (loading && !stats) return <div className="p-8 text-center text-brand-secondary animate-pulse font-black uppercase tracking-widest text-xs">Decrypting Performance Intel...</div>;

  const isPrivileged = user?.role === 'Owner' || user?.role === 'Admin';

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
         <div className="space-y-1">
            <h3 className="text-xl font-black text-brand-charcoal uppercase tracking-tighter">Business <span className="text-brand-primary">Performance</span></h3>
            <p className="text-[10px] text-brand-secondary font-black uppercase tracking-[0.2em]">{globalView ? 'Global Ecosystem View' : 'Personal Trajectory'}</p>
         </div>
         {isPrivileged && (
            <button 
              onClick={() => setGlobalView(!globalView)}
              className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all border ${globalView ? 'bg-brand-primary text-white border-brand-primary' : 'bg-white text-brand-secondary border-brand-bg-soft'}`}
            >
               {globalView ? 'Switch to Personal' : 'Switch to Global'}
            </button>
         )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-brand-bg-soft shadow-sm space-y-4">
          <div className="flex justify-between items-start">
             <p className="text-[10px] font-black text-brand-secondary uppercase tracking-[0.2em]">Monthly Revenue</p>
             <div className="p-2 bg-brand-primary/10 rounded-lg text-brand-primary"><TrendingUp size={14} /></div>
          </div>
          <div>
             <p className="text-3xl font-black text-brand-charcoal tracking-tighter">${stats?.mrr.toLocaleString()}</p>
             <div className="flex items-center mt-1 text-green-500 text-[10px] font-black uppercase tracking-widest">
               +12.4% vs last month
             </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-brand-bg-soft shadow-sm space-y-4">
          <div className="flex justify-between items-start">
             <p className="text-[10px] font-black text-brand-secondary uppercase tracking-[0.2em]">Active Customers</p>
             <div className="p-2 bg-purple-500/10 rounded-lg text-purple-600"><Users size={14} /></div>
          </div>
          <div>
             <p className="text-3xl font-black text-brand-charcoal tracking-tighter">{stats?.active_customers}</p>
             <div className="flex items-center mt-1 text-brand-primary text-[10px] font-black uppercase tracking-widest">
               Target: 200
             </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-brand-bg-soft shadow-sm space-y-4">
          <div className="flex justify-between items-start">
             <p className="text-[10px] font-black text-brand-secondary uppercase tracking-[0.2em]">Captured Leads</p>
             <div className="p-2 bg-blue-500/10 rounded-lg text-blue-600"><Target size={14} /></div>
          </div>
          <div>
             <p className="text-3xl font-black text-brand-charcoal tracking-tighter">{stats?.leads}</p>
             <div className="flex items-center mt-1 text-green-500 text-[10px] font-black uppercase tracking-widest">
               +28 New this week
             </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-brand-bg-soft shadow-sm space-y-4">
          <div className="flex justify-between items-start">
             <p className="text-[10px] font-black text-brand-secondary uppercase tracking-[0.2em]">Churn Rate</p>
             <div className="p-2 bg-red-500/10 rounded-lg text-red-600"><TrendingDown size={14} /></div>
          </div>
          <div>
             <p className="text-3xl font-black text-brand-charcoal tracking-tighter">{stats?.churn_rate}%</p>
             <div className="flex items-center mt-1 text-green-500 text-[10px] font-black uppercase tracking-widest">
               -0.5% healthy
             </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-brand-bg-soft shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-black text-brand-charcoal uppercase tracking-widest text-xs flex items-center">
              <BarChart3 size={18} className="text-brand-primary mr-3" />
              Revenue Growth Engine
            </h3>
            <select className="text-[10px] font-black uppercase tracking-widest bg-brand-bg-soft/50 border-none rounded-lg px-3 py-2 outline-none">
              <option>Last 6 Months</option>
              <option>Last 12 Months</option>
            </select>
          </div>
          <div className="h-64 flex items-end gap-4 px-4 pb-4 border-b border-brand-bg-soft">
            {[45, 60, 48, 75, 90, 82].map((h, i) => (
              <div key={i} className="flex-1 flex flex-col gap-1 items-center group cursor-help">
                <div className="w-full bg-brand-bg-soft/30 rounded-t-xl relative h-full flex items-end overflow-hidden">
                   <div className="w-full bg-brand-primary/20 absolute bottom-0" style={{ height: `${h-20}%` }}></div>
                   <div className="w-full bg-brand-primary absolute bottom-0 transition-all group-hover:brightness-110" style={{ height: `${h}%` }}></div>
                   <div className="absolute top-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-brand-charcoal text-white text-[9px] px-1.5 py-0.5 rounded font-black">$2k</div>
                </div>
                <span className="text-[9px] font-black text-brand-secondary mt-3 uppercase tracking-tighter">{['JAN','FEB','MAR','APR','MAY','JUN'][i]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-brand-bg-soft shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h4 className="font-black text-brand-charcoal uppercase tracking-widest text-xs flex items-center">
                <Clock size={16} className="text-brand-primary mr-3" />
                Resource Allocation
              </h4>
              <span className="text-[9px] font-black bg-brand-primary/10 text-brand-primary px-3 py-1.5 rounded-full uppercase tracking-widest">Efficiency: 92%</span>
            </div>
            <div className="space-y-6">
              {[
                { label: 'Product Development', val: 45, color: 'bg-brand-primary' },
                { label: 'Marketing & Sales', val: 30, color: 'bg-brand-purple' },
                { label: 'Admin & Ops', val: 25, color: 'bg-brand-secondary' }
              ].map((item, i) => (
                <div key={i}>
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest mb-2">
                    <span className="text-brand-charcoal">{item.label}</span>
                    <span className="text-brand-secondary">{item.val}%</span>
                  </div>
                  <div className="w-full h-2 bg-brand-bg-soft rounded-full overflow-hidden">
                    <div className={`h-full ${item.color} transition-all duration-1000`} style={{ width: `${item.val}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-brand-primary/5 border border-brand-primary/10 p-8 rounded-3xl relative overflow-hidden group">
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-brand-primary/10 rounded-full blur-2xl group-hover:bg-brand-primary/20 transition-all"></div>
            <h4 className="font-black text-xs text-brand-primary uppercase tracking-widest flex items-center mb-4">
              <AlertCircle size={16} className="mr-3" />
              Aria Scaling Logic
            </h4>
            <p className="text-sm text-brand-charcoal/80 leading-relaxed font-medium">
              Your profit margin increased by <span className="font-bold text-brand-primary">2.1%</span> this month. 
              However, churn in the <span className="font-bold">Engine</span> tier is rising. 
              I've queued a re-engagement sequence for 12 at-risk members.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerformanceDashboard;
