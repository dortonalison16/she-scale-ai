import { useState, useEffect } from 'react';
import { Share2, Copy, Check, Users, TrendingUp, ExternalLink, ShieldCheck, Wallet, Download, Star, Gift, Sparkles, Crown, ArrowRight } from 'lucide-react';

const AffiliateSystem = () => {
  const [user, setUser] = useState<any>(null);
  const [referrals, setReferrals] = useState<any[]>([]);
  const [copied, setCopied] = useState(false);
  const [isAssetModalOpen, setIsAssetModalOpen] = useState(false);

  const assetCategories = [
    {
      name: 'Social Templates',
      color: 'from-brand-primary to-purple-500',
      items: [
        { name: 'IG Story - "I Just Joined"', type: 'Story', gradient: 'from-purple-600 to-pink-500' },
        { name: 'LinkedIn Post Template', type: 'Post', gradient: 'from-blue-600 to-purple-600' },
        { name: 'Launch Success Graphic', type: 'Post', gradient: 'from-emerald-500 to-teal-600' },
        { name: 'Referral CTA Square', type: 'Square', gradient: 'from-amber-500 to-orange-600' },
      ]
    },
    {
      name: 'Urgency Assets',
      color: 'from-rose-500 to-amber-500',
      items: [
        { name: 'Only 5 Spots Left', type: 'Urgency', gradient: 'from-red-600 to-rose-500' },
        { name: 'Only 3 Spots Left', type: 'Urgency', gradient: 'from-red-600 to-orange-500' },
        { name: 'Final 24 Hours', type: 'Urgency', gradient: 'from-red-700 to-red-500' },
        { name: 'Price Increasing Soon', type: 'Urgency', gradient: 'from-amber-600 to-red-500' },
      ]
    },
    {
      name: 'Banners & Sales',
      color: 'from-brand-primary to-violet-600',
      items: [
        { name: 'Sprint Launch Banner', type: 'Email', gradient: 'from-brand-primary to-purple-700' },
        { name: 'Sprint Value Banner', type: 'Email', gradient: 'from-brand-primary to-fuchsia-600' },
        { name: 'Sprint Sales Page Hero', type: 'Sales', gradient: 'from-purple-800 to-brand-primary' },
        { name: 'Final Call Graphic', type: 'Urgency', gradient: 'from-violet-700 to-brand-primary' },
      ]
    },
    {
      name: 'Elite Teasers',
      color: 'from-yellow-400 to-amber-600',
      items: [
        { name: 'Mastermind Teaser', type: 'Elite', gradient: 'from-yellow-400 to-amber-600' },
        { name: 'Affiliate Promo Graphic', type: 'Shareable', gradient: 'from-brand-primary to-violet-500' },
        { name: 'Share Kit Captions Guide', type: 'Guide', gradient: 'from-slate-700 to-slate-900' },
        { name: 'Early Bird Pricing', type: 'Urgency', gradient: 'from-emerald-500 to-brand-primary' },
      ]
    }
  ];

  useEffect(() => {
    fetch('/api/users/me')
      .then(res => res.json())
      .then(data => {
        setUser(data);
        if (data.id) fetchReferrals(data.id);
      });
  }, []);

  const fetchReferrals = async (userId: string) => {
    const res = await fetch(`/api/affiliate/referrals/${userId}`);
    const data = await res.json();
    setReferrals(data);
  };

  const stats = {
    clicks: 124,
    signups: referrals.length,
    commissions: referrals.reduce((sum, ref) => sum + (ref.status === 'Paid' ? 0 : ref.commission), 0)
  };

  const referralLink = `${window.location.origin}/?ref=${user?.id?.substring(0, 8) || 'elite'}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-10">
      {/* V2 Affiliate Hero — Premium White/Glassmorphism */}
      <div className="bg-white/90 backdrop-blur-xl p-12 rounded-[3rem] relative overflow-hidden border border-brand-bg-soft/60 shadow-xl shadow-brand-primary/5">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-primary/5 blur-[140px] rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-300/10 blur-[120px] rounded-full"></div>
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center space-x-2 bg-brand-primary/5 border border-brand-primary/15 text-brand-primary text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-[0.2em]">
              <Sparkles size={12} />
              <span>Partner Ecosystem</span>
            </div>
            <h3 className="text-5xl font-black leading-[1.1] tracking-tight text-brand-charcoal">
              Scale your income by <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-purple-500">sharing the mission.</span>
            </h3>
            <p className="text-brand-secondary font-medium leading-relaxed max-w-md text-lg">
              Earn high-ticket commissions for every founder you bring into the SheScale ecosystem — passive income that grows with your influence.
            </p>
            <div className="flex items-center space-x-8">
               <div className="flex flex-col bg-brand-bg-soft/40 p-4 rounded-2xl">
                  <span className="text-brand-secondary text-[10px] font-black uppercase tracking-widest">Recurring</span>
                  <span className="text-brand-charcoal font-black text-3xl">20%</span>
                  <span className="text-[9px] font-bold text-brand-secondary uppercase tracking-widest">Monthly Engine</span>
               </div>
               <div className="w-px h-14 bg-brand-bg-soft"></div>
               <div className="flex flex-col bg-brand-primary/5 p-4 rounded-2xl border border-brand-primary/10">
                  <span className="text-brand-primary text-[10px] font-black uppercase tracking-widest">Per Sprint</span>
                  <span className="text-brand-primary font-black text-3xl">$500</span>
                  <span className="text-[9px] font-bold text-brand-secondary uppercase tracking-widest">One-Time Commission</span>
               </div>
            </div>
          </div>
          
          <div className="bg-white/70 backdrop-blur-2xl border border-brand-bg-soft/70 p-10 rounded-[2.5rem] space-y-8 shadow-2xl shadow-brand-primary/5">
             <div className="space-y-4">
                <div className="flex justify-between items-center">
                   <label className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-secondary">Your Elite Referral Link</label>
                   <span className="text-[9px] font-black bg-brand-primary/5 text-brand-primary px-3 py-1.5 rounded-full uppercase border border-brand-primary/15 flex items-center">
                      <Star size={10} className="mr-1" /> Active
                   </span>
                </div>
                <div className="flex space-x-3">
                   <div className="flex-1 bg-brand-bg-soft/30 border border-brand-bg-soft/60 p-4 rounded-2xl font-mono text-sm text-brand-secondary/80 overflow-hidden truncate">
                      {referralLink}
                   </div>
                   <button 
                    onClick={copyToClipboard}
                    className={`p-4 rounded-2xl transition-all flex-shrink-0 shadow-lg ${copied ? 'bg-green-500 text-white' : 'bg-brand-primary text-white hover:shadow-[0_0_25px_rgba(191,0,255,0.3)] hover:scale-105 active:scale-95'}`}
                   >
                     {copied ? <Check size={20} /> : <Copy size={20} />}
                   </button>
                </div>
             </div>
             <div className="grid grid-cols-2 gap-4">
                <a href="/shared/ambassador_share_kit.md" target="_blank" className="bg-brand-primary text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center hover:bg-brand-primary/90 transition-all active:scale-95 shadow-lg shadow-brand-primary/20">
                   <Gift size={16} className="mr-2" /> Share Kit
                </a>
                <button 
                  onClick={() => setIsAssetModalOpen(true)}
                  className="bg-brand-bg-soft/40 text-brand-charcoal py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center hover:bg-brand-bg-soft/70 transition-all border border-brand-bg-soft/50 active:scale-95"
                >
                   <Crown size={14} className="mr-2" /> Asset Vault
                </button>
             </div>
          </div>
        </div>
      </div>

      {/* V2 Stats Grid — Glass Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white/80 backdrop-blur-md p-8 rounded-[2rem] border border-brand-bg-soft/50 shadow-sm space-y-6 group hover:border-brand-primary/20 hover:shadow-lg hover:shadow-brand-primary/5 transition-all duration-300">
           <div className="flex items-center justify-between">
              <div className="p-4 bg-brand-bg-soft/30 rounded-[1.2rem] text-brand-secondary group-hover:text-brand-primary transition-colors"><TrendingUp size={28} /></div>
              <div className="text-right">
                 <div className="text-xs font-black text-green-600">+12%</div>
                 <div className="text-[9px] font-bold text-brand-secondary uppercase">Vs Last Month</div>
              </div>
           </div>
           <div>
              <div className="text-4xl font-black text-brand-charcoal tracking-tight">{stats.clicks}</div>
              <div className="text-[10px] font-black text-brand-secondary uppercase tracking-[0.2em] mt-2">Unique Clicks</div>
           </div>
           <div className="w-full bg-brand-bg-soft/30 rounded-full h-1.5 overflow-hidden">
              <div className="bg-gradient-to-r from-brand-primary to-purple-500 h-1.5 rounded-full" style={{ width: `${Math.min(stats.clicks/2, 100)}%` }}></div>
           </div>
        </div>

        <div className="bg-white/80 backdrop-blur-md p-8 rounded-[2rem] border border-brand-bg-soft/50 shadow-sm space-y-6 group hover:border-brand-primary/20 hover:shadow-lg hover:shadow-brand-primary/5 transition-all duration-300">
           <div className="flex items-center justify-between">
              <div className="p-4 bg-brand-primary/5 rounded-[1.2rem] text-brand-primary"><Users size={28} /></div>
              <div className="text-right">
                 <div className="text-xs font-black text-brand-primary">4.2%</div>
                 <div className="text-[9px] font-bold text-brand-secondary uppercase">Conversion</div>
              </div>
           </div>
           <div>
              <div className="text-4xl font-black text-brand-charcoal tracking-tight">{stats.signups}</div>
              <div className="text-[10px] font-black text-brand-secondary uppercase tracking-[0.2em] mt-2">Acquired Members</div>
           </div>
           <div className="w-full bg-brand-bg-soft/30 rounded-full h-1.5 overflow-hidden">
              <div className="bg-gradient-to-r from-brand-primary to-purple-500 h-1.5 rounded-full" style={{ width: `${Math.min(stats.signups * 10, 100)}%` }}></div>
           </div>
        </div>

        <div className="bg-white/80 backdrop-blur-md p-8 rounded-[2rem] border border-brand-bg-soft/50 shadow-sm space-y-6 group hover:border-brand-primary/20 hover:shadow-lg hover:shadow-brand-primary/5 transition-all duration-300">
           <div className="flex items-center justify-between">
              <div className="p-4 bg-brand-primary/5 rounded-[1.2rem] text-brand-primary"><Wallet size={28} /></div>
              <div className="text-right">
                 <div className="text-[10px] font-black text-brand-primary uppercase bg-brand-primary/5 px-3 py-1.5 rounded-full border border-brand-primary/10">Next: July 1</div>
              </div>
           </div>
           <div>
              <div className="text-4xl font-black text-brand-charcoal tracking-tight font-montserrat">${stats.commissions.toLocaleString()}</div>
              <div className="text-[10px] font-black text-brand-secondary uppercase tracking-[0.2em] mt-2">Unpaid Commissions</div>
           </div>
           <div className="w-full bg-brand-bg-soft/30 rounded-full h-1.5 overflow-hidden">
              <div className="bg-gradient-to-r from-green-400 to-emerald-500 h-1.5 rounded-full" style={{ width: `${Math.min(stats.commissions * 5, 100)}%` }}></div>
           </div>
        </div>
      </div>

      {/* Activity Table */}
      <div className="bg-white/80 backdrop-blur-md rounded-[2.5rem] border border-brand-bg-soft/50 shadow-sm overflow-hidden">
         <div className="p-8 border-b border-brand-bg-soft/50 flex justify-between items-center bg-brand-bg-soft/10">
            <div>
               <h4 className="font-black text-xl text-brand-charcoal">Conversion Ledger</h4>
               <p className="text-xs text-brand-secondary mt-1 font-medium">Real-time referral tracking and payout status.</p>
            </div>
            <button className="bg-brand-charcoal text-white text-[10px] font-black uppercase tracking-widest px-6 py-3 rounded-xl hover:bg-brand-charcoal/90 transition-all active:scale-95">
               <Download size={14} className="mr-2 inline" /> Export CSV
            </button>
         </div>
         <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
               <thead>
                  <tr className="bg-brand-bg-soft/20">
                     <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-brand-secondary">Referred Member</th>
                     <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-brand-secondary">Product</th>
                     <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-brand-secondary">Status</th>
                     <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-brand-secondary text-right">Commission</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-brand-bg-soft/30">
                  {referrals.length === 0 && (
                    <tr>
                      <td colSpan={4} className="px-8 py-16 text-center">
                        <div className="flex flex-col items-center space-y-4">
                          <div className="w-16 h-16 bg-brand-bg-soft/30 rounded-full flex items-center justify-center">
                            <Users size={28} className="text-brand-secondary" />
                          </div>
                          <p className="text-brand-secondary font-bold text-sm">No referrals yet. Share your link to get started!</p>
                          <p className="text-[10px] text-brand-secondary/60">You earn 20% monthly recurring + $500 per Sprint referral.</p>
                        </div>
                      </td>
                    </tr>
                  )}
                  {referrals.map((row, i) => (
                    <tr key={i} className="hover:bg-brand-bg-soft/10 transition-all group">
                       <td className="px-8 py-6">
                          <div className="flex items-center space-x-3">
                             <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-primary to-purple-500 flex items-center justify-center font-black text-white text-xs shadow-sm">
                               {row.referred_id[0].toUpperCase()}
                             </div>
                             <div>
                                <div className="font-black text-brand-charcoal text-sm">{row.referred_id}</div>
                                <div className="text-[10px] text-brand-secondary font-bold">{new Date(row.created_at).toLocaleDateString()}</div>
                             </div>
                          </div>
                       </td>
                       <td className="px-8 py-6">
                          <span className={`text-[9px] font-black px-3 py-1.5 rounded-lg uppercase tracking-widest ${row.tier === 'Sprint' ? 'bg-brand-primary/5 text-brand-primary border border-brand-primary/15' : 'bg-brand-bg-soft/30 text-brand-secondary border border-brand-bg-soft/50'}`}>
                             {row.tier || 'Engine'}
                          </span>
                       </td>
                       <td className="px-8 py-6">
                          <div className="flex items-center space-x-2">
                             <div className={`w-2 h-2 rounded-full ${row.status === 'Paid' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.3)]' : 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.3)]'}`}></div>
                             <span className="text-xs font-black text-brand-charcoal uppercase tracking-tighter">{row.status}</span>
                          </div>
                       </td>
                       <td className="px-8 py-6 text-right font-montserrat font-black text-lg text-brand-charcoal group-hover:text-brand-primary transition-colors">${Number(row.commission).toFixed(2)}</td>
                    </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </div>

      {/* ═══════════════════════════════════════════════
          PREMIUM ASSET VAULT — REDESIGNED ELITE SUITE
          ═══════════════════════════════════════════════ */}
      {isAssetModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={() => setIsAssetModalOpen(false)}></div>
          <div className="relative bg-white/95 backdrop-blur-xl border border-brand-bg-soft/70 w-full max-w-6xl rounded-[2.5rem] p-8 shadow-2xl animate-in fade-in zoom-in-95 duration-300 overflow-hidden max-h-[90vh] flex flex-col">
             
             {/* Modal Header */}
             <div className="flex justify-between items-center mb-8 flex-shrink-0">
                <div>
                   <div className="flex items-center space-x-2 mb-2">
                      <span className="bg-brand-primary/5 text-brand-primary text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest border border-brand-primary/15">Elite Access</span>
                   </div>
                   <h3 className="text-3xl font-black text-brand-charcoal">
                      Affiliate <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-purple-500">Asset Vault</span>
                   </h3>
                   <p className="text-brand-secondary font-medium mt-1 text-sm">Premium marketing assets — ready to download and share.</p>
                </div>
                <button onClick={() => setIsAssetModalOpen(false)} className="p-3 bg-brand-bg-soft/30 rounded-2xl hover:bg-brand-bg-soft/60 transition-all active:scale-95">
                   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-brand-secondary"><path d="M18 6L6 18M6 6l12 12"/></svg>
                </button>
             </div>

             {/* Asset Grid by Category */}
             <div className="overflow-y-auto pr-2 custom-scrollbar space-y-8">
                {assetCategories.map((category, catIdx) => (
                  <div key={catIdx}>
                     <div className="flex items-center space-x-3 mb-4">
                        <div className={`h-3 w-3 rounded-full bg-gradient-to-br ${category.color}`}></div>
                        <h4 className="font-black text-sm text-brand-charcoal uppercase tracking-widest">{category.name}</h4>
                        <div className="flex-1 border-t border-brand-bg-soft/50"></div>
                        <span className="text-[9px] font-black text-brand-secondary uppercase">{category.items.length} assets</span>
                     </div>
                     <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {category.items.map((asset, i) => (
                          <div key={i} className="group relative bg-white border border-brand-bg-soft/50 rounded-2xl overflow-hidden hover:shadow-lg hover:border-brand-primary/20 transition-all duration-300 hover:-translate-y-0.5">
                             {/* Gradient Preview */}
                             <div className={`aspect-[4/3] bg-gradient-to-br ${asset.gradient} relative overflow-hidden`}>
                                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                   <div className="p-3 bg-white/90 backdrop-blur-sm rounded-full text-brand-charcoal hover:scale-110 transition-transform shadow-lg">
                                      <Download size={20} />
                                   </div>
                                </div>
                                {/* Decorative overlay */}
                                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/40 to-transparent">
                                   <div className="flex items-center space-x-2">
                                      <div className="w-1.5 h-1.5 rounded-full bg-white/80"></div>
                                      <div className="w-1.5 h-1.5 rounded-full bg-white/50"></div>
                                      <div className="w-1.5 h-1.5 rounded-full bg-white/30"></div>
                                   </div>
                                </div>
                                {/* Diagonal shine */}
                                <div className="absolute -top-8 -right-8 w-16 h-16 bg-white/10 rotate-45"></div>
                             </div>
                             {/* Asset Info */}
                             <div className="p-3 space-y-2">
                                <h5 className="font-black text-xs text-brand-charcoal leading-tight line-clamp-2">{asset.name}</h5>
                                <div className="flex items-center justify-between">
                                   <span className="text-[8px] font-black text-brand-secondary uppercase tracking-widest bg-brand-bg-soft/30 px-2 py-0.5 rounded-full">{asset.type}</span>
                                   <button className="text-[9px] font-black text-brand-primary hover:text-brand-primary/80 transition-colors uppercase tracking-wider">
                                      Download
                                   </button>
                                </div>
                             </div>
                          </div>
                        ))}
                     </div>
                  </div>
                ))}
             </div>

             {/* Modal Footer */}
             <div className="flex-shrink-0 mt-6 pt-6 border-t border-brand-bg-soft/50 flex justify-between items-center">
                <div className="flex items-center space-x-2">
                   <Sparkles size={14} className="text-brand-primary" />
                   <span className="text-[10px] font-black text-brand-secondary uppercase tracking-widest">16 premium assets in your vault</span>
                </div>
                <div className="flex space-x-3">
                   <button onClick={() => setIsAssetModalOpen(false)} className="text-[10px] font-black text-brand-secondary uppercase tracking-widest px-4 py-2 rounded-xl hover:bg-brand-bg-soft/30 transition-all">
                      Close
                   </button>
                   <a href="/shared/ambassador_share_kit.md" target="_blank" className="text-[10px] font-black text-white uppercase tracking-widest px-5 py-2.5 rounded-xl bg-brand-primary hover:bg-brand-primary/90 transition-all flex items-center shadow-lg shadow-brand-primary/20">
                      <ArrowRight size={12} className="mr-1.5" /> Full Share Kit
                   </a>
                </div>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AffiliateSystem;