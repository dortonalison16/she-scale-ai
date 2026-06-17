import { useState, useEffect } from 'react';
import { FileText, Plus, Search, BookOpen, Clock, ChevronRight, X, Info, Trash2, Sparkles, Layers, Briefcase, Settings, Target, Users, DollarSign, Edit3 } from 'lucide-react';

interface SOP {
  id: string;
  title: string;
  category: string;
  last_updated: string;
  steps: number;
  content: string;
}

const categoryMeta: Record<string, { icon: any; gradient: string; desc: string }> = {
  Marketing: { icon: Target, gradient: 'from-brand-primary to-purple-500', desc: 'Campaign playbooks & growth systems' },
  Ops: { icon: Settings, gradient: 'from-blue-500 to-cyan-500', desc: 'Daily workflows & operational DNA' },
  Finance: { icon: DollarSign, gradient: 'from-emerald-500 to-teal-500', desc: 'Revenue tracking & financial ops' },
};

const SOPBuilder = () => {
  const [sops, setSops] = useState<SOP[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSop, setSelectedSop] = useState<SOP | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [newSop, setNewSop] = useState({ title: '', category: 'Marketing', steps: 3, content: '' });

  useEffect(() => {
    fetchSops();
  }, []);

  const fetchSops = async () => {
    try {
      const res = await fetch('/api/sops');
      const data = await res.json();
      setSops(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const createSop = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSop.title.trim()) return;

    try {
      const res = await fetch('/api/sops', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newSop),
      });
      const created = await res.json();
      setSops([created, ...sops]);
      setIsCreateModalOpen(false);
      setNewSop({ title: '', category: 'Marketing', steps: 3, content: '' });
    } catch (err) {
      console.error('Failed to create SOP:', err);
    }
  };

  const deleteSop = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm('Delete this SOP?')) return;
    try {
      await fetch(`/api/sops/${id}`, { method: 'DELETE' });
      setSops(sops.filter(s => s.id !== id));
      if (selectedSop?.id === id) setSelectedSop(null);
    } catch (err) {
      console.error('Failed to delete SOP:', err);
    }
  };

  const filteredSops = sops.filter(s => 
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const categories = ['Marketing', 'Ops', 'Finance'];

  if (loading) return (
    <div className="flex items-center justify-center py-24">
      <div className="flex flex-col items-center space-y-4">
        <div className="w-12 h-12 border-4 border-brand-primary/20 border-t-brand-primary rounded-full animate-spin"></div>
        <p className="text-brand-secondary font-medium text-sm">Loading SOP library...</p>
      </div>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Premium Guidelines Header — Glassmorphism */}
      <div className="bg-white/80 backdrop-blur-md border border-brand-bg-soft/50 p-6 rounded-3xl flex items-start space-x-4 shadow-sm">
         <div className="p-3 bg-brand-primary/5 rounded-2xl text-brand-primary border border-brand-primary/10">
            <Info size={24} />
         </div>
         <div className="space-y-1 flex-1">
            <h4 className="font-black text-brand-charcoal text-xs uppercase tracking-widest">SOP Excellence Framework</h4>
            <p className="text-brand-secondary text-xs leading-relaxed max-w-2xl">
               Standard Operating Procedures are the DNA of your scalable empire. 
               Every SOP should be <span className="font-bold text-brand-charcoal">specific</span> enough for any team member to follow, 
               <span className="font-bold text-brand-charcoal"> outcome-focused</span>, and reviewed every 90 days.
               Use Aria below to draft new ones in seconds.
            </p>
         </div>
      </div>

      {/* Header + Search + Create */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-brand-charcoal tracking-tight">SOP Library</h2>
          <p className="text-xs text-brand-secondary font-medium mt-1">{sops.length} procedure{sops.length !== 1 ? 's' : ''} documented</p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-secondary" size={16} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search SOPs..." 
              className="pl-10 pr-4 py-2.5 bg-white/80 backdrop-blur-sm border border-brand-bg-soft/60 rounded-xl focus:ring-2 focus:ring-brand-primary/30 focus:border-brand-primary outline-none w-56 transition-all text-sm font-medium"
            />
          </div>
          <button 
            onClick={() => setIsCreateModalOpen(true)}
            className="bg-brand-primary text-white px-6 py-2.5 rounded-xl font-black hover:bg-brand-primary/90 transition-all flex items-center shadow-lg shadow-brand-primary/20 active:scale-95 text-sm uppercase tracking-wider"
          >
            <Plus size={18} className="mr-1.5" /> New SOP
          </button>
        </div>
      </div>

      {/* Category Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {categories.map(cat => {
          const meta = categoryMeta[cat];
          const Icon = meta.icon;
          const catSops = filteredSops.filter(s => s.category === cat);
          return (
            <div key={cat} className="bg-white/80 backdrop-blur-md rounded-2xl border border-brand-bg-soft/50 shadow-sm overflow-hidden group hover:shadow-lg hover:border-brand-primary/15 transition-all duration-300">
              {/* Category Header */}
              <div className={`bg-gradient-to-r ${meta.gradient} p-5 relative overflow-hidden`}>
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-white/5 rounded-full"></div>
                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-white/5 rounded-full"></div>
                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-white/15 backdrop-blur-sm rounded-xl">
                      <Icon size={20} className="text-white" />
                    </div>
                    <div>
                      <h3 className="font-black text-white text-lg tracking-tight">{cat}</h3>
                      <p className="text-white/70 text-[9px] font-bold uppercase tracking-wider">{meta.desc}</p>
                    </div>
                  </div>
                  <span className="bg-white/20 backdrop-blur-sm text-white text-[10px] font-black px-2.5 py-1 rounded-full">
                    {catSops.length}
                  </span>
                </div>
              </div>
              {/* SOP List */}
              <div className="p-4 space-y-2 min-h-[140px]">
                {catSops.length === 0 && (
                  <div className="flex flex-col items-center justify-center py-8 text-center">
                    <div className="p-3 bg-brand-bg-soft/30 rounded-2xl mb-3">
                      <Layers size={24} className="text-brand-secondary/40" />
                    </div>
                    <p className="text-xs font-bold text-brand-secondary/60">No SOPs yet</p>
                    <p className="text-[9px] text-brand-secondary/40 mt-1">Click "New SOP" to document your process</p>
                  </div>
                )}
                {catSops.map(sop => (
                  <div 
                    key={sop.id} 
                    onClick={() => setSelectedSop(sop)}
                    className="p-3.5 rounded-xl bg-brand-bg-soft/10 border border-brand-bg-soft/30 hover:border-brand-primary/20 hover:bg-brand-primary/[0.02] transition-all group/item cursor-pointer"
                  >
                    <div className="flex justify-between items-start mb-1.5">
                      <p className="font-bold text-sm text-brand-charcoal group-hover/item:text-brand-primary transition-colors leading-tight flex-1">{sop.title}</p>
                      <button 
                        onClick={(e) => deleteSop(sop.id, e)}
                        className="p-1.5 text-brand-secondary/40 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover/item:opacity-100 ml-2 flex-shrink-0"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between text-[10px] font-bold text-brand-secondary/60">
                      <span className="flex items-center">
                        <Clock size={10} className="mr-1" /> 
                        {new Date(sop.last_updated).toLocaleDateString()}
                      </span>
                      <span className="flex items-center">
                        <FileText size={10} className="mr-1" /> 
                        {sop.steps} step{sop.steps !== 1 ? 's' : ''}
                      </span>
                    </div>
                  </div>
                ))}
                {searchQuery && catSops.length > 0 && (
                  <button 
                    onClick={() => setIsCreateModalOpen(true)}
                    className="w-full py-2.5 rounded-xl border border-dashed border-brand-bg-soft/60 text-[10px] font-black text-brand-secondary/50 hover:text-brand-primary hover:border-brand-primary/30 transition-all uppercase tracking-wider"
                  >
                    <Plus size={12} className="inline mr-1" /> Add to {cat}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Aria SOP Assistant — Premium Glass Widget */}
      <div className="bg-white/80 backdrop-blur-md border border-brand-bg-soft/50 text-brand-charcoal p-8 rounded-3xl shadow-sm relative overflow-hidden group hover:shadow-lg transition-all">
        <div className="absolute top-0 right-0 p-8 opacity-[0.03]">
          <BookOpen size={140} />
        </div>
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-brand-primary/5 blur-[100px] rounded-full"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="max-w-lg space-y-3">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-brand-primary/5 rounded-xl border border-brand-primary/10">
                <Sparkles size={18} className="text-brand-primary" />
              </div>
              <span className="text-[9px] font-black text-brand-primary uppercase tracking-widest">AI-Powered</span>
            </div>
            <h3 className="text-xl font-black tracking-tight">
              Aria <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-purple-500">SOP</span> Assistant
            </h3>
            <p className="text-brand-secondary text-sm leading-relaxed">
              Describe any recurring process in your business, and Aria will generate a structured, 
              publication-ready SOP — complete with steps, timelines, and quality checks.
            </p>
          </div>
          <button className="px-8 py-4 bg-gradient-to-r from-brand-primary to-purple-600 text-white rounded-xl text-sm font-black hover:shadow-xl hover:shadow-brand-primary/20 transition-all active:scale-95 flex items-center space-x-2 flex-shrink-0 uppercase tracking-wider">
            <Sparkles size={16} />
            <span>Start AI Documentation</span>
          </button>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════
          CREATE SOP MODAL — FUNCTIONAL
          ═══════════════════════════════════════════════ */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={() => setIsCreateModalOpen(false)}></div>
          <div className="bg-white/95 backdrop-blur-xl rounded-3xl w-full max-w-lg shadow-2xl relative z-10 animate-in zoom-in-95 duration-300 overflow-hidden">
            
            {/* Modal Header */}
            <div className="p-6 border-b border-brand-bg-soft/60 bg-gradient-to-r from-brand-primary/5 to-transparent flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 bg-brand-primary/10 rounded-xl border border-brand-primary/15">
                  <FileText size={20} className="text-brand-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-brand-charcoal">Create SOP</h3>
                  <p className="text-[10px] text-brand-secondary font-bold">Document a new procedure</p>
                </div>
              </div>
              <button 
                onClick={() => setIsCreateModalOpen(false)} 
                className="p-2 hover:bg-brand-bg-soft/50 rounded-xl transition-colors active:scale-95"
              >
                <X size={20} className="text-brand-secondary" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={createSop} className="p-6 space-y-6">
              <div>
                <label className="block text-[10px] font-black text-brand-secondary uppercase tracking-widest mb-2">SOP Title</label>
                <input 
                  type="text"
                  value={newSop.title}
                  onChange={(e) => setNewSop({ ...newSop, title: e.target.value })}
                  className="w-full p-3.5 bg-brand-bg-soft/20 border border-brand-bg-soft/60 rounded-xl focus:ring-2 focus:ring-brand-primary/30 focus:border-brand-primary transition-all outline-none font-medium text-brand-charcoal"
                  placeholder="e.g., Client Onboarding Workflow"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-black text-brand-secondary uppercase tracking-widest mb-2">Category</label>
                <div className="grid grid-cols-3 gap-2">
                  {categories.map(cat => {
                    const meta = categoryMeta[cat];
                    const Icon = meta.icon;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setNewSop({ ...newSop, category: cat })}
                        className={`flex items-center justify-center space-x-2 p-3 rounded-xl border transition-all text-xs font-black uppercase tracking-wider ${
                          newSop.category === cat 
                            ? `bg-gradient-to-r ${meta.gradient} text-white border-transparent shadow-lg`
                            : 'bg-brand-bg-soft/20 text-brand-secondary border-brand-bg-soft/50 hover:border-brand-primary/30'
                        }`}
                      >
                        <Icon size={14} />
                        <span>{cat}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-brand-secondary uppercase tracking-widest mb-2">Steps Count</label>
                <div className="flex items-center space-x-3">
                  {[3, 5, 7, 10].map(n => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setNewSop({ ...newSop, steps: n })}
                      className={`px-5 py-2.5 rounded-xl border text-sm font-black transition-all ${
                        newSop.steps === n 
                          ? 'bg-brand-primary text-white border-brand-primary shadow-lg shadow-brand-primary/20'
                          : 'bg-brand-bg-soft/20 text-brand-secondary border-brand-bg-soft/50 hover:border-brand-primary/30'
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-brand-secondary uppercase tracking-widest mb-2">Description / Content</label>
                <textarea 
                  value={newSop.content}
                  onChange={(e) => setNewSop({ ...newSop, content: e.target.value })}
                  className="w-full p-3.5 bg-brand-bg-soft/20 border border-brand-bg-soft/60 rounded-xl focus:ring-2 focus:ring-brand-primary/30 focus:border-brand-primary transition-all outline-none font-medium text-brand-charcoal resize-none h-24"
                  placeholder="Describe the process. Aria will help fill in details..."
                />
              </div>

              {/* Actions */}
              <div className="flex justify-end space-x-3 pt-2">
                <button 
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-6 py-3 border border-brand-bg-soft/60 rounded-xl text-sm font-bold text-brand-secondary hover:bg-brand-bg-soft/20 transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-8 py-3 bg-gradient-to-r from-brand-primary to-purple-600 text-white rounded-xl text-sm font-black hover:shadow-xl hover:shadow-brand-primary/20 transition-all active:scale-95 flex items-center space-x-2"
                >
                  <Plus size={16} />
                  <span>Create SOP</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════════
          SOP DETAIL MODAL — PREMIUM
          ═══════════════════════════════════════════════ */}
      {selectedSop && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={() => setSelectedSop(null)}></div>
          <div className="bg-white/95 backdrop-blur-xl rounded-3xl w-full max-w-2xl max-h-[85vh] overflow-hidden shadow-2xl relative z-10 animate-in zoom-in-95 duration-300">
             
             {/* Detail Header */}
             <div className="p-6 border-b border-brand-bg-soft/60 bg-gradient-to-r from-brand-bg-soft/20 to-transparent flex justify-between items-start">
                <div className="flex items-start space-x-4">
                   <div className={`p-3 rounded-2xl bg-gradient-to-br ${categoryMeta[selectedSop.category]?.gradient || 'from-brand-primary to-purple-500'}`}>
                      {categoryMeta[selectedSop.category] 
                        ? <categoryMeta[selectedSop.category].icon size={24} className="text-white" />
                        : <FileText size={24} className="text-white" />
                      }
                   </div>
                   <div className="space-y-1.5">
                      <span className="bg-brand-bg-soft/40 text-brand-secondary text-[9px] font-black px-2.5 py-1 rounded uppercase tracking-widest border border-brand-bg-soft/50">
                        {selectedSop.category}
                      </span>
                      <h3 className="text-2xl font-black text-brand-charcoal leading-tight">{selectedSop.title}</h3>
                   </div>
                </div>
                <button onClick={() => setSelectedSop(null)} className="p-2 hover:bg-brand-bg-soft/50 rounded-xl transition-colors active:scale-95 flex-shrink-0">
                   <X size={20} className="text-brand-secondary" />
                </button>
             </div>

             {/* Detail Content */}
             <div className="p-6 overflow-y-auto max-h-[55vh] space-y-6">
                {/* Meta bar */}
                <div className="flex items-center space-x-6 text-xs font-bold text-brand-secondary bg-brand-bg-soft/10 p-4 rounded-2xl border border-brand-bg-soft/30">
                   <div className="flex items-center">
                      <Clock size={14} className="mr-2 text-brand-primary" /> 
                      Updated: {new Date(selectedSop.last_updated).toLocaleDateString()}
                   </div>
                   <div className="w-px h-5 bg-brand-bg-soft/60"></div>
                   <div className="flex items-center">
                      <FileText size={14} className="mr-2 text-brand-primary" /> 
                      {selectedSop.steps} Steps
                   </div>
                   <div className="w-px h-5 bg-brand-bg-soft/60"></div>
                   <div className="flex items-center text-green-600">
                      <div className="w-2 h-2 rounded-full bg-green-500 mr-2 shadow-[0_0_6px_rgba(34,197,94,0.3)]"></div>
                      Active
                   </div>
                </div>
                
                {/* SOP Content */}
                <div className="prose prose-slate max-w-none">
                   <div className="bg-brand-bg-soft/10 p-6 rounded-2xl border border-brand-bg-soft/30">
                      <p className="text-brand-charcoal/80 leading-relaxed font-medium text-sm">
                         {selectedSop.content || "This SOP is being drafted. Follow the structured steps below for execution..."}
                      </p>
                   </div>
                   
                   {/* Generated Steps */}
                   {!selectedSop.content && (
                     <div className="mt-6 space-y-3">
                        <h4 className="font-black text-sm text-brand-charcoal uppercase tracking-widest flex items-center">
                           <Layers size={16} className="mr-2 text-brand-primary" />
                           Execution Steps
                        </h4>
                        {Array.from({ length: selectedSop.steps }).map((_, i) => (
                          <div key={i} className="flex items-start space-x-4 group">
                             <div className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-black flex-shrink-0 mt-0.5 ${
                               i === 0 
                                 ? 'bg-brand-primary text-white shadow-sm' 
                                 : 'bg-brand-bg-soft/30 text-brand-secondary border border-brand-bg-soft/50'
                             }`}>
                               {i + 1}
                             </div>
                             <div className="flex-1 p-4 rounded-xl bg-brand-bg-soft/5 border border-brand-bg-soft/30 group-hover:border-brand-primary/15 transition-all">
                                <div className="h-3 w-32 bg-brand-bg-soft/40 rounded mb-2"></div>
                                <div className="h-2 w-full bg-brand-bg-soft/20 rounded"></div>
                             </div>
                             <button className="p-1.5 text-brand-secondary/30 hover:text-brand-primary opacity-0 group-hover:opacity-100 transition-all mt-1">
                                <Edit3 size={14} />
                             </button>
                          </div>
                        ))}
                     </div>
                   )}

                   {/* Existing content steps */}
                   {selectedSop.content && (
                     <div className="mt-6 space-y-3">
                        <h4 className="font-black text-sm text-brand-charcoal uppercase tracking-widest flex items-center">
                           <Layers size={16} className="mr-2 text-brand-primary" />
                           Procedure Steps
                        </h4>
                        {selectedSop.content.split('\n').filter(l => l.trim()).map((line, i) => (
                          <div key={i} className="flex items-start space-x-4">
                             <div className="w-7 h-7 rounded-xl bg-brand-bg-soft/30 border border-brand-bg-soft/50 flex items-center justify-center text-xs font-black text-brand-secondary flex-shrink-0 mt-0.5">
                               {i + 1}
                             </div>
                             <div className="flex-1 p-4 rounded-xl bg-brand-bg-soft/5 border border-brand-bg-soft/30">
                                <p className="text-sm text-brand-charcoal/70 font-medium">{line}</p>
                             </div>
                          </div>
                        ))}
                     </div>
                   )}
                </div>
             </div>

             {/* Detail Footer */}
             <div className="p-6 border-t border-brand-bg-soft/60 bg-brand-bg-soft/10 flex justify-between items-center">
                <button 
                  onClick={() => { setSelectedSop(null); }}
                  className="text-[10px] font-black text-brand-secondary uppercase tracking-widest px-4 py-2.5 rounded-xl hover:bg-brand-bg-soft/30 transition-all"
                >
                  Close
                </button>
                <div className="flex space-x-3">
                   <button className="px-6 py-2.5 border border-brand-bg-soft/60 rounded-xl text-[10px] font-black text-brand-secondary hover:bg-brand-bg-soft/20 transition-all uppercase tracking-wider">
                      Export PDF
                   </button>
                   <button className="px-6 py-2.5 bg-gradient-to-r from-brand-primary to-purple-600 text-white rounded-xl text-[10px] font-black hover:shadow-xl hover:shadow-brand-primary/20 transition-all active:scale-95 uppercase tracking-wider flex items-center">
                      <Edit3 size={12} className="mr-1.5" /> Edit SOP
                   </button>
                </div>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SOPBuilder;