import { useState } from 'react';
import { 
  Shield, Users, TrendingUp, Landmark, 
  ChevronRight, Zap, Target,
  FileText, Briefcase, DollarSign, Rocket
} from 'lucide-react';

const ScalingRoadmap = () => {
  const [activePhase, setActiveTab] = useState(0);

  const roadmap = [
    {
      quarter: 'Q1',
      phase: 'Infrastructure & Operations',
      description: 'Systemizing the founder out of daily operations.',
      color: 'bg-brand-primary',
      milestones: [
        { title: 'Task Audit & Delegation', icon: Target, month: 1 },
        { title: 'SOP Library (Top 20)', icon: FileText, month: 2 },
        { title: 'First Senior Hire', icon: Briefcase, month: 3 }
      ]
    },
    {
      quarter: 'Q2',
      phase: 'Advanced Traffic & Funnels',
      description: 'Building predictable and scalable acquisition.',
      color: 'bg-brand-secondary',
      milestones: [
        { title: 'Multi-Channel Attribution', icon: TrendingUp, month: 4 },
        { title: 'Paid Media Launch', icon: Zap, month: 5 },
        { title: 'Recurring Revenue Model', icon: Landmark, month: 6 }
      ]
    },
    {
      quarter: 'Q3',
      phase: 'The A-Team & Culture',
      description: 'Scaling the team and high-performance culture.',
      color: 'bg-brand-charcoal',
      milestones: [
        { title: 'Executive Transition', icon: Shield, month: 7 },
        { title: 'Performance Systems', icon: Users, month: 8 },
        { title: 'Department Lead Hiring', icon: Briefcase, month: 9 }
      ]
    },
    {
      quarter: 'Q4',
      phase: 'Exit Strategy & Valuation',
      description: 'Maximizing business value for the final chapter.',
      color: 'bg-brand-slate',
      milestones: [
        { title: 'Valuation Audit', icon: DollarSign, month: 10 },
        { title: 'Exit Readiness Score (8+)', icon: Target, month: 11 },
        { title: 'Strategic Decision Point', icon: Rocket, month: 12 }
      ]
    }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-20 animate-in fade-in duration-1000">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-black text-brand-charcoal tracking-tight">12-Month <span className="text-brand-primary border-b-8 border-brand-primary/10">Scaling Roadmap</span></h1>
        <p className="text-brand-secondary font-medium text-lg max-w-2xl mx-auto">Your elite path from Operator to CEO. Quarterly milestones designed for exponential growth.</p>
      </div>

      {/* Horizontal Roadmap Visualization */}
      <div className="bg-white p-12 rounded-[4rem] border border-brand-bg-soft shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-brand-bg-soft/30 mt-[7.5rem]"></div>
        
        <div className="grid grid-cols-4 gap-4 relative z-10">
          {roadmap.map((phase, idx) => (
            <div key={idx} className="space-y-8 cursor-pointer group" onClick={() => setActiveTab(idx)}>
              <div className="flex flex-col items-center space-y-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center border-4 border-white shadow-xl transition-all duration-500 ${activePhase === idx ? 'bg-brand-primary scale-125 shadow-brand-primary/40' : 'bg-brand-bg-soft group-hover:bg-brand-primary/20'}`}>
                   <div className={`w-3 h-3 rounded-full bg-white ${activePhase === idx ? 'animate-ping' : ''}`}></div>
                </div>
                <div className="text-center">
                  <div className={`text-xs font-black uppercase tracking-[0.3em] mb-1 ${activePhase === idx ? 'text-brand-primary' : 'text-brand-secondary'}`}>{phase.quarter}</div>
                  <div className={`text-sm font-black transition-colors ${activePhase === idx ? 'text-brand-charcoal' : 'text-brand-secondary/40'}`}>{phase.phase}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Phase Deep Dive */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         <div className="lg:col-span-2 space-y-8">
            <div className="bg-brand-charcoal p-12 rounded-[3.5rem] text-white space-y-6 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-12 text-brand-primary/10 opacity-20">
                  <span className="text-[12rem] font-black leading-none">{roadmap[activePhase].quarter}</span>
               </div>
               <div className="relative z-10 space-y-4">
                  <div className="bg-brand-primary/20 text-brand-primary px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em] w-fit">Current Focus</div>
                  <h2 className="text-4xl font-black">{roadmap[activePhase].phase}</h2>
                  <p className="text-lg text-white/70 font-medium max-w-xl">{roadmap[activePhase].description}</p>
               </div>
               <div className="relative z-10 pt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                  {roadmap[activePhase].milestones.map((m, i) => (
                    <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-3xl space-y-4 group hover:bg-white/10 transition-all">
                       <div className="w-12 h-12 bg-brand-primary/20 rounded-2xl flex items-center justify-center text-brand-primary">
                          <m.icon size={24} />
                       </div>
                       <div>
                          <div className="text-[9px] font-black text-white/40 uppercase tracking-widest">Month {m.month}</div>
                          <div className="text-sm font-bold text-white group-hover:text-brand-primary transition-colors">{m.title}</div>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
         </div>

         <div className="space-y-8">
            <div className="bg-white p-10 rounded-[3rem] border border-brand-bg-soft shadow-xl space-y-6">
               <h3 className="font-black uppercase tracking-widest text-sm text-brand-charcoal">Mastermind Progress</h3>
               <div className="space-y-6">
                  <div className="space-y-2">
                     <div className="flex justify-between text-xs font-bold">
                        <span className="text-brand-secondary">Curriculum Completion</span>
                        <span className="text-brand-primary">35%</span>
                     </div>
                     <div className="h-2 bg-brand-bg-soft rounded-full overflow-hidden">
                        <div className="h-full bg-brand-primary w-[35%]"></div>
                     </div>
                  </div>
                  <div className="p-6 bg-brand-bg-soft/30 rounded-2xl border border-brand-bg-soft">
                     <h4 className="text-xs font-black uppercase text-brand-secondary tracking-widest mb-3">Next Key Milestone</h4>
                     <p className="text-sm font-bold text-brand-charcoal">Hiring your first Operations Manager.</p>
                     <button className="mt-4 flex items-center space-x-2 text-brand-primary text-xs font-black uppercase tracking-widest hover:translate-x-2 transition-all">
                        <span>Open Checklist</span>
                        <ChevronRight size={14} />
                     </button>
                  </div>
               </div>
            </div>

            <div className="bg-gradient-to-br from-brand-primary to-purple-600 p-8 rounded-[3rem] text-white space-y-4 shadow-xl shadow-brand-primary/20">
               <div className="flex items-center space-x-3">
                  <Target size={20} />
                  <span className="text-xs font-black uppercase tracking-widest">Exit Goal</span>
               </div>
               <div className="text-3xl font-black tracking-tight">$3.5M - $5M</div>
               <p className="text-white/70 text-sm font-medium leading-relaxed italic">"Projected valuation based on current recurring revenue and growth trajectory."</p>
               <button className="w-full py-4 bg-white text-brand-primary rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-brand-bg-soft transition-all">
                  Run New Valuation
               </button>
            </div>
         </div>
      </div>
    </div>
  );
};

export default ScalingRoadmap;
