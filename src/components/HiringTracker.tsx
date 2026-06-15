import { useState, useEffect } from 'react';
import { UserPlus, Clock, Edit2, Check, X } from 'lucide-react';

interface Candidate {
  id: string;
  name: string;
  role: string;
  status: string;
  date: string;
}

const HiringTracker = () => {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditingName] = useState('');
  const [editRole, setEditingRole] = useState('');

  useEffect(() => {
    fetchCandidates();
  }, []);

  const fetchCandidates = async () => {
    try {
      const res = await fetch('/api/hiring/candidates');
      const data = await res.json();
      setCandidates(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const updateCandidate = async (id: string, updates: Partial<Candidate>) => {
    const candidate = candidates.find(c => c.id === id);
    if (!candidate) return;

    const updatedCandidate = { ...candidate, ...updates };
    
    try {
      await fetch(`/api/hiring/candidates/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedCandidate)
      });
      fetchCandidates();
      setEditingId(null);
    } catch (err) {
      console.error(err);
    }
  };

  const startEditing = (c: Candidate) => {
    setEditingId(c.id);
    setEditingName(c.name);
    setEditingRole(c.role);
  };

  const statuses = ['Sourced', 'Applied', 'Interviewed', 'Offer', 'Hired'];

  if (loading) return <div className="text-center py-12 text-brand-secondary italic">Loading pipeline...</div>;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-brand-charcoal">Hiring Pipeline</h2>
        <button className="bg-brand-primary text-white px-6 py-3 rounded-xl font-bold hover:bg-brand-primary/90 transition-all flex items-center shadow-lg shadow-brand-primary/20 active:scale-95">
          <UserPlus size={20} className="mr-2" /> Add Candidate
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 overflow-x-auto pb-4">
        {statuses.map(status => (
          <div key={status} className="min-w-[240px]">
            <div className="flex items-center justify-between mb-4 px-2">
              <h3 className="font-bold text-brand-secondary text-[10px] uppercase tracking-widest">{status}</h3>
              <span className="bg-brand-bg-soft text-brand-charcoal text-[10px] font-black px-2 py-0.5 rounded-full">
                {candidates.filter(c => c.status === status).length}
              </span>
            </div>
            
            <div className="space-y-3 bg-brand-bg-soft/20 p-3 rounded-2xl border border-brand-bg-soft/50 min-h-[500px]">
              {candidates.filter(c => c.status === status).map(candidate => (
                <div key={candidate.id} className="bg-white p-4 rounded-xl border border-brand-bg-soft shadow-sm hover:shadow-md transition-all group relative">
                  {editingId === candidate.id ? (
                    <div className="space-y-3">
                      <input 
                        value={editName}
                        onChange={(e) => setEditingName(e.target.value)}
                        className="w-full text-sm font-bold border-b border-brand-primary outline-none"
                      />
                      <input 
                        value={editRole}
                        onChange={(e) => setEditingRole(e.target.value)}
                        className="w-full text-xs border-b border-brand-bg-soft outline-none"
                      />
                      <div className="flex justify-end space-x-2 pt-2">
                        <button onClick={() => setEditingId(null)} className="p-1 text-red-500 hover:bg-red-50 rounded"><X size={14} /></button>
                        <button onClick={() => updateCandidate(candidate.id, { name: editName, role: editRole })} className="p-1 text-green-500 hover:bg-green-50 rounded"><Check size={14} /></button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex justify-between items-start mb-1">
                        <p className="font-bold text-brand-charcoal text-sm group-hover:text-brand-primary transition-colors">{candidate.name}</p>
                        <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => startEditing(candidate)} className="p-1 text-brand-secondary hover:text-brand-charcoal"><Edit2 size={12} /></button>
                        </div>
                      </div>
                      <p className="text-[11px] font-medium text-brand-secondary mb-3">{candidate.role}</p>
                      
                      <div className="flex items-center justify-between">
                         <div className="flex items-center text-[9px] font-bold text-brand-secondary/60">
                           <Clock size={10} className="mr-1" /> {new Date(candidate.date).toLocaleDateString()}
                         </div>
                         <select 
                           value={candidate.status}
                           onChange={(e) => updateCandidate(candidate.id, { status: e.target.value })}
                           className="text-[9px] font-black uppercase tracking-widest bg-brand-bg-soft/50 border-none rounded px-1.5 py-0.5 outline-none cursor-pointer hover:bg-brand-bg-soft"
                         >
                           {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                         </select>
                      </div>
                    </>
                  )}
                </div>
              ))}
              
              <button className="w-full py-3 border-2 border-dashed border-brand-bg-soft rounded-xl text-brand-secondary/60 hover:text-brand-primary hover:border-brand-primary/50 transition-all text-[10px] font-black uppercase tracking-widest">
                + Drop Candidate
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HiringTracker;
