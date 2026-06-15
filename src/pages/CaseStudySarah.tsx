import React, { useEffect } from 'react';
import { ArrowLeft, Clock, TrendingUp, DollarSign, Target, Award, Quote, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { trackEvent } from '../utils/analytics';

const CaseStudySarah: React.FC = () => {
  useEffect(() => {
    trackEvent('ViewContent', { content_name: 'Sarah Case Study Full Page' });
  }, []);

  const handleSprintJoin = () => {
    const ref = localStorage.getItem('shescale_ref');
    trackEvent('InitiateCheckout', { cohort: 'july-6', source: 'case-study-sarah', referrer: ref });
    window.location.href = "https://buy.stripe.com/00w3cveZT87dgIRaOSdAk04";
  };

  return (
    <div className="min-h-screen bg-white font-inter text-slate-900 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2 group">
            <ArrowLeft size={20} className="text-slate-400 group-hover:text-brand-primary transition-colors" />
            <span className="font-bold text-slate-500 group-hover:text-slate-900 transition-colors">Back to Home</span>
          </Link>
          <div className="flex items-center space-x-3">
            <img src="/logo.png" alt="SheScale AI" className="h-8 w-8" />
            <span className="text-xl font-black tracking-tighter text-slate-900">SheScale <span className="text-brand-primary">AI</span></span>
          </div>
          <button 
            onClick={handleSprintJoin}
            className="bg-brand-primary text-white font-black py-3 px-6 rounded-xl text-xs uppercase tracking-widest hover:shadow-lg transition-all"
          >
            Join the Sprint
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="pt-40 pb-20 px-6 max-w-5xl mx-auto text-center space-y-8">
        <div className="inline-flex items-center space-x-2 bg-brand-primary/10 border border-brand-primary/20 px-4 py-2 rounded-full">
          <Award size={14} className="text-brand-primary" />
          <span className="text-brand-primary text-[10px] font-black uppercase tracking-widest">Success Story: 28-Day Launch</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-black leading-tight tracking-tight text-slate-900">
          How Sarah J. Launched Her <span className="text-brand-primary">Pricing Playbook</span> in 28 Days & Made $2,847.
        </h1>
        <p className="text-xl text-slate-500 font-medium max-w-3xl mx-auto leading-relaxed">
          After 8 months of "getting ready" and zero progress, Sarah used SheScale AI to go from idea to first sale in under a month.
        </p>
      </header>

      {/* Stats Grid */}
      <section className="px-6 max-w-7xl mx-auto mb-32">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: "Revenue (7 Days)", value: "$2,847", icon: <DollarSign className="text-green-500" /> },
            { label: "Launch Time", value: "28 Days", icon: <Clock className="text-blue-500" /> },
            { label: "Previous Attempts", value: "8 Months", icon: <TrendingUp className="text-red-500" /> },
            { label: "Audience Size", value: "Zero", icon: <Target className="text-purple-500" /> },
          ].map((stat, i) => (
            <div key={i} className="bg-slate-50 border border-slate-100 p-8 rounded-[2rem] space-y-4">
              <div className="p-3 bg-white w-fit rounded-xl shadow-sm">{stat.icon}</div>
              <div>
                <p className="text-2xl font-black text-slate-900">{stat.value}</p>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Main Content Area */}
      <section className="px-6 max-w-5xl mx-auto space-y-32 mb-40">
        
        {/* The Problem */}
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl font-black text-slate-900">The Problem: 8 Months of "Getting Ready"</h2>
            <p className="text-slate-500 leading-relaxed font-medium">
              Sarah knew her stuff. As a pricing consultant for 3 years, she'd helped dozens of coaches. But she hit a wall when trying to scale:
            </p>
            <ul className="space-y-4">
              {[
                "Analysis paralysis picking a format",
                "Perfectionism (spent 3 weeks on a logo)",
                "Tech fear around sales pages & payments",
                "Zero audience to launch to"
              ].map((item, i) => (
                <li key={i} className="flex items-start space-x-3 text-slate-600 font-medium">
                  <div className="mt-1.5 w-1.5 h-1.5 bg-red-400 rounded-full flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="bg-slate-50 p-8 rounded-3xl border-l-4 border-brand-primary italic text-slate-600 font-medium leading-relaxed">
              "I'd research for weeks, buy a course, watch half of it, and quit. Eight months later, I had nothing to show for it."
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-brand-primary/5 blur-3xl -z-10 rounded-full"></div>
            <img src="/sarah_before.png" alt="Before SheScale" className="rounded-[2.5rem] shadow-2xl border border-slate-100" />
          </div>
        </div>

        {/* The Solution / Timeline */}
        <div className="space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-black text-slate-900">The 28-Day Transformation</h2>
            <p className="text-slate-500 font-medium">How SheScale AI automated the path to revenue.</p>
          </div>

          <div className="space-y-8">
            {[
              { 
                week: "Week 1", 
                title: "The Foundation", 
                desc: "Narrowed from 'pricing' to 'pricing for early-stage coaches' using Aria's Niche Finder.",
                tools: ["Aria Niche Finder", "Script Generator", "Trend Intelligence"]
              },
              { 
                week: "Week 2", 
                title: "Product Creation", 
                desc: "Used Product Forge to build 80% of the workbook in one afternoon.",
                tools: ["Product Forge", "AI Content Sprint", "Auto Website Gen"]
              },
              { 
                week: "Week 3", 
                title: "Sales Page & Psychology", 
                desc: "Built a 12-block high-converting sales page in 2 hours.",
                tools: ["Sales Page Gen", "Headline Lab", "Expert Audit"]
              },
              { 
                week: "Week 4", 
                title: "The Launch", 
                desc: "Followed Aria's hour-by-hour timeline. First sale at 12:00 PM.",
                tools: ["Launch Timeline", "Email Sequence Gen", "Accountability Pod"]
              }
            ].map((step, i) => (
              <div key={i} className="group relative bg-white border border-slate-100 p-10 rounded-[2.5rem] hover:border-brand-primary/30 transition-all shadow-sm flex flex-col md:flex-row gap-10 items-start">
                <div className="w-20 h-20 bg-slate-50 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-brand-primary/10 transition-colors">
                  <span className="text-2xl font-black text-brand-primary">{i + 1}</span>
                </div>
                <div className="space-y-4 flex-1">
                  <div className="flex items-center space-x-3">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{step.week}</span>
                    <h3 className="text-2xl font-black text-slate-900">{step.title}</h3>
                  </div>
                  <p className="text-slate-500 font-medium leading-relaxed">{step.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {step.tools.map((tool, ti) => (
                      <span key={ti} className="bg-slate-50 px-3 py-1 rounded-full text-[10px] font-bold text-slate-400 border border-slate-100">{tool}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Primary Quote */}
        <div className="bg-slate-900 rounded-[3.5rem] p-12 md:p-24 relative overflow-hidden text-center space-y-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-primary/20 blur-[150px]"></div>
          <Quote size={80} className="text-brand-primary/20 mx-auto" />
          <h2 className="text-3xl md:text-5xl font-black text-white leading-tight max-w-4xl mx-auto">
            "I spent 8 months 'getting ready' to launch. SheScale got me from idea to my first sale in 28 days. The difference wasn't me. It was the system."
          </h2>
          <div className="space-y-2">
            <p className="text-brand-primary font-black uppercase tracking-widest">Sarah J.</p>
            <p className="text-white/40 font-bold">Pricing Playbook Creator</p>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="space-y-12">
          <h2 className="text-4xl font-black text-center text-slate-900">The SheScale Difference</h2>
          <div className="bg-slate-50 rounded-[3rem] overflow-hidden border border-slate-100">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-100/50">
                  <th className="p-8 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Metric</th>
                  <th className="p-8 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Before SheScale</th>
                  <th className="p-8 text-[10px] font-black uppercase tracking-[0.2em] text-brand-primary">After 28 Days</th>
                </tr>
              </thead>
              <tbody className="font-medium text-slate-600">
                {[
                  { m: "Product Status", b: "0 launched (8 months trying)", a: "Live and selling" },
                  { m: "Revenue", b: "$0", a: "$2,847 (Week 1)" },
                  { m: "Time Invested", b: "Hundreds of hours", a: "~3 hours/day" },
                  { m: "Confidence", b: "\"I can't do this\"", a: "\"I can launch anything\"" },
                ].map((row, i) => (
                  <tr key={i} className="border-t border-slate-100 hover:bg-white transition-colors">
                    <td className="p-8 font-black text-slate-900">{row.m}</td>
                    <td className="p-8">{row.b}</td>
                    <td className="p-8 font-black text-brand-primary">{row.a}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center space-y-10">
          <div className="space-y-4">
            <h2 className="text-5xl font-black text-slate-900">It's Your Turn.</h2>
            <p className="text-xl text-slate-500 font-medium max-w-2xl mx-auto">
              Our next cohort starts July 6th. We only accept 48 founders per sprint to ensure every project gets expert attention.
            </p>
          </div>
          <div className="flex flex-col items-center space-y-6">
            <button 
              onClick={handleSprintJoin}
              className="bg-brand-primary text-white font-black py-8 px-16 rounded-[2.5rem] text-xl shadow-2xl shadow-brand-primary/30 hover:scale-105 transition-all active:scale-95 flex items-center space-x-4"
            >
              <span>Join the July 6th Sprint</span>
              <Sparkles className="animate-pulse" />
            </button>
            <p className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.3em]">4 Elite Seats Remaining</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-slate-100 text-center">
        <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em]">© 2026 SheScale AI Elite. Results not typical but possible with the system.</p>
      </footer>
    </div>
  );
};

export default CaseStudySarah;
