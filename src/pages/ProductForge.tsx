import { useState } from 'react';
import { jsPDF } from 'jspdf';
import { Download, Sparkles, ChevronRight, ChevronLeft, Check, Palette, Type, Image as ImageIcon, Briefcase, Target, Zap, FileText, Layout, ArrowRight } from 'lucide-react';

const steps = [
  { id: 1, name: 'Expertise', description: 'Define your niche' },
  { id: 2, name: 'Ecosystem', description: 'Map your ladder' },
  { id: 3, name: 'Architect', description: 'Choose your offer' },
  { id: 4, name: 'Branding', description: 'Style your resource' },
  { id: 5, name: 'Forge', description: 'Finalize & Export' }
];

const ProductForge = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [title, setTitle] = useState('My Scale-Ready Strategy');
  const [content, setContent] = useState('');
  
  const [wizardData, setWizardData] = useState({
    expertise: '',
    niche: '',
    painPoint: '',
    branding: {
      font: 'helvetica',
      primaryColor: '#BF00FF',
      secondaryColor: '#708090'
    }
  });

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 5));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  const generateLadder = () => {
    const leads = 100;
    const lt_conv = 0.2;
    const core_conv = 0.15;
    const accel_conv = 0.1;
    
    const lt_revenue = (leads * lt_conv) * 27;
    const core_revenue = (leads * lt_conv * core_conv) * 297;
    const accel_revenue = (leads * lt_conv * core_conv * accel_conv) * 1997;
    const total_est = lt_revenue + core_revenue + accel_revenue;

    return {
      tiers: [
        { tier: 'Tier 1: FREE', name: wizardData.expertise ? `${wizardData.expertise} Quick-Start` : 'Lead Magnet', purpose: 'Attract', cta: 'Opt-in', price: '$0', icon: <Zap size={16} /> },
        { tier: 'Tier 2: LOW-TICKET', name: wizardData.niche ? `${wizardData.niche} Growth Kit` : 'Conversion Tool', purpose: 'Convert', cta: 'Upsell to Core', price: '$27', icon: <Target size={16} /> },
        { tier: 'Tier 3: CORE OFFER', name: wizardData.expertise ? `${wizardData.expertise} Mastery` : 'Transformation', purpose: 'Transform', cta: 'Offer Accelerator', price: '$297', icon: <Layout size={16} /> },
        { tier: 'Tier 4: HIGH-TICKET', name: 'Scale Intensive', purpose: 'Premiumize', cta: 'Apply for access', price: '$1,997+', icon: <Sparkles size={16} /> },
      ],
      projection: Math.round(total_est)
    };
  };

  const ladderData = generateLadder();

  const generateOffers = () => {
    const offer1 = {
      title: `The "${wizardData.niche}" Digital Operations Toolkit`,
      type: 'Template/Checklist',
      price: '$197',
      description: `A comprehensive plug-and-play toolkit designed for ${wizardData.niche} to solve ${wizardData.painPoint} and reclaim 10+ hours per week.`,
      content: `# ${wizardData.niche} Operations Toolkit\n\n## Phase 1: The Audit\nBefore you scale, you must audit. Use our proprietary 'Leak Detector' to find where your profit is escaping.\n\n## Phase 2: The Systems\n- Automated Lead Capture\n- Client Onboarding Workflow\n- Team Communication SOPs\n\n## Phase 3: The Scale\nOnce systems are stable, we inject the 'Growth Lever'...`
    };
    const offer2 = {
      title: `${wizardData.expertise} Business Masterclass`,
      type: 'Cohort Course',
      price: '$1,497',
      description: `A high-intensity 6-week cohort for ${wizardData.niche} looking to build a sustainable, systems-led ${wizardData.expertise} empire.`,
      content: `# ${wizardData.expertise} Masterclass\n\n## Curriculum Overview\nWeek 1: Foundations & High-Key Visibility\nWeek 2: Product Ecosystem Design\nWeek 3: The Automated Sales Engine\nWeek 4: Operations & Hiring (Aria Framework)\nWeek 5: Advanced Scaling Psychology\nWeek 6: The Exit-Ready Roadmap`
    };
    
    return [offer1, offer2];
  };

  const selectOffer = (offer: any) => {
    setTitle(offer.title);
    setContent(offer.content);
    nextStep();
  };

  const generatePDF = () => {
    const doc = new jsPDF();
    const { font, primaryColor } = wizardData.branding;
    
    // Header
    doc.setFillColor(primaryColor);
    doc.rect(0, 0, 210, 50, 'F');
    doc.setTextColor('#FFFFFF');
    doc.setFont(font, 'bold');
    doc.setFontSize(30);
    doc.text('SHESCALE AI', 20, 32);
    doc.setFontSize(10);
    doc.setFont(font, 'normal');
    doc.text('PREMIUM DIGITAL ASSET | FORGED BY ARIA', 20, 42);

    // Title
    doc.setTextColor('#111827');
    doc.setFont(font, 'bold');
    doc.setFontSize(24);
    doc.text(title.toUpperCase(), 20, 75);

    // Content
    doc.setFontSize(11);
    doc.setFont(font, 'normal');
    doc.setTextColor('#4B5563');
    const splitText = doc.splitTextToSize(content, 170);
    doc.text(splitText, 20, 95);

    // Footer
    doc.setFillColor('#F9FAFB');
    doc.rect(0, 277, 210, 20, 'F');
    doc.setFontSize(9);
    doc.setTextColor('#9CA3AF');
    doc.text(`© 2026 SheScale AI. All rights reserved. Generated for ${wizardData.niche} founders.`, 20, 289);
    
    doc.save(`${title.replace(/\s+/g, '_')}.pdf`);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-brand-charcoal tracking-tight">Product Architect Wizard <span className="text-brand-primary text-sm bg-brand-primary/10 px-3 py-1 rounded-full ml-4 uppercase tracking-[0.2em]">V3.0</span></h2>
          <p className="text-brand-secondary font-medium mt-1">Map your ecosystem and forge high-ticket digital assets.</p>
        </div>
        {currentStep === 5 && (
          <button 
            onClick={generatePDF}
            className="bg-brand-primary text-white px-8 py-4 rounded-2xl font-black shadow-xl shadow-brand-primary/30 hover:scale-[1.02] transition-all flex items-center group active:scale-95 uppercase tracking-widest text-xs"
          >
            <Download size={18} className="mr-3 group-hover:bounce" /> Export Asset
          </button>
        )}
      </div>

      {/* Progress Bar */}
      <div className="max-w-4xl mx-auto mb-16 px-4">
        <div className="relative">
          <div className="absolute top-1/2 left-0 w-full h-1 bg-brand-bg-soft -translate-y-1/2 rounded-full"></div>
          <div 
             className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-brand-primary to-[#9D00CC] -translate-y-1/2 transition-all duration-700 rounded-full"
             style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
          ></div>
          <div className="flex justify-between relative z-10">
            {steps.map((s) => (
              <div key={s.id} className="flex flex-col items-center">
                <div 
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-sm transition-all border-2 shadow-sm ${
                    currentStep >= s.id 
                      ? 'bg-white border-brand-primary text-brand-primary' 
                      : 'bg-white border-brand-bg-soft text-brand-secondary'
                  } ${currentStep === s.id ? 'scale-110 shadow-lg ring-4 ring-brand-primary/10' : ''}`}
                >
                  {currentStep > s.id ? <Check size={20} /> : s.id}
                </div>
                <div className="absolute top-14 text-center w-32">
                   <div className={`text-[10px] font-black uppercase tracking-widest ${currentStep >= s.id ? 'text-brand-charcoal' : 'text-brand-secondary/40'}`}>{s.name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Wizard Area */}
      <div className="bg-white/80 backdrop-blur-xl p-12 rounded-[3rem] border border-brand-bg-soft shadow-2xl min-h-[650px] flex flex-col relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-primary/5 blur-[120px] -z-10"></div>
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-purple-500/5 blur-[100px] -z-10"></div>

        <div className="relative z-10 flex-1 flex flex-col">
          {currentStep === 1 && (
            <div className="space-y-10 animate-in slide-in-from-right-4 duration-500 flex-1">
              <div className="max-w-xl mx-auto text-center space-y-4">
                <div className="w-16 h-16 bg-brand-primary/10 rounded-[1.5rem] flex items-center justify-center mx-auto mb-4 border border-brand-primary/20">
                  <Sparkles className="text-brand-primary" size={32} />
                </div>
                <h3 className="text-3xl font-black text-brand-charcoal uppercase tracking-tighter">Define the Niche</h3>
                <p className="text-brand-secondary text-sm font-medium">Aria will use this profile to architect your scalable offer ecosystem.</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto pt-4">
                <div className="bg-white p-8 rounded-3xl border border-brand-bg-soft shadow-sm space-y-4">
                   <div className="flex items-center space-x-3 text-brand-primary">
                      <Briefcase size={18} />
                      <label className="text-[10px] font-black uppercase tracking-widest">Expertise Pillar</label>
                   </div>
                   <input 
                    type="text" 
                    placeholder="e.g. Operational Scaling"
                    value={wizardData.expertise}
                    onChange={(e) => setWizardData({...wizardData, expertise: e.target.value})}
                    className="w-full bg-brand-bg-soft/30 border border-brand-bg-soft rounded-2xl p-4 text-brand-charcoal font-bold focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all"
                  />
                </div>
                <div className="bg-white p-8 rounded-3xl border border-brand-bg-soft shadow-sm space-y-4">
                   <div className="flex items-center space-x-3 text-brand-primary">
                      <Target size={18} />
                      <label className="text-[10px] font-black uppercase tracking-widest">Target Cohort</label>
                   </div>
                   <input 
                    type="text" 
                    placeholder="e.g. Agency Owners"
                    value={wizardData.niche}
                    onChange={(e) => setWizardData({...wizardData, niche: e.target.value})}
                    className="w-full bg-brand-bg-soft/30 border border-brand-bg-soft rounded-2xl p-4 text-brand-charcoal font-bold focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all"
                  />
                </div>
                <div className="md:col-span-2 bg-white p-8 rounded-3xl border border-brand-bg-soft shadow-sm space-y-4">
                   <div className="flex items-center space-x-3 text-brand-primary">
                      <Zap size={18} />
                      <label className="text-[10px] font-black uppercase tracking-widest">The Burning Problem</label>
                   </div>
                   <textarea 
                    placeholder="Describe the biggest bottleneck your target cohort faces..."
                    value={wizardData.painPoint}
                    onChange={(e) => setWizardData({...wizardData, painPoint: e.target.value})}
                    className="w-full bg-brand-bg-soft/30 border border-brand-bg-soft rounded-2xl p-4 text-brand-charcoal font-bold focus:ring-2 focus:ring-brand-primary/20 outline-none h-32 resize-none transition-all"
                  />
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-10 animate-in slide-in-from-right-4 duration-500 flex-1">
               <div className="max-w-2xl mx-auto text-center space-y-4">
                  <h3 className="text-3xl font-black text-brand-charcoal uppercase tracking-tighter">Ecosystem Architect</h3>
                  <p className="text-brand-secondary text-sm font-medium">Aria has mapped your 4-tier value ladder to ensure maximum LTV.</p>
               </div>

               <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12 pt-10 pb-10">
                  <div className="lg:col-span-2 space-y-4">
                     {ladderData.tiers.slice().reverse().map((item, idx) => (
                        <div key={idx} className="flex items-center group">
                           <div className="w-48 text-right pr-6">
                              <p className="text-[10px] font-black text-brand-primary uppercase tracking-widest mb-1">{item.tier}</p>
                              <p className="text-2xl font-black text-brand-charcoal tracking-tighter">{item.price}</p>
                           </div>
                           <div className="flex-1 bg-white border border-brand-bg-soft p-6 rounded-2xl shadow-sm group-hover:border-brand-primary group-hover:shadow-lg transition-all flex items-center justify-between">
                              <div className="flex items-center space-x-4">
                                 <div className="p-3 bg-brand-bg-soft rounded-xl text-brand-charcoal group-hover:bg-brand-primary group-hover:text-white transition-colors">{item.icon}</div>
                                 <div className="text-left">
                                    <p className="font-bold text-brand-charcoal">{item.name}</p>
                                    <p className="text-[9px] text-brand-secondary uppercase font-black tracking-widest">{item.purpose} → {item.cta}</p>
                                 </div>
                              </div>
                              <ArrowRight size={18} className="text-brand-bg-soft group-hover:text-brand-primary transition-colors" />
                           </div>
                        </div>
                     ))}
                  </div>
                  <div className="lg:col-span-1">
                     <div className="bg-brand-charcoal p-8 rounded-[2rem] text-white space-y-8 sticky top-0">
                        <div className="space-y-2">
                           <p className="text-[10px] font-black text-brand-primary uppercase tracking-[0.2em]">Revenue Projection</p>
                           <p className="text-5xl font-black tracking-tighter">${ladderData.projection.toLocaleString()}<span className="text-sm text-white/40 ml-2 font-medium">/mo</span></p>
                        </div>
                        <div className="space-y-4 pt-6 border-t border-white/10">
                           <div className="flex justify-between items-center">
                              <span className="text-[10px] font-black uppercase text-white/60 tracking-widest">Base Leads</span>
                              <span className="font-bold">100</span>
                           </div>
                           <div className="flex justify-between items-center">
                              <span className="text-[10px] font-black uppercase text-white/60 tracking-widest">LT Conv.</span>
                              <span className="font-bold text-brand-primary">20%</span>
                           </div>
                           <div className="flex justify-between items-center">
                              <span className="text-[10px] font-black uppercase text-white/60 tracking-widest">Core Conv.</span>
                              <span className="font-bold text-brand-primary">15%</span>
                           </div>
                        </div>
                        <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                           <p className="text-[10px] text-white/60 font-medium leading-relaxed italic">"This is a conservative projection. By focusing on Tier 1 volume, each tier feeds the next." — Aria</p>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-10 animate-in slide-in-from-right-4 duration-500 flex-1">
              <div className="text-center space-y-2 mb-10">
                <h3 className="text-3xl font-black text-brand-charcoal uppercase tracking-tighter">Offer Selection</h3>
                <p className="text-brand-secondary font-black uppercase tracking-widest text-[10px]">Which asset shall we forge today?</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                {generateOffers().map((offer, idx) => (
                  <div key={idx} className="group cursor-pointer h-full" onClick={() => selectOffer(offer)}>
                    <div className="p-10 bg-white border border-brand-bg-soft rounded-[2.5rem] group-hover:border-brand-primary group-hover:shadow-2xl group-hover:shadow-brand-primary/10 transition-all h-full flex flex-col space-y-8 relative overflow-hidden">
                      <div className="flex justify-between items-start">
                        <div className="bg-brand-primary/10 text-brand-primary text-[10px] font-black px-4 py-2 rounded-xl uppercase tracking-widest border border-brand-primary/20">
                          {offer.type}
                        </div>
                        <div className="text-3xl font-black text-brand-charcoal tracking-tighter">{offer.price}</div>
                      </div>
                      <div className="space-y-4 flex-1">
                        <h4 className="text-2xl font-black text-brand-charcoal group-hover:text-brand-primary transition-colors">{offer.title}</h4>
                        <p className="text-brand-secondary leading-relaxed font-medium text-sm">
                          {offer.description}
                        </p>
                      </div>
                      <div className="pt-6 border-t border-brand-bg-soft flex items-center text-brand-primary font-black text-[10px] uppercase tracking-[0.2em] group-hover:translate-x-2 transition-transform">
                        <span>Select Architecture</span>
                        <ChevronRight size={16} className="ml-2" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-10 animate-in slide-in-from-right-4 duration-500 flex-1">
              <div className="text-center space-y-2 mb-10">
                <h3 className="text-3xl font-black text-brand-charcoal uppercase tracking-tighter">Style & Branding</h3>
                <p className="text-brand-secondary text-sm font-medium">Define the visual identity of your new digital asset.</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                {/* Brand Colors */}
                <div className="bg-white p-8 rounded-[2rem] border border-brand-bg-soft shadow-sm space-y-6">
                  <div className="flex items-center space-x-3 text-brand-primary">
                    <Palette size={20} />
                    <h4 className="font-black text-[10px] uppercase tracking-widest">Brand Palette</h4>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {['#BF00FF', '#708090', '#FF007A', '#00D1FF', '#2D2D2D', '#FFFFFF'].map(color => (
                      <button 
                        key={color}
                        onClick={() => setWizardData({...wizardData, branding: {...wizardData.branding, primaryColor: color}})}
                        className={`aspect-square rounded-2xl transition-all border-4 ${wizardData.branding.primaryColor === color ? 'border-brand-primary scale-110 shadow-lg shadow-brand-primary/20' : 'border-brand-bg-soft'}`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>

                {/* Typography */}
                <div className="bg-white p-8 rounded-[2rem] border border-brand-bg-soft shadow-sm space-y-6">
                  <div className="flex items-center space-x-3 text-brand-primary">
                    <Type size={20} />
                    <h4 className="font-black text-[10px] uppercase tracking-widest">Typography</h4>
                  </div>
                  <div className="space-y-3">
                    {['helvetica', 'times', 'courier'].map(font => (
                      <button 
                        key={font}
                        onClick={() => setWizardData({...wizardData, branding: {...wizardData.branding, font}})}
                        className={`w-full text-left p-5 rounded-2xl transition-all border-2 ${wizardData.branding.font === font ? 'bg-brand-primary/5 border-brand-primary text-brand-primary shadow-sm' : 'bg-brand-bg-soft/30 border-transparent text-brand-secondary'}`}
                        style={{ fontFamily: font }}
                      >
                        <span className="text-sm font-black capitalize tracking-tight">{font}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Asset Preview */}
                <div className="bg-white p-8 rounded-[2rem] border border-brand-bg-soft shadow-sm space-y-6 flex flex-col">
                  <div className="flex items-center space-x-3 text-brand-primary">
                    <ImageIcon size={20} />
                    <h4 className="font-black text-[10px] uppercase tracking-widest">Asset Preview</h4>
                  </div>
                  <div className="flex-1 aspect-[1/1.4] bg-white rounded-xl p-4 border border-brand-bg-soft shadow-2xl relative overflow-hidden origin-top scale-90">
                     <div className="h-6 w-full rounded-sm mb-4" style={{ backgroundColor: wizardData.branding.primaryColor }}></div>
                     <div className="h-4 w-3/4 bg-brand-bg-soft rounded-full mb-2"></div>
                     <div className="h-2 w-1/2 bg-brand-bg-soft/50 rounded-full mb-6"></div>
                     <div className="space-y-2 pt-2">
                        {[1,2,3,4,5,6].map(i => <div key={i} className="h-1 w-full bg-brand-bg-soft/30 rounded-full"></div>)}
                     </div>
                     <div className="absolute bottom-4 left-4 right-4 flex justify-between">
                        <div className="h-2 w-8 bg-brand-bg-soft rounded"></div>
                        <div className="h-2 w-8 bg-brand-bg-soft rounded"></div>
                     </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentStep === 5 && (
            <div className="space-y-10 animate-in slide-in-from-right-4 duration-500 flex-1">
               <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                  <div className="lg:col-span-3 bg-white p-10 rounded-[2.5rem] border border-brand-bg-soft shadow-sm space-y-8">
                     <div>
                        <label className="text-[10px] font-black uppercase tracking-widest text-brand-primary mb-4 block">Final Resource Title</label>
                        <input 
                          type="text" 
                          value={title}
                          onChange={(e) => setTitle(e.target.value)}
                          className="w-full bg-transparent text-4xl font-black text-brand-charcoal border-b-2 border-brand-bg-soft focus:border-brand-primary outline-none pb-4 transition-all tracking-tighter"
                        />
                     </div>
                     <div>
                        <label className="text-[10px] font-black uppercase tracking-widest text-brand-secondary mb-4 block flex items-center">
                           <FileText size={14} className="mr-2" />
                           Dynamic Content Editor (Markdown Support)
                        </label>
                        <textarea 
                          value={content}
                          onChange={(e) => setContent(e.target.value)}
                          rows={14}
                          className="w-full p-8 bg-brand-bg-soft/30 border border-brand-bg-soft rounded-3xl text-brand-charcoal font-medium text-sm leading-relaxed focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all"
                        />
                     </div>
                  </div>
                  
                  <div className="lg:col-span-1 space-y-6">
                     <div className="bg-brand-bg-soft/50 border border-brand-bg-soft p-8 rounded-[2rem] space-y-6">
                        <h5 className="font-black text-brand-charcoal text-[10px] uppercase tracking-widest">Forge Intelligence</h5>
                        <div className="flex items-center space-x-3">
                           <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-[0_0_12px_rgba(34,197,94,0.5)]"></div>
                           <span className="text-[11px] font-black text-brand-charcoal uppercase tracking-widest">Ready for Export</span>
                        </div>
                        <div className="pt-4 space-y-3">
                           <div className="flex justify-between text-[10px] font-black text-brand-secondary uppercase tracking-widest">
                              <span>Branding</span>
                              <Check size={14} className="text-brand-primary" />
                           </div>
                           <div className="flex justify-between text-[10px] font-black text-brand-secondary uppercase tracking-widest">
                              <span>PDF Ready</span>
                              <Check size={14} className="text-brand-primary" />
                           </div>
                        </div>
                        <div className="pt-4 p-4 bg-white rounded-2xl border border-brand-bg-soft">
                           <p className="text-[10px] text-brand-secondary font-medium leading-relaxed italic text-center">"This asset is optimized for high-ticket lead conversion." — Aria</p>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          )}

          {/* Navigation */}
          <div className="mt-auto pt-10 border-t border-brand-bg-soft flex justify-between items-center relative z-10">
            {currentStep > 1 ? (
              <button 
                onClick={prevStep}
                className="px-8 py-4 rounded-2xl font-black text-brand-secondary hover:text-brand-charcoal transition-all flex items-center group uppercase tracking-[0.2em] text-[10px]"
              >
                <ChevronLeft size={18} className="mr-3 group-hover:-translate-x-1 transition-transform" /> Back
              </button>
            ) : <div />}
            
            {currentStep < 5 ? (
              <button 
                onClick={nextStep}
                disabled={currentStep === 1 && (!wizardData.expertise || !wizardData.niche)}
                className="bg-brand-primary text-white px-12 py-5 rounded-2xl font-black hover:opacity-90 transition-all flex items-center shadow-2xl shadow-brand-primary/20 disabled:opacity-30 disabled:grayscale group active:scale-95 uppercase tracking-[0.2em] text-[10px]"
              >
                Continue <ChevronRight size={18} className="ml-3 group-hover:translate-x-1 transition-transform" />
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductForge;
