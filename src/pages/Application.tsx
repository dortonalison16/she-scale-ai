import { useState, useEffect } from 'react';
import { Sparkles, Send, BrainCircuit, Rocket, CheckCircle2, AlertCircle, Clock, ChevronRight } from 'lucide-react';

const Application = () => {
  const [q1, setQ1] = useState('');
  const [q2, setQ2] = useState('');
  const [q3, setQ3] = useState('');
  const [scores, setScores] = useState({ q1: 0, q2: 0, q3: 0 });
  const [tips, setTips] = useState({ q1: '', q2: '', q3: '' });
  const [total, setTotal] = useState(0);
  const [isSubmitting, setIsTyping] = useState(false);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
        if (q1 || q2 || q3) {
            updateScore();
        }
    }, 500);
    return () => clearTimeout(timer);
  }, [q1, q2, q3]);

  const updateScore = async () => {
    try {
        const res = await fetch('/api/application/score', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ q1, q2, q3 })
        });
        const data = await res.json();
        setScores(data.scores);
        setTotal(data.total);
        setTips(data.tips);
    } catch (err) {
        console.error("Scoring error:", err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsTyping(true);
    try {
        const res = await fetch('/api/application/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ q1, q2, q3 })
        });
        const data = await res.json();
        setResult(data);
    } catch (err) {
        console.error("Submission error:", err);
    } finally {
        setIsTyping(false);
    }
  };

  if (result) {
    return (
        <div className="min-h-screen bg-brand-bg-soft/20 flex items-center justify-center p-6">
            <div className="max-w-xl w-full bg-white rounded-[2.5rem] shadow-2xl border border-brand-bg-soft p-12 text-center space-y-8 animate-in zoom-in duration-500">
                <div className="w-20 h-20 bg-brand-primary/10 rounded-[2rem] flex items-center justify-center mx-auto">
                    {result.result === 'AUTO_ACCEPT' ? <Rocket className="text-brand-primary" size={40} /> : <Clock className="text-brand-primary" size={40} />}
                </div>
                <div className="space-y-2">
                    <h2 className="text-3xl font-black text-brand-charcoal">
                        {result.result === 'AUTO_ACCEPT' ? "You're In!" : 
                         result.result === 'REVIEW' ? "Application Received" :
                         result.result === 'WAITLIST' ? "Almost There!" : "The Engine Recommended"}
                    </h2>
                    <p className="text-brand-secondary font-medium">
                        {result.result === 'AUTO_ACCEPT' ? "Welcome to the SheScale Launch Accelerator. Your profile scores in the top 5% of applicants." : 
                         result.result === 'REVIEW' ? "Your application is strong. A founder will review your details within 48 hours." :
                         result.result === 'WAITLIST' ? "We've added you to the priority waitlist for the next cohort." : 
                         "Based on your current clarity, we recommend starting with The Engine to refine your offer."}
                    </p>
                </div>
                <div className="bg-brand-bg-soft/30 p-6 rounded-2xl flex justify-between items-center">
                    <div className="text-left">
                        <p className="text-[10px] font-black uppercase text-brand-secondary">Aria Performance Score</p>
                        <p className="text-2xl font-black text-brand-charcoal">{result.total}/15</p>
                    </div>
                    <div className="bg-white px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest text-brand-primary border border-brand-primary/20">
                        {result.result.replace('_', ' ')}
                    </div>
                </div>
                <button 
                    onClick={() => window.location.href = '/dashboard'}
                    className="w-full bg-brand-charcoal text-white py-4 rounded-xl font-bold hover:opacity-90 transition-all active:scale-95"
                >
                    Continue to Dashboard
                </button>
            </div>
        </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-bg-soft/20 py-20 px-6">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
            <div className="inline-flex items-center space-x-2 bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-[0.2em]">
                <Sparkles size={12} />
                <span>Accelerator Admissions</span>
            </div>
            <h1 className="text-5xl font-black text-brand-charcoal tracking-tight">Apply for <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary">Launch Accelerator</span></h1>
            <p className="text-brand-secondary font-medium text-lg max-w-2xl mx-auto">Aria will analyze your application in real-time to determine your cohort compatibility.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
                <form onSubmit={handleSubmit} className="bg-white p-10 rounded-[3rem] border border-brand-bg-soft shadow-xl space-y-10">
                    {/* Q1 */}
                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <label className="text-[10px] font-black uppercase tracking-widest text-brand-primary">1. Product Idea Clarity</label>
                            <span className="text-[10px] font-black bg-brand-bg-soft px-2 py-1 rounded">Score: {scores.q1}/5</span>
                        </div>
                        <textarea 
                            value={q1}
                            onChange={(e) => setQ1(e.target.value)}
                            placeholder="What digital product idea are you considering? (e.g. A 5-day LinkedIn challenge for coaches...)"
                            className="w-full bg-brand-bg-soft/20 border border-brand-bg-soft rounded-2xl p-6 text-brand-charcoal font-medium focus:ring-2 focus:ring-brand-primary/30 outline-none h-32 resize-none transition-all"
                        />
                        {tips.q1 && <p className="text-xs text-brand-primary italic flex items-center"><BrainCircuit size={14} className="mr-2" /> {tips.q1}</p>}
                    </div>

                    {/* Q2 */}
                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <label className="text-[10px] font-black uppercase tracking-widest text-brand-primary">2. Commitment Signal</label>
                            <span className="text-[10px] font-black bg-brand-bg-soft px-2 py-1 rounded">Score: {scores.q2}/5</span>
                        </div>
                        <textarea 
                            value={q2}
                            onChange={(e) => setQ2(e.target.value)}
                            placeholder="What's the #1 thing that's stopped you from launching before?"
                            className="w-full bg-brand-bg-soft/20 border border-brand-bg-soft rounded-2xl p-6 text-brand-charcoal font-medium focus:ring-2 focus:ring-brand-primary/30 outline-none h-32 resize-none transition-all"
                        />
                        {tips.q2 && <p className="text-xs text-brand-primary italic flex items-center"><BrainCircuit size={14} className="mr-2" /> {tips.q2}</p>}
                    </div>

                    {/* Q3 */}
                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <label className="text-[10px] font-black uppercase tracking-widest text-brand-primary">3. Motivation Depth</label>
                            <span className="text-[10px] font-black bg-brand-bg-soft px-2 py-1 rounded">Score: {scores.q3}/5</span>
                        </div>
                        <textarea 
                            value={q3}
                            onChange={(e) => setQ3(e.target.value)}
                            placeholder="What would it mean to you to launch in 28 days?"
                            className="w-full bg-brand-bg-soft/20 border border-brand-bg-soft rounded-2xl p-6 text-brand-charcoal font-medium focus:ring-2 focus:ring-brand-primary/30 outline-none h-32 resize-none transition-all"
                        />
                        {tips.q3 && <p className="text-xs text-brand-primary italic flex items-center"><BrainCircuit size={14} className="mr-2" /> {tips.q3}</p>}
                    </div>

                    <button 
                        type="submit"
                        disabled={isSubmitting || total === 0}
                        className="w-full bg-brand-primary text-white py-6 rounded-2xl font-black text-lg shadow-xl shadow-brand-primary/20 hover:opacity-90 transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center space-x-3"
                    >
                        <Send size={20} />
                        <span>Submit Application</span>
                    </button>
                </form>
            </div>

            <div className="space-y-8">
                <div className="bg-white p-8 rounded-[2rem] border border-brand-bg-soft shadow-lg space-y-6">
                    <h3 className="font-black text-brand-charcoal uppercase tracking-widest text-sm flex items-center">
                        <BrainCircuit size={18} className="text-brand-primary mr-2" />
                        Aria Intel Sidebar
                    </h3>
                    <div className="space-y-6">
                        <div className="space-y-3">
                            <div className="flex justify-between text-[10px] font-black text-brand-secondary uppercase tracking-widest">
                                <span>Aggregate Score</span>
                                <span>{total}/15</span>
                            </div>
                            <div className="h-3 bg-brand-bg-soft rounded-full overflow-hidden">
                                <div 
                                    className="h-full bg-brand-primary transition-all duration-700" 
                                    style={{ width: `${(total / 15) * 100}%` }}
                                ></div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-start space-x-3">
                                <div className={`p-2 rounded-lg ${total >= 12 ? 'bg-green-500/10 text-green-500' : 'bg-brand-bg-soft text-brand-secondary'}`}>
                                    <CheckCircle2 size={16} />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-brand-charcoal">Auto-Accept Threshold</p>
                                    <p className="text-[10px] text-brand-secondary font-medium">Score 12+ for instant approval.</p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-3">
                                <div className={`p-2 rounded-lg ${total >= 8 && total < 12 ? 'bg-brand-primary/10 text-brand-primary' : 'bg-brand-bg-soft text-brand-secondary'}`}>
                                    <AlertCircle size={16} />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-brand-charcoal">Human Review</p>
                                    <p className="text-[10px] text-brand-secondary font-medium">Scores between 8-11 require audit.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-brand-charcoal p-8 rounded-[2rem] text-white space-y-6 relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/10 blur-3xl"></div>
                    <h3 className="font-black uppercase tracking-widest text-[10px] text-brand-primary">Tips for Success</h3>
                    <ul className="space-y-4">
                        <li className="flex items-start space-x-3">
                            <ChevronRight size={14} className="text-brand-primary mt-0.5 flex-shrink-0" />
                            <p className="text-xs font-medium text-white/70 leading-relaxed">Be extremely specific about WHO you serve. "Coaches" is 1pt. "Life coaches for mid-life career transitions" is 4pts.</p>
                        </li>
                        <li className="flex items-start space-x-3">
                            <ChevronRight size={14} className="text-brand-primary mt-0.5 flex-shrink-0" />
                            <p className="text-xs font-medium text-white/70 leading-relaxed">Mention your specific product format (e.g. Workshop, Workbook, Video Series).</p>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Application;
