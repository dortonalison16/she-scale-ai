import { useState } from 'react';
import { Palette, Wand2, Download, RefreshCw, Layers, Sparkles, Image as ImageIcon, Check } from 'lucide-react';

const LogoLab = () => {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedLogo, setGeneratedLogo] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState('Minimalist');
  const [accentColors, setAccentColors] = useState<string[]>(['#BF00FF']);

  const styles = ['Minimalist', 'Luxurious', 'Geometric', 'Typographic', 'Abstract'];
  const colorOptions = ['#BF00FF', '#708090', '#FF007A', '#00D1FF', '#2D2D2D', '#FFFFFF', '#FFD700', '#00FF41'];

  const handleGenerate = async () => {
    if (!prompt) return;
    setIsGenerating(true);
    
    try {
      const res = await fetch('/api/generate-logo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          prompt: `${prompt} in ${selectedStyle} style with accent colors ${accentColors.join(', ')}` 
        })
      });
      const data = await res.json();
      setGeneratedLogo(data.imageUrl);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const toggleColor = (color: string) => {
    if (accentColors.includes(color)) {
      if (accentColors.length > 1) {
        setAccentColors(accentColors.filter(c => c !== color));
      }
    } else {
      setAccentColors([...accentColors, color]);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-brand-charcoal tracking-tight">AI Logo Lab</h2>
          <p className="text-brand-secondary font-medium mt-1">Generate premium visual identities with Aria's Design Logic.</p>
        </div>
        <div className="flex bg-white/80 backdrop-blur-md p-1 rounded-2xl border border-brand-bg-soft shadow-sm">
           {['Generator', 'Moodboard', 'History'].map(tab => (
             <button key={tab} className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${tab === 'Generator' ? 'bg-brand-primary text-white shadow-lg shadow-brand-primary/20' : 'text-brand-secondary hover:text-brand-charcoal'}`}>
                {tab}
             </button>
           ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Controls */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-white/80 backdrop-blur-xl p-10 rounded-[2.5rem] border border-brand-bg-soft shadow-2xl space-y-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 blur-3xl"></div>
            
            <div className="space-y-4">
              <label className="text-[10px] font-black text-brand-primary uppercase tracking-[0.2em] flex items-center">
                <Wand2 size={14} className="mr-2" />
                Describe your Vision
              </label>
              <textarea 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g. A sophisticated, minimalist mark for a high-end coaching brand that feels expansive and feminine..."
                className="w-full p-6 bg-brand-bg-soft/30 border border-brand-bg-soft rounded-2xl text-brand-charcoal font-bold text-sm focus:ring-2 focus:ring-brand-primary/20 outline-none h-40 resize-none transition-all placeholder:text-brand-secondary/40"
              />
            </div>

            <div className="space-y-4">
              <label className="text-[10px] font-black text-brand-secondary uppercase tracking-[0.2em] flex items-center">
                <Layers size={14} className="mr-2" />
                Design Style
              </label>
              <div className="grid grid-cols-2 gap-3">
                {styles.map(style => (
                  <button 
                    key={style}
                    onClick={() => setSelectedStyle(style)}
                    className={`py-3 px-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border-2 ${selectedStyle === style ? 'bg-brand-primary/5 border-brand-primary text-brand-primary shadow-sm' : 'bg-white border-brand-bg-soft text-brand-secondary hover:border-brand-secondary/30'}`}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-[10px] font-black text-brand-secondary uppercase tracking-[0.2em] flex items-center">
                <Palette size={14} className="mr-2" />
                Accent Colors (Select 2+)
              </label>
              <div className="flex flex-wrap gap-3">
                {colorOptions.map(color => (
                  <button 
                    key={color}
                    onClick={() => toggleColor(color)}
                    className={`w-10 h-10 rounded-xl transition-all border-4 flex items-center justify-center relative ${accentColors.includes(color) ? 'border-brand-primary scale-110 shadow-lg' : 'border-white shadow-sm hover:scale-105'}`}
                    style={{ backgroundColor: color }}
                  >
                     {accentColors.includes(color) && <Check size={14} className={color === '#FFFFFF' ? 'text-black' : 'text-white'} />}
                  </button>
                ))}
              </div>
            </div>

            <button 
              onClick={handleGenerate}
              disabled={isGenerating || !prompt}
              className="w-full bg-brand-primary text-white py-5 rounded-2xl font-black shadow-xl shadow-brand-primary/30 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 disabled:grayscale uppercase tracking-[0.2em] text-xs flex items-center justify-center space-x-3"
            >
              {isGenerating ? (
                <>
                  <RefreshCw size={20} className="animate-spin" />
                  <span>Synthesizing Identity...</span>
                </>
              ) : (
                <>
                  <Sparkles size={20} />
                  <span>Forge Logo</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Preview */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white/80 backdrop-blur-xl p-8 rounded-[3rem] border border-brand-bg-soft shadow-2xl aspect-square flex flex-col items-center justify-center relative group overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-brand-bg-soft/20 -z-10 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] opacity-30"></div>
            
            {generatedLogo ? (
              <>
                <img src={generatedLogo} alt="Generated Identity" className="w-4/5 h-4/5 object-contain rounded-2xl shadow-2xl animate-in zoom-in-95 duration-700" />
                <div className="absolute bottom-10 flex space-x-4 opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
                   <button className="bg-white/90 backdrop-blur-md text-brand-charcoal px-8 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-xl flex items-center hover:bg-white transition-all">
                      <Download size={16} className="mr-2" /> Download Kit
                   </button>
                   <button onClick={handleGenerate} className="bg-brand-primary text-white px-8 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-xl flex items-center hover:opacity-90 transition-all">
                      <RefreshCw size={16} className="mr-2" /> Variations
                   </button>
                </div>
              </>
            ) : (
              <div className="text-center space-y-6 max-w-xs animate-in fade-in duration-1000">
                <div className="w-24 h-24 bg-brand-bg-soft rounded-[2rem] flex items-center justify-center mx-auto border border-brand-bg-soft relative">
                   <ImageIcon size={40} className="text-brand-secondary/30" />
                   {isGenerating && <div className="absolute inset-0 border-4 border-brand-primary border-t-transparent rounded-[2rem] animate-spin"></div>}
                </div>
                <div className="space-y-2">
                   <p className="text-brand-charcoal font-black uppercase tracking-widest text-[11px]">Canvas Awaiting Input</p>
                   <p className="text-brand-secondary text-[11px] font-medium leading-relaxed">Describe your brand's essence to the left and let Aria's Design Logic craft your visual cornerstone.</p>
                </div>
              </div>
            )}
          </div>

          {/* Guidelines Sidebar */}
          <div className="bg-brand-primary/5 border border-brand-primary/10 p-8 rounded-[2.5rem] relative overflow-hidden group">
             <div className="absolute -top-6 -right-6 w-32 h-32 bg-brand-primary/10 rounded-full blur-3xl"></div>
             <h4 className="font-black text-brand-primary text-[10px] uppercase tracking-[0.2em] flex items-center mb-4">
                <Sparkles size={14} className="mr-3" />
                Aria Design Principle
             </h4>
             <p className="text-xs text-brand-charcoal font-bold leading-relaxed">
                "Effective logos prioritize <span className="text-brand-primary">Legibility</span> over Complexity. For a high-ticket brand, focus on balanced whitespace and a limited palette. Choosing 2-3 accent colors allows for dynamic visual depth without overwhelming the eye."
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogoLab;
