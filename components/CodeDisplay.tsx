
import React from 'react';
import { Copy, Check, Terminal } from 'lucide-react';

interface CodeDisplayProps {
  code: string;
}

const CodeDisplay: React.FC<CodeDisplayProps> = ({ code }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group rounded-2xl overflow-hidden border border-white/5 shadow-2xl">
      <div className="flex items-center justify-between px-6 py-3 bg-slate-900/80 border-b border-white/5">
        <div className="flex items-center gap-2 text-indigo-400">
           <Terminal size={14} />
           <span className="text-[10px] font-bold uppercase tracking-widest">المخرجات البرمجية</span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 text-[10px] font-bold py-1.5 px-3 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 transition-all active:scale-95"
        >
          {copied ? (
            <><Check size={12} /> تم النسخ</>
          ) : (
            <><Copy size={12} /> نسخ الكود</>
          )}
        </button>
      </div>
      <div className="p-0 max-h-[600px] overflow-y-auto bg-[#0a0f1d] custom-scrollbar">
        <pre className="p-8 text-sm font-mono leading-relaxed text-indigo-100/90 whitespace-pre-wrap selection:bg-indigo-500/30">
          {code}
        </pre>
      </div>
    </div>
  );
};

export default CodeDisplay;
