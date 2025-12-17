
import React, { useState } from 'react';
import { ArrowLeft, Send, Users2, DollarSign, CalendarDays } from 'lucide-react';

interface NewsProps {
  onBack: () => void;
}

const News: React.FC<NewsProps> = ({ onBack }) => {
  const [prayer, setPrayer] = useState('');
  const [sent, setSent] = useState(false);

  const handleSendPrayer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prayer) return;
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setPrayer('');
    }, 3000);
  };

  return (
    <div className="p-6 space-y-8 animate-in slide-in-from-right duration-300">
      <div className="flex items-center gap-4">
        <button onClick={onBack} className="p-2 bg-white rounded-xl shadow-sm border border-slate-100 text-slate-600">
          <ArrowLeft size={20} />
        </button>
        <div className="flex flex-col">
          <h2 className="text-xl font-bold text-slate-800 leading-tight">Warta Jemaat</h2>
          <p className="text-[10px] text-amber-500 font-bold uppercase tracking-widest">Edisi 19 Mei 2024</p>
        </div>
      </div>

      {/* Financial Section */}
      <section className="bg-emerald-500 rounded-3xl p-6 text-white shadow-lg shadow-emerald-100">
        <div className="flex items-center gap-2 mb-4 opacity-80">
          <DollarSign size={18} />
          <span className="text-xs font-bold uppercase tracking-widest">Laporan Keuangan Minggu Lalu</span>
        </div>
        <div className="space-y-3">
          <div className="flex justify-between items-center border-b border-white/20 pb-2">
            <span className="text-sm">Persembahan Kebaktian</span>
            <span className="font-bold">Rp 4.520.000</span>
          </div>
          <div className="flex justify-between items-center border-b border-white/20 pb-2">
            <span className="text-sm">Persepuluhan</span>
            <span className="font-bold">Rp 8.150.000</span>
          </div>
          <div className="flex justify-between items-center pt-2">
            <span className="font-bold">Total Saldo Kas</span>
            <span className="text-xl font-black">Rp 12.670.000</span>
          </div>
        </div>
      </section>

      {/* Duty List */}
      <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
        <div className="flex items-center gap-2 mb-4 text-slate-400">
          <CalendarDays size={18} />
          <h3 className="text-sm font-bold uppercase tracking-widest">Petugas Ibadah Minggu Ini</h3>
        </div>
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-400">
               <Users2 size={18} />
            </div>
            <div>
              <p className="text-xs text-slate-400">Pengkhotbah</p>
              <p className="font-bold text-slate-800">Pdt. Dr. Samuel Santoso</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-400">
               <Users2 size={18} />
            </div>
            <div>
              <p className="text-xs text-slate-400">Worship Leader</p>
              <p className="font-bold text-slate-800">Sdri. Hanna Wijaya</p>
            </div>
          </div>
        </div>
      </section>

      {/* Prayer Request Form */}
      <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 space-y-4">
        <h3 className="font-bold text-slate-800">Kirim Pokok Doa</h3>
        <p className="text-xs text-slate-500">Apapun pergumulanmu, mari kita berdoa bersama sebagai keluarga Allah.</p>
        
        {sent ? (
          <div className="bg-emerald-50 p-4 rounded-2xl flex items-center gap-3 text-emerald-600 animate-in zoom-in-95 duration-300">
            <CheckCircle2 size={24} />
            <span className="text-sm font-bold">Terima kasih, pokok doa telah kami terima.</span>
          </div>
        ) : (
          <form onSubmit={handleSendPrayer} className="space-y-3">
            <textarea 
              value={prayer}
              onChange={(e) => setPrayer(e.target.value)}
              placeholder="Tuliskan permohonan doa Anda..."
              className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-amber-500 h-32"
            />
            <button 
              type="submit"
              className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform"
            >
              <Send size={18} />
              Kirim via WhatsApp
            </button>
          </form>
        )}
      </section>
    </div>
  );
};

// Local component helper
const CheckCircle2 = ({ size, className }: { size: number, className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2.5" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/>
  </svg>
);

export default News;
