
import React, { useState, useEffect } from 'react';
import { ToolType, GenerationRecord } from './types';
import Sidebar from './components/Sidebar';
import CodeDisplay from './components/CodeDisplay';
import { generateContent } from './services/geminiService';
import { 
  Sparkles, Loader2, Image as ImageIcon, Download, 
  Rocket, Box, Cpu, History as HistoryIcon, 
  Video, User, Phone, Mail, Grid, Monitor, Smartphone, 
  Key, CheckCircle2, AlertTriangle
} from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ToolType | 'HISTORY' | 'CONTACT'>(ToolType.IMAGE);
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [history, setHistory] = useState<GenerationRecord[]>([]);
  const [currentResult, setCurrentResult] = useState<{ type: ToolType; result: string; prompt: string } | null>(null);
  const [hasVideoKey, setHasVideoKey] = useState<boolean | null>(null);
  const [loadingStep, setLoadingStep] = useState('');

  // إعدادات الصور والفيديو
  const [aspectRatio, setAspectRatio] = useState<"1:1" | "16:9" | "9:16">("1:1");
  const [imageStyle, setImageStyle] = useState("Cinematic");

  const videoMessages = [
    "جاري تحليل النص الإبداعي...",
    "بناء المشاهد السينمائية...",
    "توليد الحركة وتناسق الألوان...",
    "اللمسات الأخيرة من محرك Veo..."
  ];

  useEffect(() => {
    const saved = localStorage.getItem('creations_v5');
    if (saved) setHistory(JSON.parse(saved));
    checkApiKey();
  }, []);

  const checkApiKey = async () => {
    if (window.aistudio?.hasSelectedApiKey) {
      const hasKey = await window.aistudio.hasSelectedApiKey();
      setHasVideoKey(hasKey);
    }
  };

  const handleOpenKeySelector = async () => {
    if (window.aistudio?.openSelectKey) {
      await window.aistudio.openSelectKey();
      // بعد فتح النافذة، نفترض النجاح لبدء الجلسة
      setHasVideoKey(true);
    }
  };

  const handleAction = async () => {
    if (!prompt.trim() || isGenerating) return;
    
    setIsGenerating(true);
    setCurrentResult(null);
    let msgIndex = 0;
    const interval = setInterval(() => {
      setLoadingStep(videoMessages[msgIndex % videoMessages.length]);
      msgIndex++;
    }, 5000);

    try {
      const res = await generateContent(activeTab as ToolType, prompt, {
        aspectRatio,
        style: activeTab === ToolType.IMAGE ? imageStyle : undefined
      });
      
      if (res.error) {
        if (res.error.includes("Requested entity was not found") || res.error.includes("404")) {
          setHasVideoKey(false);
          alert("تنبيه: محرك الفيديو يتطلب مفتاح API من مشروع 'مدفوع' (Paid Project). يرجى التأكد من حسابك في Google Cloud.");
        } else {
          alert("عذراً، حدث خطأ: " + res.error);
        }
      } else {
        const result = res.imageUrl || res.videoUrl || res.text || "";
        const record = { id: Date.now().toString(), type: activeTab as ToolType, prompt, result, timestamp: Date.now() };
        setCurrentResult({ type: activeTab as ToolType, result, prompt });
        const updatedHistory = [record, ...history].slice(0, 30);
        setHistory(updatedHistory);
        localStorage.setItem('creations_v5', JSON.stringify(updatedHistory));
      }
    } catch (e) {
      console.error(e);
    } finally {
      clearInterval(interval);
      setIsGenerating(false);
      setLoadingStep('');
    }
  };

  return (
    <div className="flex h-screen w-full bg-[#020408] text-slate-200 overflow-hidden font-['Tajawal']">
      <Sidebar activeTool={activeTab} setActiveTool={setActiveTab} />

      <main className="flex-1 flex flex-col min-w-0 bg-[#050810]">
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-8 bg-black/40 backdrop-blur-xl z-20">
          <div className="flex items-center gap-3">
             <h2 className="font-black text-xl text-white tracking-tight">
                {activeTab === 'CONTACT' ? 'الملف الشخصي' : activeTab === 'HISTORY' ? 'المعرض' : `استوديو ${activeTab}`}
             </h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 bg-green-500/10 px-4 py-1.5 rounded-full border border-green-500/20">
               <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></div>
               <span className="text-[10px] font-black text-green-400 uppercase tracking-widest">فائق السرعة نشط</span>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 lg:p-10 no-scrollbar">
          <div className="max-w-4xl mx-auto space-y-8">
            
            {activeTab === ToolType.VIDEO && !hasVideoKey && (
              <div className="glass-panel p-12 rounded-[3rem] border-2 border-dashed border-indigo-500/20 text-center space-y-8 animate-in zoom-in-95 duration-500">
                <div className="w-24 h-24 bg-indigo-600/10 rounded-full flex items-center justify-center mx-auto text-indigo-400 border border-indigo-500/20">
                  <Video size={48} />
                </div>
                <div className="space-y-3">
                  <h3 className="text-3xl font-black text-white">تفعيل محرك الفيديو الاحترافي</h3>
                  <p className="text-slate-400 text-lg max-w-lg mx-auto leading-relaxed">
                    أهلاً بك يا عبد الرزاق. لتوليد فيديوهات سينمائية، يجب ربط حسابك بمشروع Google Cloud مدفوع.
                  </p>
                </div>
                <button 
                  onClick={handleOpenKeySelector}
                  className="px-12 py-5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-black text-lg transition-all shadow-2xl shadow-indigo-600/30 active:scale-95"
                >
                  تفعيل المحرك الآن
                </button>
                <div className="flex items-center justify-center gap-2 text-amber-400 bg-amber-400/10 p-4 rounded-2xl border border-amber-400/20">
                  <AlertTriangle size={18} />
                  <span className="text-xs font-bold">تنبيه: الفيديوهات تتطلب رصيداً في منصة Google Cloud.</span>
                </div>
              </div>
            )}

            {(['IMAGE', 'WEB_APP', 'UNITY', 'GODOT'].includes(activeTab) || (activeTab === ToolType.VIDEO && hasVideoKey)) && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="glass-panel p-8 rounded-[2.5rem] border border-white/5 shadow-2xl bg-[#0a0f1d]/40 space-y-8">
                  <div className="space-y-4">
                    <label className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] px-2 flex items-center gap-2">
                      <Sparkles size={14} className="text-indigo-400" />
                      بماذا تفكر يا عبد الرزاق؟
                    </label>
                    <textarea
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      placeholder={`صف فكرتك بوضوح (مثال: مدينة مستقبلية في طنجة)...`}
                      className="w-full h-32 bg-white/5 border border-white/10 rounded-[2rem] p-7 text-white placeholder:text-slate-700 outline-none focus:border-indigo-500/50 transition-all text-xl leading-relaxed resize-none shadow-inner"
                    />
                  </div>

                  <div className="flex flex-wrap gap-10 items-center border-t border-white/5 pt-8">
                    {activeTab === ToolType.IMAGE && (
                      <div className="flex-1 space-y-4 min-w-[200px]">
                        <label className="text-[10px] font-black text-slate-500 uppercase flex items-center gap-2">
                          <Grid size={12} /> نمط العمل الفني
                        </label>
                        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
                          {["Cinematic", "Anime", "3D Render", "Realistic", "Cyberpunk"].map(s => (
                            <button key={s} onClick={() => setImageStyle(s)} className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${imageStyle === s ? 'bg-indigo-600 text-white shadow-lg' : 'bg-white/5 text-slate-500 hover:bg-white/10'}`}>
                              {s}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    <div className="space-y-4">
                      <label className="text-[10px] font-black text-slate-500 uppercase flex items-center gap-2">
                        <Monitor size={12} /> الأبعاد
                      </label>
                      <div className="flex gap-3">
                        {[{ id: "1:1", icon: <Grid size={18} /> }, { id: "16:9", icon: <Monitor size={18} /> }, { id: "9:16", icon: <Smartphone size={18} /> }].map(ratio => (
                          <button key={ratio.id} onClick={() => setAspectRatio(ratio.id as any)} className={`p-4 rounded-2xl transition-all border ${aspectRatio === ratio.id ? 'bg-indigo-600 border-indigo-500 text-white shadow-xl shadow-indigo-600/20' : 'bg-white/5 border-white/5 text-slate-500 hover:text-white'}`}>
                            {ratio.icon}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex-shrink-0 pt-6 ml-auto">
                      <button
                        onClick={handleAction}
                        disabled={isGenerating || !prompt.trim()}
                        className="relative px-14 py-5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-600 rounded-[1.8rem] font-black flex items-center gap-4 transition-all shadow-[0_20px_40px_-15px_rgba(79,70,229,0.4)] active:scale-95 overflow-hidden group"
                      >
                        {isGenerating ? <Loader2 className="animate-spin" size={24} /> : <Rocket size={24} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                        <span className="text-lg">{isGenerating ? 'جاري التحويل...' : 'توليد الآن'}</span>
                      </button>
                    </div>
                  </div>
                </div>

                {isGenerating && (
                  <div className="flex flex-col items-center justify-center py-12 space-y-4">
                    <div className="w-16 h-1 w-48 bg-white/5 rounded-full overflow-hidden">
                       <div className="h-full bg-indigo-500 animate-[loading_2s_ease-in-out_infinite]"></div>
                    </div>
                    <p className="text-indigo-400 font-bold text-lg animate-pulse">{loadingStep}</p>
                  </div>
                )}

                {currentResult && (
                  <div className="glass-panel rounded-[3rem] p-8 border border-white/5 animate-in zoom-in-95 duration-500 shadow-3xl bg-[#0a0f1d]/60 backdrop-blur-3xl">
                    {currentResult.type === ToolType.IMAGE ? (
                      <div className="relative group rounded-[2rem] overflow-hidden bg-black/40 border border-white/10 ring-1 ring-white/5 shadow-inner">
                        <img src={currentResult.result} className="w-full h-auto max-h-[750px] object-contain mx-auto" alt="AI Generated" />
                        <div className="absolute top-6 right-6 flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                          <a href={currentResult.result} download={`erraji-creation-${Date.now()}.png`} className="p-5 bg-indigo-600 rounded-2xl hover:scale-110 transition-transform shadow-2xl text-white">
                            <Download size={26} />
                          </a>
                        </div>
                      </div>
                    ) : currentResult.type === ToolType.VIDEO ? (
                      <div className="rounded-[2rem] overflow-hidden shadow-2xl bg-black border border-white/10 ring-4 ring-white/5">
                        <video src={currentResult.result} controls autoPlay className="w-full h-full" />
                      </div>
                    ) : (
                      <CodeDisplay code={currentResult.result} />
                    )}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'CONTACT' && (
              <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
                <div className="glass-panel p-20 rounded-[5rem] text-center space-y-12 relative overflow-hidden border border-white/5 shadow-2xl bg-[#050810]/80">
                  <div className="absolute -top-24 -left-24 w-[500px] h-[500px] bg-indigo-600/5 blur-[120px] rounded-full"></div>
                  <div className="relative">
                    <div className="w-48 h-48 bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 rounded-[3.5rem] flex items-center justify-center mx-auto shadow-3xl transform hover:rotate-12 transition-transform duration-500 p-1.5 mb-10">
                      <div className="w-full h-full bg-[#050810] rounded-[3.3rem] flex items-center justify-center">
                        <User size={90} className="text-white" />
                      </div>
                    </div>
                    <h1 className="text-7xl font-black mb-4 text-white tracking-tighter">عبد الرزاق الراجي</h1>
                    <div className="flex items-center justify-center gap-3 mb-16">
                      <CheckCircle2 size={20} className="text-green-400" />
                      <p className="text-indigo-400 font-bold tracking-[0.4em] uppercase text-sm">مبدع العوالم الرقمية المعتمد</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <a href="tel:0699100111" className="p-10 bg-white/5 rounded-[3rem] border border-white/5 hover:bg-indigo-600/10 hover:border-indigo-500/30 transition-all flex items-center gap-8 group">
                      <div className="p-6 bg-indigo-500/10 rounded-2xl text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-lg">
                        <Phone size={32} />
                      </div>
                      <div className="text-right">
                        <p className="text-[11px] text-slate-500 font-black uppercase mb-1 tracking-widest">تواصل مباشر</p>
                        <p className="font-mono text-3xl text-white tracking-wider">0699100111</p>
                      </div>
                    </a>
                    <a href="mailto:hola tanger909@gmail.com" className="p-10 bg-white/5 rounded-[3rem] border border-white/5 hover:bg-purple-600/10 hover:border-purple-500/30 transition-all flex items-center gap-8 group">
                      <div className="p-6 bg-purple-500/10 rounded-2xl text-purple-400 group-hover:bg-purple-600 group-hover:text-white transition-all shadow-lg">
                        <Mail size={32} />
                      </div>
                      <div className="text-right">
                        <p className="text-[11px] text-slate-500 font-black uppercase mb-1 tracking-widest">البريد الإلكتروني</p>
                        <p className="text-xl text-white font-black truncate w-48 lg:w-auto">hola tanger909@gmail.com</p>
                      </div>
                    </a>
                  </div>

                  <p className="text-slate-400 leading-relaxed max-w-3xl mx-auto italic text-2xl border-t border-white/5 pt-16 font-light">
                    "نحن نبني المستقبل بأدوات اليوم. كل بكسل هو قصة، وكل سطر كود هو عالم جديد ينتظر أن يُكتشف."
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'HISTORY' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in duration-500">
                {history.length > 0 ? history.map(item => (
                  <div key={item.id} className="glass-panel p-8 rounded-[3rem] border border-white/5 hover:border-indigo-500/40 transition-all group relative overflow-hidden bg-slate-900/40">
                    <div className="flex justify-between items-center mb-6">
                      <div className="flex items-center gap-3">
                         <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400">
                           {item.type === ToolType.VIDEO ? <Video size={16} /> : <ImageIcon size={16} />}
                         </div>
                         <span className="text-[11px] font-black uppercase text-slate-400 tracking-widest">{item.type}</span>
                      </div>
                      <span className="text-[10px] text-slate-600 font-mono">{new Date(item.timestamp).toLocaleDateString()}</span>
                    </div>
                    <p className="text-lg font-bold text-white mb-8 line-clamp-2 h-14 leading-relaxed">"{item.prompt}"</p>
                    <button 
                      onClick={() => { setCurrentResult({ type: item.type, result: item.result, prompt: item.prompt }); setActiveTab(item.type); }}
                      className="w-full py-5 bg-white/5 hover:bg-indigo-600 rounded-2xl text-xs font-black transition-all transform active:scale-95 text-slate-300 hover:text-white"
                    >
                      فتح المشروع
                    </button>
                  </div>
                )) : (
                  <div className="col-span-full py-40 text-center opacity-10">
                    <HistoryIcon size={120} className="mx-auto mb-8" />
                    <p className="text-4xl font-black uppercase tracking-[0.4em]">لا يوجد سجل</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>
      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

export default App;
