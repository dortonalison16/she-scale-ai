import { useState, useEffect } from 'react';
import { Share2, Copy, Check, Users, TrendingUp, ExternalLink, ShieldCheck, Wallet } from 'lucide-react';

const AffiliateSystem = () => {
  const [user, setUser] = useState<any>(null);
  const [referrals, setReferrals] = useState<any[]>([]);
  const [copied, setCopied] = useState(false);
  const [isAssetModalOpen, setIsAssetModalOpen] = useState(false);

  const assets = [
    { name: 'IG Story Template', url: '/api/assets/design/affiliate_asset_ig_story.png', type: 'Image' },
    { name: 'LinkedIn / Post Template', url: '/api/assets/design/affiliate_asset_linkedin.png', type: 'Image' },
    { name: 'I Just Joined Sprint', url: '/api/assets/design/phase5_marketing/affiliate_templates/affiliate_joined_sprint.png', type: 'Image' },
    { name: 'Launch Success Post', url: '/api/assets/design/phase5_marketing/affiliate_templates/affiliate_launch_success.png', type: 'Image' },
    { name: 'Referral CTA', url: '/api/assets/design/phase5_marketing/affiliate_templates/affiliate_referral_cta.png', type: 'Image' },
    { name: 'Only 5 Spots Left', url: '/assets/urgency/spot_count_5.png', type: 'Urgency' },
    { name: 'Only 3 Spots Left', url: '/assets/urgency/spot_count_3.png', type: 'Urgency' },
    { name: 'Final 24 Hours', url: '/assets/urgency/spot_count_24h.png', type: 'Urgency' },
    { name: 'Early Bird Pricing', url: '/assets/urgency/pricing_early_bird.png', type: 'Urgency' },
    { name: 'Price Increasing', url: '/assets/urgency/pricing_increase.png', type: 'Urgency' },
    { name: 'Sprint Launch Banner', url: '/assets/urgency/email_banner_launch.png', type: 'Email Banner' },
    { name: 'Sprint Value Banner', url: '/assets/urgency/email_banner_value.png', type: 'Email Banner' },
    { name: 'Mastermind Teaser', url: '/assets/urgency/mastermind_teaser.png', type: 'Elite Teaser' },
    { name: 'Affiliate Promo Graphic', url: '/assets/urgency/affiliate_promo.png', type: 'Shareable' },
    { name: 'Sprint Sales Page Hero', url: '/assets/urgency/sprint_sales_hero.png', type: 'Sales' },
    { name: 'Sprint Final Call', url: '/assets/urgency/sprint_final_call.png', type: 'Urgency' },
    { name: 'Share Kit (Captions)', url: '/shared/ambassador_share_kit.md', type: 'Guide' },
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
    clicks: 124, // Mocked for now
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
      {/* V2 Affiliate Hero (Studio Dark) */}
      <div className="bg-[#0A0A0A] text-white p-12 rounded-[3rem] relative overflow-hidden border border-white/5 shadow-2xl">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-primary/5 blur-[120px]"></div>
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center space-x-2 bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-[0.2em]">
              <ShieldCheck size={12} />
              <span>Partner Ecosystem</span>
            </div>
            <h3 className="text-5xl font-black leading-[1.1] tracking-tight">
              Scale your income by <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-purple-400">sharing the mission.</span>
            </h3>
            <p className="text-white/40 font-medium leading-relaxed max-w-md text-lg">
              Earn high-ticket commissions for every founder you bring into the SheScale ecosystem.
            </p>
            <div className="flex items-center space-x-6">
               <div className="flex flex-col">
                  <span className="text-white font-black text-2xl">20%</span>
                  <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Recurring Monthly</span>
               </div>
               <div className="w-px h-10 bg-white/10"></div>
               <div className="flex flex-col">
                  <span className="text-brand-primary font-black text-2xl">$500</span>
                  <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Per Elite Sprint</span>
               </div>
            </div>
          </div>
          
          <div className="bg-white/[0.03] backdrop-blur-3xl border border-white/10 p-10 rounded-[2.5rem] space-y-8 shadow-2xl">
             <div className="space-y-4">
                <div className="flex justify-between items-center">
                   <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30">Your Elite ID Link</label>
                   <span className="text-[9px] font-black bg-green-500/10 text-green-500 px-2 py-1 rounded uppercase">Active</span>
                </div>
                <div className="flex space-x-3">
                   <div className="flex-1 bg-white/5 border border-white/5 p-4 rounded-2xl font-mono text-sm text-white/60 overflow-hidden truncate">
                      {referralLink}
                   </div>
                   <button 
                    onClick={copyToClipboard}
                    className={`p-4 rounded-2xl transition-all flex-shrink-0 shadow-lg ${copied ? 'bg-green-500 text-white' : 'bg-brand-primary text-white hover:shadow-[0_0_20px_rgba(191,0,255,0.4)]'}`}
                   >
                     {copied ? <Check size={20} /> : <Copy size={20} />}
                   </button>
                </div>
             </div>
             <div className="grid grid-cols-2 gap-4">
                <a href="/shared/ambassador_share_kit.md" target="_blank" className="bg-white text-brand-charcoal py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center hover:bg-white/90 transition-all active:scale-95">
                   <Share2 size={16} className="mr-2" /> Share Kit
                </a>
                <button 
                  onClick={() => setIsAssetModalOpen(true)}
                  className="bg-white/5 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center hover:bg-white/10 transition-all border border-white/10 active:scale-95"
                >
                   Asset Kit <ExternalLink size={14} className="ml-2" />
                </button>
             </div>
          </div>
        </div>
      </div>

      {/* V2 Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-[2rem] border border-brand-bg-soft shadow-sm space-y-6 group hover:border-brand-primary/20 transition-all">
           <div className="flex items-center justify-between">
              <div className="p-4 bg-brand-bg-soft rounded-[1.2rem] text-brand-secondary group-hover:text-brand-primary transition-colors"><TrendingUp size={28} /></div>
              <div className="text-right">
                 <div className="text-xs font-black text-green-500">+12%</div>
                 <div className="text-[9px] font-bold text-brand-secondary uppercase">Vs Last Month</div>
              </div>
           </div>
           <div>
              <div className="text-4xl font-black text-brand-charcoal tracking-tight">{stats.clicks}</div>
              <div className="text-[10px] font-black text-brand-secondary uppercase tracking-[0.2em] mt-2">Unique Clicks</div>
           </div>
        </div>

        <div className="bg-white p-8 rounded-[2rem] border border-brand-bg-soft shadow-sm space-y-6 group hover:border-brand-primary/20 transition-all">
           <div className="flex items-center justify-between">
              <div className="p-4 bg-brand-bg-soft rounded-[1.2rem] text-brand-primary"><Users size={28} /></div>
              <div className="text-right">
                 <div className="text-xs font-black text-brand-primary">4.2%</div>
                 <div className="text-[9px] font-bold text-brand-secondary uppercase">Conversion</div>
              </div>
           </div>
           <div>
              <div className="text-4xl font-black text-brand-charcoal tracking-tight">{stats.signups}</div>
              <div className="text-[10px] font-black text-brand-secondary uppercase tracking-[0.2em] mt-2">Acquired Members</div>
           </div>
        </div>

        <div className="bg-white p-8 rounded-[2rem] border border-brand-bg-soft shadow-sm space-y-6 group hover:border-brand-primary/20 transition-all">
           <div className="flex items-center justify-between">
              <div className="p-4 bg-brand-primary/10 rounded-[1.2rem] text-brand-primary"><Wallet size={28} /></div>
              <div className="text-right">
                 <div className="text-[10px] font-black text-brand-primary uppercase bg-brand-primary/5 px-2 py-1 rounded">Next Payout: July 1</div>
              </div>
           </div>
           <div>
              <div className="text-4xl font-black text-brand-charcoal tracking-tight font-montserrat">${stats.commissions.toLocaleString()}</div>
              <div className="text-[10px] font-black text-brand-secondary uppercase tracking-[0.2em] mt-2">Unpaid Commissions</div>
           </div>
        </div>
      </div>

      {/* Activity Table */}
      <div className="bg-white rounded-[2.5rem] border border-brand-bg-soft shadow-sm overflow-hidden">
         <div className="p-10 border-b border-brand-bg-soft flex justify-between items-center bg-brand-bg-soft/10">
            <div>
               <h4 className="font-black text-xl text-brand-charcoal">Conversion Ledger</h4>
               <p className="text-xs text-brand-secondary mt-1 font-medium">Real-time referral tracking and status.</p>
            </div>
            <button className="bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest px-6 py-3 rounded-xl hover:bg-slate-800 transition-all">Export Report</button>
         </div>
         <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
               <thead>
                  <tr className="bg-brand-bg-soft/30">
                     <th className="px-10 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-brand-secondary">Onboarded User</th>
                     <th className="px-10 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-brand-secondary">Product Tier</th>
                     <th className="px-10 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-brand-secondary">Settlement Status</th>
                     <th className="px-10 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-brand-secondary text-right">Commission</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-brand-bg-soft">
                  {referrals.map((row, i) => (
                    <tr key={i} className="hover:bg-brand-bg-soft/20 transition-all group">
                       <td className="px-10 py-8">
                          <div className="flex items-center space-x-3">
                             <div className="w-10 h-10 rounded-full bg-brand-bg-soft flex items-center justify-center font-black text-brand-secondary text-xs">{row.referred_id[0]}</div>
                             <div>
                                <div className="font-black text-brand-charcoal text-sm">{row.referred_id}</div>
                                <div className="text-[10px] text-brand-secondary font-bold">{new Date(row.created_at).toLocaleDateString()}</div>
                             </div>
                          </div>
                       </td>
                       <td className="px-10 py-8">
                          <span className={`text-[9px] font-black px-3 py-1.5 rounded-lg uppercase tracking-widest ${row.tier === 'Sprint' ? 'bg-brand-primary/10 text-brand-primary border border-brand-primary/20' : 'bg-brand-bg-soft text-brand-secondary'}`}>
                             {row.tier}
                          </span>
                       </td>
                       <td className="px-10 py-8">
                          <div className="flex items-center space-x-2">
                             <div className={`w-2 h-2 rounded-full ${row.status === 'Paid' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]' : 'bg-yellow-500'}`}></div>
                             <span className="text-xs font-black text-brand-charcoal uppercase tracking-tighter">{row.status}</span>
                          </div>
                       </td>
                       <td className="px-10 py-8 text-right font-montserrat font-black text-lg text-brand-charcoal group-hover:text-brand-primary transition-colors">${Number(row.commission).toFixed(2)}</td>
                    </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </div>

      {/* Asset Library Modal */}
      {isAssetModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsAssetModalOpen(false)}></div>
          <div className="relative bg-white border border-brand-bg-soft w-full max-w-4xl rounded-[2.5rem] p-10 shadow-2xl animate-in fade-in zoom-in-95 duration-300 overflow-hidden max-h-[90vh] flex flex-col">
             <div className="flex justify-between items-center mb-8 flex-shrink-0">
                <div>
                   <h3 className="text-3xl font-black text-brand-charcoal">Affiliate <span className="text-brand-primary">Asset Suite</span></h3>
                   <p className="text-brand-secondary font-medium mt-1">High-converting templates to share SheScale with your network.</p>
                </div>
                <button onClick={() => setIsAssetModalOpen(false)} className="p-3 bg-brand-bg-soft rounded-full hover:bg-brand-bg-soft/70 transition-colors">
                   <Users size={20} className="text-brand-secondary" />
                </button>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-y-auto pr-2 custom-scrollbar">
                {assets.map((asset, i) => (
                  <div key={i} className="bg-brand-bg-soft/30 border border-brand-bg-soft rounded-3xl p-6 space-y-4 group hover:border-brand-primary/20 transition-all flex flex-col">
                     <div className="aspect-[4/5] bg-white rounded-2xl overflow-hidden border border-brand-bg-soft relative">
                        <img src={asset.url} alt={asset.name} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-brand-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                           <a href={asset.url} download className="p-4 bg-white rounded-full text-brand-charcoal hover:scale-110 transition-transform">
                              <Share2 size={24} />
                           </a>
                        </div>
                     </div>
                     <div className="flex-1">
                        <h4 className="font-black text-brand-charcoal text-sm">{asset.name}</h4>
                        <p className="text-[10px] text-brand-secondary font-bold uppercase tracking-widest mt-1">{asset.type} Asset</p>
                     </div>
                     <button 
                        onClick={() => window.open(asset.url, '_blank')}
                        className="w-full py-3 bg-white border border-brand-bg-soft rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-brand-bg-soft transition-all"
                     >
                        Download Full Res
                     </button>
                  </div>
                ))}
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AffiliateSystem;
