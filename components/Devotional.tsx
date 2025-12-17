
import React, { useState, useEffect } from 'react';
import { ArrowLeft, BookCheck, Quote, Loader2, RefreshCcw } from 'lucide-react';
import { getDailyDevotional } from '../services/geminiService';

interface DevotionalProps {
  onBack: () => void;
}

interface DevotionalContent {
  title: string;
  reference: string;
  content: string[];
  prayer: string;
}

const Devotional: React.FC<DevotionalProps> = ({ onBack }) => {
  const [read, setRead] = useState(false);
  const [data, setData] = useState<DevotionalContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [todayStr] = useState(new Date().toLocaleDateString('id-ID', { 
    weekday: 'long', 
    day: 'numeric', 
    month: 'long', 
    year: 'numeric' 
  }));

  const loadDevotional = async () => {
    setLoading(true);
    const result = await getDailyDevotional(false);
    if (result) setData(result);
    setLoading(false);
  };

  useEffect(() => {
    loadDevotional();
  }, []);

  if (loading) {
    return (
      <div className="min-h-full bg-white flex flex-col items-center justify-center p-10 space-y-4">
        <Loader2 size={48} className="text-amber-500 animate-spin" />
        <div className="text-center">
          <h3 className="font-bold text-slate-800">Menyusun Renungan...</h3>
          <p className="text-sm text-slate-400 mt-1">Mempersiapkan roti hidup untuk hari ini.</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-full bg-white flex flex-col items-center justify-center p-10 space-y-4 text-center">
        <p className="text-slate-500">Gagal memuat renungan hari ini.</p>
        <button onClick={loadDevotional} className="flex items-center gap-2 text-amber-600 font-bold">
          <RefreshCcw size={18} /> Coba Lagi
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-full bg-white animate-in fade-in duration-500">
      <div className="sticky top-[64px] bg-white/90 backdrop-blur p-4 border-b border-slate-50 flex items-center gap-4 z-40">
        <button onClick={onBack} className="p-2 text-slate-400">
          <ArrowLeft size={20} />
        </button>
        <span className="font-bold text-slate-800">Renungan Harian</span>
      </div>

      <div className="p-8 max-w-lg mx-auto space-y-10 pb-32">
        <header className="text-center space-y-4">
          <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-amber-500 mx-auto">
             <Quote size={24} fill="currentColor" />
          </div>
          <h2 className="serif text-3xl font-bold text-slate-900 leading-tight">{data.title}</h2>
          <div className="flex items-center justify-center gap-2 text-amber-600 font-bold uppercase tracking-widest text-[10px]">
             <span>{data.reference}</span>
             <span className="w-1 h-1 bg-amber-400 rounded-full" />
             <span>{todayStr}</span>
          </div>
        </header>

        <article className="space-y-6 text-slate-700 leading-loose serif text-lg">
          {data.content.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </article>

        <footer className="pt-10 space-y-6">
           <div className="bg-amber-50 rounded-3xl p-6 border border-amber-100 italic text-amber-900 text-center">
             "{data.prayer}"
           </div>

           <button 
             onClick={() => setRead(true)}
             disabled={read}
             className={`w-full py-5 rounded-[2rem] font-bold flex items-center justify-center gap-2 transition-all ${
               read 
               ? 'bg-emerald-500 text-white shadow-xl shadow-emerald-200' 
               : 'bg-slate-900 text-white active:scale-95'
             }`}
           >
             {read ? (
               <>
                 <BookCheck size={24} />
                 Selesai Membaca
               </>
             ) : 'Tandai Selesai Membaca'}
           </button>
        </footer>
      </div>
    </div>
  );
};

export default Devotional;
