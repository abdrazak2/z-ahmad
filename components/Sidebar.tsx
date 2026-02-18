
import React from 'react';
import { 
  Layout, Image as ImageIcon, Video, Box, 
  Cpu, History, User, Sparkles 
} from 'lucide-react';
import { ToolType } from '../types';

interface SidebarProps {
  activeTool: string;
  setActiveTool: (tool: any) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTool, setActiveTool }) => {
  const tools = [
    { id: ToolType.IMAGE, icon: <ImageIcon size={20} />, label: 'توليد الصور' },
    { id: ToolType.VIDEO, icon: <Video size={20} />, label: 'توليد الفيديو' },
    { id: ToolType.WEB_APP, icon: <Layout size={20} />, label: 'تطبيقات الويب' },
    { id: ToolType.UNITY, icon: <Box size={20} />, label: 'أدوات Unity' },
    { id: ToolType.GODOT, icon: <Cpu size={20} />, label: 'أدوات Godot' },
  ];

  return (
    <div className="w-72 h-full glass-panel border-l border-white/5 flex flex-col z-40 relative overflow-hidden bg-[#050810]/95 backdrop-blur-3xl">
      <div className="p-8">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-indigo-600 rounded-[1.4rem] shadow-2xl shadow-indigo-600/40 transform rotate-12 transition-transform hover:rotate-0">
            <Sparkles className="text-white" size={24} />
          </div>
          <h1 className="text-2xl font-black tracking-tighter text-white">مبدع الأكوان</h1>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-2 overflow-y-auto no-scrollbar">
        <p className="text-[10px] font-black text-slate-700 uppercase tracking-[0.3em] px-4 py-6">مختبر الراجي</p>
        {tools.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTool(item.id)}
            className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 ${
              activeTool === item.id 
                ? 'bg-indigo-600 text-white shadow-2xl shadow-indigo-600/20 translate-x-2' 
                : 'text-slate-500 hover:text-slate-200 hover:bg-white/5'
            }`}
          >
            {item.icon}
            <span className="text-sm font-bold tracking-tight">{item.label}</span>
          </button>
        ))}

        <div className="mt-8 pt-8 border-t border-white/5">
          <p className="text-[10px] font-black text-slate-700 uppercase tracking-[0.3em] px-4 py-6">الإدارة</p>
          <button
            onClick={() => setActiveTool('HISTORY')}
            className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all ${
              activeTool === 'HISTORY' ? 'bg-slate-800 text-white shadow-lg' : 'text-slate-500 hover:text-white hover:bg-white/5'
            }`}
          >
            <History size={20} />
            <span className="text-sm font-bold tracking-tight">الأرشيف</span>
          </button>
          <button
            onClick={() => setActiveTool('CONTACT')}
            className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all group ${
              activeTool === 'CONTACT' ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-2xl' : 'text-slate-500 hover:text-white hover:bg-white/5'
            }`}
          >
            <User size={20} className="group-hover:scale-110 transition-transform" />
            <span className="text-sm font-bold tracking-tight">عبد الرزاق الراجي</span>
          </button>
        </div>
      </nav>

      <div className="p-8">
        <div className="p-5 bg-white/5 rounded-[2rem] border border-white/5 shadow-inner">
           <div className="flex items-center gap-2 mb-3">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_10px_#22c55e]"></div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Optimized 5.0</span>
           </div>
           <p className="text-[9px] text-slate-700 font-bold uppercase tracking-widest text-center">Universe Engine v5.1.0</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
