import { useState, useEffect } from 'react';
import { 
  Send, BrainCircuit, FileText, CheckCircle2, 
  Clock, ChevronRight, Upload,
  Zap, ArrowLeft
} from 'lucide-react';

const AuditPortal = () => {
  const [requests, setRequests] = useState<any[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    type: 'Sales Page',
    title: '',
    content: ''
  });

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const res = await fetch('/api/reviews');
      const data = await res.json();
      setRequests(data);
    } catch (err) {
      console.error("Error fetching reviews:", err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setShowForm(false);
        setFormData({ type: 'Sales Page', title: '', content: '' });
        fetchRequests();
      }
    } catch (err) {
      console.error("Error submitting review:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-20 animate-in fade-in duration-700">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-black text-brand-charcoal tracking-tight">Audit <span className="text-brand-primary">Portal</span></h1>
          <p className="text-brand-secondary font-medium mt-2">Get high-fidelity feedback from Aria and the founding team.</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-brand-primary text-white px-8 py-4 rounded-2xl text-xs font-black uppercase tracking-widest shadow-lg shadow-brand-primary/20 hover:scale-[1.02] transition-all active:scale-95 flex items-center space-x-2"
        >
          {showForm ? <ArrowLeft size={16} /> : <Zap size={16} />}
          <span>{showForm ? 'Back to Requests' : 'Request Audit'}</span>
        </button>
      </div>

      {showForm ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-white p-10 rounded-[3rem] border border-brand-bg-soft shadow-xl space-y-8">
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-brand-secondary">Asset Type</label>
                    <select 
                      value={formData.type}
                      onChange={(e) => setFormData({...formData, type: e.target.value})}
                      className="w-full bg-brand-bg-soft/20 border border-brand-bg-soft rounded-xl px-4 py-3 text-sm font-bold text-brand-charcoal outline-none focus:ring-2 focus:ring-brand-primary/20"
                    >
                      <option>Sales Page</option>
                      <option>Product Architecture</option>
                      <option>Job Description</option>
                      <option>Marketing Strategy</option>
                      <option>Operations SOP</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-brand-secondary">Title</label>
                    <input 
                      required
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({...formData, title: e.target.value})}
                      placeholder="e.g. Masterclass Landing Page"
                      className="w-full bg-brand-bg-soft/20 border border-brand-bg-soft rounded-xl px-4 py-3 text-sm font-bold text-brand-charcoal outline-none focus:ring-2 focus:ring-brand-primary/20"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-brand-secondary">Content or Link</label>
                  <textarea 
                    required
                    value={formData.content}
                    onChange={(e) => setFormData({...formData, content: e.target.value})}
                    placeholder="Paste your copy here, or provide a Google Doc link..."
                    className="w-full bg-brand-bg-soft/20 border border-brand-bg-soft rounded-2xl p-6 text-brand-charcoal font-medium focus:ring-2 focus:ring-brand-primary/30 outline-none h-64 resize-none transition-all"
                  />
                </div>

                <div className="p-6 border-2 border-dashed border-brand-bg-soft rounded-2xl flex flex-col items-center justify-center space-y-3 hover:bg-brand-bg-soft/10 transition-all cursor-pointer">
                  <Upload className="text-brand-secondary" size={24} />
                  <p className="text-xs font-bold text-brand-secondary uppercase tracking-widest">Upload Supporting File (Optional)</p>
                </div>
              </div>

              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-brand-charcoal text-white py-6 rounded-2xl font-black text-lg shadow-xl hover:opacity-90 transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center space-x-3"
              >
                <Send size={20} />
                <span>Submit for Human + AI Audit</span>
              </button>
            </form>
          </div>

          <div className="space-y-8">
            <div className="bg-brand-primary/5 border border-brand-primary/10 p-8 rounded-[2.5rem] space-y-6">
              <div className="flex items-center space-x-3">
                <BrainCircuit className="text-brand-primary" size={24} />
                <h3 className="font-black uppercase tracking-widest text-sm text-brand-charcoal">Aria's Audit Protocol</h3>
              </div>
              <ul className="space-y-4">
                {[
                  { title: 'Psychology Check', desc: 'Alignment with Cialdini\'s 6 Principles.' },
                  { title: 'Market Fit', desc: 'Analysis against current niche trends.' },
                  { title: 'Clarity Score', desc: 'Is the value proposition obvious in 3s?' }
                ].map((item, i) => (
                  <li key={i} className="space-y-1">
                    <p className="text-xs font-black text-brand-charcoal flex items-center">
                      <CheckCircle2 size={14} className="text-brand-primary mr-2" />
                      {item.title}
                    </p>
                    <p className="text-[10px] text-brand-secondary font-medium ml-6">{item.desc}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] border border-brand-bg-soft shadow-lg space-y-4">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-brand-secondary">Expected Wait Time</h4>
              <div className="flex items-center space-x-3">
                <Clock className="text-brand-primary" size={20} />
                <span className="text-lg font-black text-brand-charcoal">24 - 48 Hours</span>
              </div>
              <p className="text-[10px] text-brand-secondary font-medium leading-relaxed italic">Aria will provide instant initial feedback, followed by a detailed human review.</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {requests.length === 0 ? (
            <div className="col-span-full bg-white p-20 rounded-[3rem] border border-brand-bg-soft text-center space-y-6">
              <div className="w-16 h-16 bg-brand-bg-soft rounded-full flex items-center justify-center mx-auto text-brand-secondary">
                <FileText size={32} />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-black text-brand-charcoal">No Review Requests</h3>
                <p className="text-brand-secondary text-sm max-w-xs mx-auto font-medium">When you're ready, submit your copy or strategy for an elite audit.</p>
              </div>
            </div>
          ) : (
            requests.map((req) => (
              <div key={req.id} className="bg-white p-8 rounded-[2.5rem] border border-brand-bg-soft shadow-sm space-y-6 group hover:border-brand-primary/20 transition-all cursor-pointer">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <div className="text-[9px] font-black text-brand-primary uppercase tracking-[0.2em]">{req.type}</div>
                    <h4 className="text-lg font-black text-brand-charcoal">{req.title}</h4>
                  </div>
                  <span className={`text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${
                    req.status === 'Completed' ? 'bg-green-500/10 text-green-500' : 'bg-brand-primary/10 text-brand-primary'
                  }`}>
                    {req.status}
                  </span>
                </div>
                
                <div className="bg-brand-bg-soft/30 p-4 rounded-2xl">
                  <div className="flex items-center space-x-2 text-[10px] font-black uppercase text-brand-secondary mb-2">
                    <BrainCircuit size={12} className="text-brand-primary" />
                    <span>Aria Feedback Preview</span>
                  </div>
                  <p className="text-[11px] text-brand-charcoal font-medium leading-relaxed line-clamp-3 italic">
                    {req.aria_feedback || "Analyzing content structure and psychological triggers..."}
                  </p>
                </div>

                <div className="pt-4 border-t border-brand-bg-soft flex justify-between items-center">
                  <div className="flex items-center space-x-2">
                    <Clock size={12} className="text-brand-secondary" />
                    <span className="text-[10px] font-bold text-brand-secondary uppercase">{new Date(req.created_at).toLocaleDateString()}</span>
                  </div>
                  <button className="text-brand-primary text-[10px] font-black uppercase tracking-widest hover:underline flex items-center">
                    Full Report <ChevronRight size={12} className="ml-1" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default AuditPortal;
