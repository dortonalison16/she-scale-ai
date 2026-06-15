import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Rocket, MessageSquare, LayoutDashboard, BarChart3, Menu, X, ArrowRight, CheckCircle, Play, ShieldCheck, Sparkles, Target, Quote, TrendingUp } from 'lucide-react';
import { trackEvent } from '../utils/analytics';

const LandingPage: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCohortModalOpen, setIsCohortModalOpen] = useState(false);
  const [selectedCohort, setSelectedCohort] = useState<string | null>(null);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const ref = params.get('ref');
    if (ref) {
      localStorage.setItem('shescale_ref', ref);
      console.log(`[AFFILIATE] Captured referral code: ${ref}`);
    }
  }, []);

  const cohorts = [
    { id: 'july-6', date: 'July 6th, 2026', spots: 4 },
    { id: 'july-20', date: 'July 20th, 2026', spots: 12 },
    { id: 'august-3', date: 'August 3rd, 2026', spots: 20 },
  ];

  const handleSprintJoin = () => {
    const ref = localStorage.getItem('shescale_ref');
    if (!selectedCohort) {
      setIsCohortModalOpen(true);
    } else {
      trackEvent('InitiateCheckout', { cohort: selectedCohort, tier: 'Sprint', referrer: ref });
      // High-ticket Stripe link from earlier instructions
      window.location.href = "https://buy.stripe.com/00w3cveZT87dgIRaOSdAk04";
    }
  };

  const features = [
    {
      title: "AI Website Generator",
      description: "Tell us your vision, and we'll build and deploy the site for you.",
      icon: <Rocket className="text-brand-primary" size={24} />
    },
    {
      title: "Aria: Your AI Coach",
      description: "24/7 strategic advice, competitor analysis, and growth hacks.",
      icon: <MessageSquare className="text-brand-primary" size={24} />
    },
    {
      title: "Growth Dashboard",
      description: "Manage finances, track KPIs, and optimize your operations.",
      icon: <LayoutDashboard className="text-brand-primary" size={24} />
    },
    {
      title: "Launch Accelerator",
      description: "A 4-week sprint to take you from idea to first sale.",
      icon: <BarChart3 className="text-brand-primary" size={24} />
    }
  ];

  return (
    <div className="min-h-screen bg-white font-inter text-slate-900 overflow-x-hidden">
      {/* Navigation Bar */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img src="/logo.png" alt="SheScale AI" className="h-12 w-12" />
            <span className="text-2xl font-black tracking-tighter text-slate-900">SheScale <span className="text-brand-primary">AI</span></span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-10 font-bold text-slate-400">
            <a href="#features" className="hover:text-slate-900 transition-colors text-sm uppercase tracking-widest">Platform</a>
            <a href="#pricing" className="hover:text-slate-900 transition-colors text-sm uppercase tracking-widest">Pricing</a>
            <a href="#" className="hover:text-slate-900 transition-colors text-sm uppercase tracking-widest">Elite Hub</a>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <a href="/dashboard" className="font-bold text-slate-600 hover:text-slate-900 transition-colors text-sm">Member Login</a>
            <button 
              onClick={handleSprintJoin}
              className="bg-brand-primary hover:shadow-[0_0_20px_rgba(191,0,255,0.4)] text-white font-black py-4 px-10 rounded-2xl transition-all duration-300 transform active:scale-95 text-xs uppercase tracking-widest"
            >
              Start Your Sprint
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 text-white">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Hero Section (Studio Dark) */}
      <section className="relative pt-48 pb-32 px-6 max-w-7xl mx-auto overflow-hidden">
        <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-brand-primary/10 blur-[150px] -z-10"></div>
        <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] bg-purple-600/10 blur-[120px] -z-10"></div>

        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-10">
            <div className="inline-flex items-center space-x-3 bg-brand-primary/10 border border-brand-primary/20 px-5 py-2.5 rounded-full">
              <Sparkles size={16} className="text-brand-primary animate-pulse" />
              <span className="text-brand-primary text-xs font-black uppercase tracking-[0.2em]">New: July Cohort Open</span>
            </div>
            
            <h1 className="text-7xl md:text-8xl font-black leading-[0.9] tracking-tight text-slate-900">
              Build your <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-purple-600">Empire.</span> <br/>
              In 4 weeks.
            </h1>
            
            <p className="text-xl text-slate-500 leading-relaxed max-w-lg font-medium">
              Stop guessing. Start scaling. We build your digital product, sales page, and operations backend in a high-intensity AI-powered sprint.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <button 
                onClick={handleSprintJoin}
                className="w-full sm:w-auto bg-brand-primary hover:shadow-[0_0_30px_rgba(191,0,255,0.5)] text-white font-black py-6 px-12 rounded-[2rem] transition-all duration-500 transform hover:scale-[1.02] active:scale-95 text-lg shadow-2xl shadow-brand-primary/20"
              >
                Join Elite Sprint — $2,997
              </button>
            </div>

            <div className="pt-8 flex items-center space-x-8 text-slate-200">
               <div className="flex flex-col">
                  <span className="text-slate-400 font-black text-2xl tracking-tighter">200+</span>
                  <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400">Founders Launched</span>
               </div>
               <div className="w-px h-10 bg-slate-100"></div>
               <div className="flex flex-col">
                  <span className="text-slate-400 font-black text-2xl tracking-tighter">14 Days</span>
                  <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400">Avg. Time to Revenue</span>
               </div>
            </div>
          </div>
          
          <div className="relative group">
             <div className="absolute inset-0 bg-brand-primary/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
             <div className="relative z-10 bg-slate-50 border border-slate-100 p-4 rounded-[3rem] shadow-2xl overflow-hidden">
                <img src="/landing_hero.png" alt="SheScale AI Platform" className="w-full rounded-[2rem]" />
                <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white to-transparent"></div>
             </div>
             {/* Floating Achievement Badge */}
             <div className="absolute -bottom-10 -right-10 bg-white p-6 rounded-3xl shadow-2xl animate-bounce-slow z-20 border border-slate-100">
                <div className="flex items-center space-x-4">
                   <div className="p-3 bg-brand-primary/10 rounded-2xl text-brand-primary">
                      <ShieldCheck size={32} />
                   </div>
                   <div>
                      <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Elite Status</p>
                      <p className="text-lg font-black text-slate-900">Certified Partner</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-32 bg-slate-50 border-y border-slate-100 px-6">
        <div className="max-w-7xl mx-auto text-center space-y-24">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-5xl font-black tracking-tight leading-tight text-slate-900">The Frictionless Path to <span className="text-brand-primary">High-Ticket.</span></h2>
            <p className="text-lg text-slate-500 font-medium">We've automated the tech, the copy, and the strategy. All you bring is your expertise.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-10 text-left">
            {[
              { title: "Product Architect", desc: "Aria reverse-engineers your niche and builds your high-value digital offer in minutes." },
              { title: "Psych-Sales Engine", desc: "Deploy landing pages rooted in Cialdini's principles of persuasion and conversion." },
              { title: "Elite Community", desc: "Scale alongside 7-figure founders in our gated Mastermind ecosystem." }
            ].map((pillar, idx) => (
              <div key={idx} className="bg-white p-12 rounded-[2.5rem] border border-slate-100 hover:border-brand-primary/30 transition-all group relative overflow-hidden shadow-sm">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 blur-2xl group-hover:bg-brand-primary/10 transition-all"></div>
                <div className="text-4xl font-black text-slate-100 mb-8 tracking-tighter">0{idx + 1}</div>
                <h3 className="text-2xl font-black mb-4 text-slate-900">{pillar.title}</h3>
                <p className="text-slate-500 leading-relaxed font-medium">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof / Case Study Teaser */}
      <section className="py-32 px-6 bg-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-96 h-96 bg-brand-primary/5 blur-[120px] -z-10"></div>
        <div className="max-w-7xl mx-auto">
          <div className="bg-slate-900 rounded-[4rem] p-12 md:p-20 relative overflow-hidden flex flex-col lg:flex-row items-center gap-16">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-primary/20 blur-[150px]"></div>
            
            <div className="lg:w-1/2 space-y-8 relative z-10 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 bg-brand-primary/20 border border-brand-primary/30 px-4 py-2 rounded-full">
                <TrendingUp size={14} className="text-brand-primary" />
                <span className="text-brand-primary text-[10px] font-black uppercase tracking-widest">Real Results: Case Study</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
                From "Getting Ready" to <span className="text-brand-primary">$2,847</span> in 28 Days.
              </h2>
              <div className="space-y-6">
                <Quote size={40} className="text-brand-primary/40 mx-auto lg:mx-0" />
                <p className="text-xl text-white/80 font-medium italic leading-relaxed">
                  "I spent 8 months spinning my wheels. SheScale gave me the system to finally hit publish. My first week revenue was $2,847."
                </p>
                <div className="flex items-center justify-center lg:justify-start space-x-4">
                  <div className="h-12 w-12 rounded-full bg-slate-800 border border-white/10 overflow-hidden">
                    <img src="/aria_avatar.png" alt="Sarah J." className="h-full w-full object-cover grayscale" />
                  </div>
                  <div className="text-left">
                    <p className="text-white font-black text-sm uppercase tracking-widest">Sarah J.</p>
                    <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Pricing Playbook Creator</p>
                  </div>
                </div>
              </div>
              <div className="pt-6">
                <Link 
                  to="/case-studies/sarah" 
                  onClick={() => trackEvent('ViewContent', { content_name: 'Sarah Case Study Teaser' })}
                  className="inline-flex items-center space-x-3 bg-white text-slate-900 font-black py-5 px-10 rounded-2xl hover:bg-brand-primary hover:text-white transition-all group"
                >
                  <span>Read Sarah's Full Story</span>
                  <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                </Link>
              </div>
            </div>

            <div className="lg:w-1/2 relative">
               <div className="bg-white/5 backdrop-blur-2xl border border-white/10 p-4 rounded-[3rem] shadow-2xl relative z-10">
                 <div className="bg-white rounded-[2rem] p-8 space-y-6">
                    <div className="flex items-center justify-between">
                       <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Launch Timeline</span>
                       <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest">Success</span>
                    </div>
                    <div className="space-y-4">
                       {[
                         { d: "Day 1", t: "Niche Validated", s: "Completed" },
                         { d: "Day 14", t: "Product Built", s: "Completed" },
                         { d: "Day 21", t: "Sales Page Live", s: "Completed" },
                         { d: "Day 28", t: "$2,847 Revenue", s: "Milestone" },
                       ].map((step, idx) => (
                         <div key={idx} className="flex items-center justify-between border-b border-slate-50 pb-4 last:border-0 last:pb-0">
                           <div>
                             <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{step.d}</p>
                             <p className="text-sm font-black text-slate-900">{step.t}</p>
                           </div>
                           <div className="flex items-center space-x-2">
                             <CheckCircle size={14} className={step.s === 'Milestone' ? 'text-brand-primary' : 'text-green-500'} />
                             <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{step.s}</span>
                           </div>
                         </div>
                       ))}
                    </div>
                 </div>
               </div>
               {/* Decorative Element */}
               <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-brand-primary rounded-full blur-[80px] opacity-50"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-32 items-center">
           <div className="space-y-12">
              <h2 className="text-5xl font-black tracking-tight text-slate-900">The Platform Build <br/>for Speed.</h2>
              <div className="grid sm:grid-cols-2 gap-10">
                {features.map((f, idx) => (
                  <div key={idx} className="space-y-4 group">
                    <div className="p-4 bg-slate-50 border border-slate-100 w-fit rounded-2xl group-hover:bg-brand-primary/10 group-hover:border-brand-primary/30 transition-all">{f.icon}</div>
                    <h4 className="text-xl font-bold tracking-tight text-slate-900">{f.title}</h4>
                    <p className="text-sm text-slate-500 leading-relaxed font-medium">{f.description}</p>
                  </div>
                ))}
              </div>
           </div>
           
           {/* Aria Sidebar Mockup UI */}
           <div className="bg-slate-50 border border-slate-100 rounded-[3rem] p-10 relative overflow-hidden group shadow-xl">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/10 blur-[100px]"></div>
              <div className="relative z-10 space-y-8">
                <div className="flex items-center space-x-5">
                  <div className="relative">
                     <img src="/aria_avatar.png" alt="Aria AI" className="w-20 h-20 rounded-full border-2 border-brand-primary p-1 shadow-[0_0_15px_rgba(191,0,255,0.4)]" />
                     <div className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-slate-50"></div>
                  </div>
                  <div>
                    <h5 className="text-2xl font-black tracking-tight text-slate-900">Aria Intelligence</h5>
                    <p className="text-brand-primary text-xs font-black uppercase tracking-widest">Active Analysis Session</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                   <div className="bg-white border border-slate-100 p-6 rounded-3xl space-y-2">
                      <div className="flex items-center space-x-2 text-[10px] font-black uppercase text-brand-primary tracking-widest">
                         <Target size={12} />
                         <span>Market Gap Detected</span>
                      </div>
                      <p className="text-sm text-slate-600 font-medium">Competitor "ProfitForge" lacks a 1:1 consultation module. This is your leverage point.</p>
                   </div>
                   <div className="bg-brand-primary/5 border border-brand-primary/10 p-6 rounded-3xl space-y-2">
                      <div className="flex items-center space-x-2 text-[10px] font-black uppercase text-brand-primary tracking-widest">
                         <Sparkles size={12} />
                         <span>Aria Strategy</span>
                      </div>
                      <p className="text-sm text-slate-700 font-medium">Recommended: Update Hero Headline to focus on "Custom Implementation" over "Templates".</p>
                   </div>
                </div>
                
                <button className="w-full py-5 bg-slate-900 text-white font-black rounded-2xl hover:bg-slate-800 transition-all text-xs uppercase tracking-widest active:scale-95 shadow-xl">Activate Growth Scan</button>
              </div>
           </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-32 bg-white px-6 relative">
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-primary/5 blur-[200px] pointer-events-none"></div>
         <div className="max-w-7xl mx-auto space-y-24 relative z-10">
            <div className="text-center space-y-6">
              <h2 className="text-6xl font-black tracking-tight text-slate-900">Investment Options.</h2>
              <p className="text-xl text-slate-500 font-medium">From entry-level building to high-ticket scaling.</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-10">
              {/* Engine Tier */}
              <div className="bg-slate-50 border border-slate-100 rounded-[3rem] p-12 space-y-10 flex flex-col hover:bg-slate-100 transition-all">
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold uppercase tracking-widest text-slate-400">The Engine</h3>
                    <div className="flex items-baseline">
                      <span className="text-5xl font-black text-slate-900">$97</span>
                      <span className="text-slate-400 ml-2 font-bold">/mo</span>
                    </div>
                    <p className="text-slate-500 font-medium leading-relaxed">Perfect for founders who need the tools and community to build at their own pace.</p>
                  </div>
                  
                  <ul className="space-y-5 flex-1">
                    {["AI Website Generator", "Aria AI Coach Access", "Ops Growth Dashboard", "Native Community Feed"].map((f, i) => (
                      <li key={i} className="flex items-center space-x-3 text-sm font-medium text-slate-600">
                        <CheckCircle className="text-brand-primary" size={18} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <button 
                    onClick={() => {
                      const ref = localStorage.getItem('shescale_ref');
                      trackEvent('InitiateCheckout', { tier: 'Engine', referrer: ref });
                      window.location.href = "https://buy.stripe.com/bJe4gz2d7739gIR2imdAk06";
                    }}
                    className="w-full py-5 rounded-2xl font-black text-xs uppercase tracking-widest border border-slate-200 hover:bg-white transition-all active:scale-95 text-slate-900"
                  >
                    Join the Engine
                  </button>
              </div>

              {/* Elite Sprint (Primary Offer) */}
              <div className="relative bg-slate-900 border-2 border-brand-primary rounded-[3rem] p-12 space-y-10 flex flex-col scale-105 z-20 shadow-2xl overflow-hidden">
                  <div className="absolute top-0 right-0 bg-brand-primary text-white px-8 py-2 rounded-bl-3xl text-[10px] font-black uppercase tracking-widest">Most Accelerated</div>
                  
                  <div className="space-y-4">
                    <h3 className="text-xl font-black uppercase tracking-widest text-brand-primary">Elite AI Sprint</h3>
                    <div className="flex items-baseline text-white">
                      <span className="text-6xl font-black">$2,997</span>
                      <span className="text-white/40 ml-2 font-bold">One-time</span>
                    </div>
                    <p className="text-white/80 font-bold leading-relaxed italic">Our highest success-rate cohort.</p>
                  </div>
                  
                  <ul className="space-y-5 flex-1">
                    {["Everything in The Engine", "Private Slack Cohort Access", "Weekly 1:1 Strategic Calls", "Product Forge Wizard", "Logo Lab Pro", "Guaranteed 4-Week Launch"].map((f, i) => (
                      <li key={i} className="flex items-center space-x-3 text-sm font-black text-white">
                        <CheckCircle className="text-brand-primary" size={20} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <button 
                    onClick={handleSprintJoin}
                    className="w-full py-6 bg-brand-primary text-white rounded-[2rem] font-black text-sm uppercase tracking-[0.2em] shadow-2xl shadow-brand-primary/40 hover:scale-[1.02] transition-all active:scale-95"
                  >
                    Start Elite Sprint
                  </button>
              </div>

              {/* Mastermind Tier */}
              <div className="bg-slate-50 border border-slate-100 rounded-[3rem] p-12 space-y-10 flex flex-col hover:bg-slate-100 transition-all opacity-60">
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold uppercase tracking-widest text-slate-400">Scale Mastermind</h3>
                    <div className="flex flex-col">
                      <div className="flex items-baseline text-slate-900">
                        <span className="text-5xl font-black">$1,500</span>
                        <span className="text-slate-400 ml-2 font-bold">/mo</span>
                      </div>
                      <p className="text-xs font-bold text-slate-400 mt-1">or $16,000 Paid In Full</p>
                      <p className="text-[10px] text-brand-primary font-black uppercase tracking-widest mt-2">12-Month Commitment Required</p>
                    </div>
                    <p className="text-slate-500 font-medium leading-relaxed">The high-level intensive for scaling founders generating $10k+/mo.</p>
                  </div>
                  
                  <ul className="space-y-5 flex-1">
                    {["Gated Scale Feed Access", "Quarterly In-Person Retreats", "Custom Operations Building", "Advanced Hiring Support", "Dedicated Concierge AI"].map((f, i) => (
                      <li key={i} className="flex items-center space-x-3 text-sm font-medium text-slate-600">
                        <CheckCircle className="text-brand-primary" size={18} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <button 
                    onClick={() => {
                      const ref = localStorage.getItem('shescale_ref');
                      trackEvent('Lead', { tier: 'Mastermind', referrer: ref });
                      window.location.href = "https://buy.stripe.com/eVqaEX193cnteAJ1eidAk07";
                    }}
                    className="w-full py-5 rounded-2xl font-black text-xs uppercase tracking-widest border border-slate-200 hover:bg-white transition-all active:scale-95 text-slate-900"
                  >
                    Apply for Scale
                  </button>
              </div>
            </div>
         </div>
      </section>

      {/* Footer */}
      <footer className="py-24 border-t border-slate-100 px-6 relative z-10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-20">
           <div className="space-y-8">
              <div className="flex items-center space-x-3">
                <img src="/favicon.svg" alt="SheScale AI" className="h-10 w-10" />
                <span className="text-xl font-black tracking-tighter text-slate-900">SheScale AI</span>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed font-medium">Scaling the future of female-led empires with intelligent automation and elite community architecture.</p>
           </div>
           
           <div className="space-y-8">
              <h5 className="font-black uppercase text-[10px] tracking-widest text-brand-primary">Ecosystem</h5>
              <ul className="space-y-4 text-sm text-slate-600 font-bold">
                <li><a href="#" className="hover:text-slate-900 transition-colors">Digital Product Forge</a></li>
                <li><a href="#" className="hover:text-slate-900 transition-colors">Content Intelligence</a></li>
                <li><a href="#" className="hover:text-slate-900 transition-colors">Aria Coach</a></li>
              </ul>
           </div>

           <div className="space-y-8">
              <h5 className="font-black uppercase text-[10px] tracking-widest text-brand-primary">Company</h5>
              <ul className="space-y-4 text-sm text-slate-600 font-bold">
                <li><a href="#" className="hover:text-slate-900 transition-colors">Our Vision</a></li>
                <li><a href="#" className="hover:text-slate-900 transition-colors">Elite Network</a></li>
                <li><a href="#" className="hover:text-slate-900 transition-colors">Privacy Ethics</a></li>
              </ul>
           </div>

           <div className="space-y-8">
              <h5 className="font-black uppercase text-[10px] tracking-widest text-brand-primary">Newsletter</h5>
              <p className="text-sm text-slate-500 font-medium">Join 5,000+ high-growth founders.</p>
              <div className="flex space-x-3">
                <input type="email" placeholder="Your email..." className="bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm flex-1 outline-none focus:ring-1 focus:ring-brand-primary" />
                <button className="bg-slate-900 text-white p-3 rounded-xl hover:bg-brand-primary transition-all active:scale-95"><ArrowRight size={20} /></button>
              </div>
           </div>
        </div>
        <div className="max-w-7xl mx-auto mt-32 pt-8 border-t border-slate-100 text-center text-[10px] font-black text-slate-300 uppercase tracking-[0.4em]">
           &copy; 2026 SheScale AI Elite. Built for the ambitious.
        </div>
      </footer>

      {/* Video Demo Modal */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-slate-900/90 backdrop-blur-md" onClick={() => setIsVideoModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-5xl aspect-video rounded-[3rem] border border-slate-100 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-500">
             <button 
                onClick={() => setIsVideoModalOpen(false)}
                className="absolute top-8 right-8 z-20 p-4 bg-slate-100 hover:bg-slate-200 rounded-full transition-all text-slate-900 border border-slate-100"
             >
               <X size={24} />
             </button>
             <div className="absolute inset-0 flex items-center justify-center bg-white">
                <div className="text-center space-y-6">
                   <div className="w-24 h-24 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto border border-brand-primary/30 animate-pulse">
                      <Play size={40} className="text-brand-primary ml-2" fill="currentColor" />
                   </div>
                   <h3 className="text-3xl font-black text-slate-900">SheScale AI Demo</h3>
                   <p className="text-slate-500 font-medium">Showing the "Product Architect" & "Aria Coach" in action.</p>
                   <button 
                    onClick={() => { setIsVideoModalOpen(false); handleSprintJoin(); }}
                    className="bg-brand-primary text-white px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:shadow-[0_0_20px_rgba(191,0,255,0.4)]"
                   >
                     Join the Sprint Now
                   </button>
                </div>
             </div>
          </div>
        </div>
      )}

      {/* Cohort Selection Modal */}
      {isCohortModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsCohortModalOpen(false)}></div>
          <div className="relative bg-white border border-slate-100 w-full max-w-lg rounded-[2.5rem] p-12 shadow-2xl animate-in fade-in zoom-in-95 duration-300 overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/10 blur-3xl"></div>
            
            <button 
              onClick={() => setIsCohortModalOpen(false)}
              className="absolute top-8 right-8 p-2 text-slate-400 hover:text-slate-900 transition-colors"
            >
              <X size={20} />
            </button>
            
            <div className="space-y-10 relative z-10">
              <div className="space-y-4">
                <h3 className="text-3xl font-black text-slate-900 leading-tight">Select Your <br/><span className="text-brand-primary">Elite Start Date.</span></h3>
                <p className="text-slate-500 font-medium">The 4-week high-intensity build starts on your selected date. Limited Founding Member seats apply.</p>
              </div>
              
              <div className="space-y-4">
                {cohorts.map((cohort) => (
                  <button
                    key={cohort.id}
                    onClick={() => setSelectedCohort(cohort.id)}
                    className={`w-full flex items-center justify-between p-6 rounded-[2rem] border-2 transition-all group ${
                      selectedCohort === cohort.id 
                        ? 'border-brand-primary bg-brand-primary/5 shadow-sm' 
                        : 'border-slate-100 hover:border-slate-200 bg-slate-50'
                    }`}
                  >
                    <div className="text-left">
                      <p className={`font-black text-lg ${selectedCohort === cohort.id ? 'text-slate-900' : 'text-slate-500 group-hover:text-slate-700'}`}>{cohort.date}</p>
                      <div className="flex items-center space-x-2 mt-1">
                         <div className={`w-1.5 h-1.5 rounded-full ${cohort.spots < 10 ? 'bg-red-500' : 'bg-green-500'}`}></div>
                         <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">{cohort.spots} elite seats left</p>
                      </div>
                    </div>
                    {selectedCohort === cohort.id && <div className="bg-brand-primary text-white p-1 rounded-full"><CheckCircle size={20} /></div>}
                  </button>
                ))}
              </div>

              <button 
                disabled={!selectedCohort}
                onClick={handleSprintJoin}
                className={`w-full py-6 rounded-2xl font-black transition-all shadow-xl text-sm uppercase tracking-[0.2em] ${
                  selectedCohort 
                    ? 'bg-brand-primary text-white shadow-brand-primary/20 hover:scale-[1.02] active:scale-95' 
                    : 'bg-slate-100 text-slate-300 cursor-not-allowed border border-slate-100'
                }`}
              >
                Proceed to Secure Checkout
              </button>
              
              <div className="flex items-center justify-center space-x-4 pt-2">
                 <img src="/favicon.svg" className="h-6 w-6 grayscale opacity-20" alt="SheScale" />
                 <p className="text-[9px] text-slate-300 font-black uppercase tracking-[0.3em]">Founding Member Protection Secured</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LandingPage;
