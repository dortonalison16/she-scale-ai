import { useState, useEffect } from 'react';
import { 
  Users, Zap, Target, CheckCircle2, 
  Clock, Activity, MessageSquare, ArrowUpRight,
  Sparkles, BrainCircuit
} from 'lucide-react';

const AccountabilityPods = () => {
  const [pod, setPod] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching pod data
    setTimeout(() => {
      setPod({
        id: 'pod-1',
        name: 'The Launch Velocity Pod',
        week: 2,
        sprint_day: 12,
        health_score: 0.92,
        members: [
          { 
            id: 'u1', 
            name: 'Maya Gupta', 
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maya', 
            industry: 'Tech',
            tasks: [
              { title: 'VSL Script Draft', status: 'Completed' },
              { title: 'Landing Page v1', status: 'In Progress' }
            ]
          },
          { 
            id: 'u6', 
            name: 'Chloe Richards', 
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Chloe', 
            industry: 'Design',
            tasks: [
              { title: 'Brand Identity Kit', status: 'Completed' },
              { title: 'Client Moodboards', status: 'Pending' }
            ]
          },
          { 
            id: 'u3', 
            name: 'Maria Lopez', 
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maria', 
            industry: 'Wellness',
            tasks: [
              { title: 'Lead Magnet PDF', status: 'In Progress' },
              { title: 'Email Sequence', status: 'Pending' }
            ]
          },
          { 
            id: 'u8', 
            name: 'Lily Wong', 
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lily', 
            industry: 'Education',
            tasks: [
              { title: 'Course Curriculum', status: 'Completed' },
              { title: 'Platform Setup', status: 'In Progress' }
            ]
          }
        ]
      });
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="animate-spin text-brand-primary"><Activity size={48} /></div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-20 animate-in fade-in duration-700">
      {/* Header & Health Section */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
        <div>
          <h1 className="text-4xl font-black text-brand-charcoal tracking-tight">Accountability <span className="text-brand-primary">Pod</span></h1>
          <p className="text-brand-secondary font-medium mt-2">Week {pod.week} • {pod.name}</p>
        </div>
        
        <div className="flex items-center space-x-6 bg-white p-4 rounded-3xl border border-brand-bg-soft shadow-lg">
          <div className="relative w-16 h-16">
            <svg className="w-full h-full" viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="16" fill="none" className="stroke-brand-bg-soft" strokeWidth="4"></circle>
              <circle cx="18" cy="18" r="16" fill="none" className="stroke-brand-primary" strokeWidth="4" strokeDasharray={`${pod.health_score * 100}, 100`} strokeLinecap="round" transform="rotate(-90 18 18)"></circle>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-brand-charcoal">
              {(pod.health_score * 100).toFixed(0)}%
            </div>
          </div>
          <div>
            <div className="text-[10px] font-black text-brand-primary uppercase tracking-[0.2em]">Pod Health Score</div>
            <div className="text-sm font-black text-brand-charcoal">Optimal Momentum</div>
          </div>
        </div>
      </div>

      {/* 28-Day Sprint Tracker */}
      <div className="bg-white p-10 rounded-[3rem] border border-brand-bg-soft shadow-xl space-y-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8">
           <Zap size={24} className="text-brand-primary animate-pulse" />
        </div>
        <div className="flex justify-between items-end">
          <div className="space-y-1">
            <h3 className="text-xl font-black text-brand-charcoal uppercase tracking-widest text-sm">28-Day Launch Sprint</h3>
            <p className="text-brand-secondary font-medium">Progressing through Phase 2: Building</p>
          </div>
          <div className="text-right">
             <div className="text-3xl font-black text-brand-charcoal tracking-tighter">Day {pod.sprint_day}/28</div>
             <div className="text-[10px] font-black text-brand-primary uppercase tracking-widest">Launch Day: July 6th</div>
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="h-4 bg-brand-bg-soft rounded-full overflow-hidden flex">
             <div className="h-full bg-brand-primary shadow-[0_0_15px_rgba(191,0,255,0.5)] rounded-full transition-all duration-1000" style={{ width: `${(pod.sprint_day / 28) * 100}%` }}></div>
          </div>
          <div className="grid grid-cols-4 gap-2">
             {['Foundation', 'Building', 'Hardening', 'Launch'].map((phase, i) => (
               <div key={phase} className="text-center">
                 <div className={`text-[10px] font-black uppercase tracking-widest ${Math.floor(pod.sprint_day / 7) >= i ? 'text-brand-primary' : 'text-brand-secondary/40'}`}>{phase}</div>
               </div>
             ))}
          </div>
        </div>
      </div>

      {/* Member Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {pod.members.map((member: any) => (
          <div key={member.id} className="bg-white p-8 rounded-[2.5rem] border border-brand-bg-soft shadow-sm space-y-6 group hover:border-brand-primary/20 transition-all">
             <div className="flex flex-col items-center text-center space-y-3">
                <div className="relative">
                  <img src={member.avatar} className="w-20 h-24 rounded-2xl border-2 border-brand-primary shadow-lg shadow-brand-primary/10 object-cover" alt={member.name} />
                  <div className="absolute -bottom-2 -right-2 bg-green-500 w-4 h-4 rounded-full border-4 border-white"></div>
                </div>
                <div>
                   <h4 className="font-black text-brand-charcoal">{member.name}</h4>
                   <p className="text-[10px] font-bold text-brand-secondary uppercase tracking-widest">{member.industry}</p>
                </div>
             </div>

             <div className="space-y-4">
                <div className="text-[9px] font-black text-brand-secondary uppercase tracking-[0.2em] border-b border-brand-bg-soft pb-2">Active Deliverables</div>
                <ul className="space-y-3">
                   {member.tasks.map((task: any, i: number) => (
                     <li key={i} className="flex items-start space-x-3">
                        {task.status === 'Completed' ? (
                          <CheckCircle2 size={14} className="text-green-500 flex-shrink-0 mt-0.5" />
                        ) : (
                          <Clock size={14} className="text-brand-primary flex-shrink-0 mt-0.5" />
                        )}
                        <div>
                           <p className={`text-[11px] font-bold leading-tight ${task.status === 'Completed' ? 'text-brand-secondary line-through' : 'text-brand-charcoal'}`}>{task.title}</p>
                           <p className="text-[8px] font-black uppercase text-brand-secondary/60 mt-0.5">{task.status}</p>
                        </div>
                     </li>
                   ))}
                </ul>
             </div>

             <button className="w-full py-3 bg-brand-bg-soft/50 hover:bg-brand-primary/10 hover:text-brand-primary rounded-xl text-[10px] font-black uppercase tracking-widest transition-all">
                Nudge Member
             </button>
          </div>
        ))}
      </div>

      {/* Pod Action Sidebar Integration Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         <div className="lg:col-span-2 bg-brand-charcoal p-10 rounded-[3rem] text-white space-y-8 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/10 blur-3xl"></div>
            <div className="flex items-center space-x-3">
               <BrainCircuit className="text-brand-primary" size={24} />
               <h3 className="font-black uppercase tracking-widest text-sm text-brand-primary">Aria Pod Intelligence</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="space-y-6">
                  <div className="space-y-2">
                     <div className="text-[10px] font-black text-brand-primary uppercase tracking-widest">Pod Momentum Alert</div>
                     <p className="text-sm font-medium leading-relaxed italic text-white/90">
                        "Your pod is currently in the top 5th percentile for task completion this week. Sarah (Coach) has noted your 'Niche Validation' frameworks as exceptional."
                     </p>
                  </div>
                  <button className="flex items-center space-x-2 bg-white/10 hover:bg-white/20 px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all">
                     <MessageSquare size={16} />
                     <span>Join Group Chat</span>
                  </button>
               </div>
               <div className="bg-white/5 border border-white/10 p-6 rounded-3xl space-y-4">
                  <div className="text-[10px] font-black text-white/40 uppercase tracking-widest">Next Milestone Deep Dive</div>
                  <div className="space-y-1">
                     <h4 className="text-lg font-black italic">"The Irresistible Offer"</h4>
                     <p className="text-xs text-white/60 font-medium">Masterclass with Maya Gupta</p>
                  </div>
                  <div className="flex items-center space-x-2 text-brand-primary">
                     <Clock size={14} />
                     <span className="text-[10px] font-black uppercase">Tomorrow @ 11AM EST</span>
                  </div>
               </div>
            </div>
         </div>

         <div className="bg-white p-10 rounded-[3rem] border border-brand-bg-soft shadow-sm space-y-6">
            <h3 className="font-black uppercase tracking-widest text-sm text-brand-charcoal">Quick Resources</h3>
            <div className="space-y-4">
               {[
                 { title: '28-Day Curriculum', icon: Target },
                 { title: 'Pod Guidelines', icon: Users },
                 { title: 'Resource Library', icon: Sparkles },
                 { title: 'Submit Audit', icon: ArrowUpRight }
               ].map((item, i) => (
                 <button key={i} className="w-full flex items-center justify-between p-4 bg-brand-bg-soft/20 hover:bg-brand-bg-soft/50 rounded-2xl transition-all group">
                    <div className="flex items-center space-x-3">
                       <item.icon size={18} className="text-brand-primary" />
                       <span className="text-sm font-bold text-brand-charcoal">{item.title}</span>
                    </div>
                    <ArrowUpRight size={14} className="text-brand-secondary opacity-0 group-hover:opacity-100 transition-all" />
                 </button>
               ))}
            </div>
         </div>
      </div>
    </div>
  );
};

export default AccountabilityPods;
