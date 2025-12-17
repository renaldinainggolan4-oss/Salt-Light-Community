
import React, { useState, useEffect } from 'react';
import { NavPage } from '../types';
import { Heart, ArrowRight, Loader2 } from 'lucide-react';
import { getDailyDevotional } from '../services/geminiService';

interface HomeProps {
  onNavigate: (page: NavPage) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const [dailyVerse, setDailyVerse] = useState<{verse: string, reference: string} | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadVerse = async () => {
      const data = await getDailyDevotional(true);
      if (data) setDailyVerse(data);
      setLoading(false);
    };
    loadVerse();
  }, []);

  return (
    <div className="p-6 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Hero Section */}
      <section className="relative h-64 rounded-3xl overflow-hidden shadow-xl group">
        <img 
          src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800" 
          alt="Community Hero" 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-6">
          <p className="text-amber-300 font-medium text-xs mb-1 uppercase tracking-widest italic">Salt & Light</p>
          <h2 className="text-white text-3xl font-bold leading-tight serif">Terangi Dunia Kamu</h2>
          <p className="text-white/80 text-sm mt-2 max-w-[280px]">Membangun iman, memberkati sesama, dan memancarkan kasih Kristus.</p>
        </div>
      </section>

      {/* Daily Bread Card */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col gap-4 min-h-[160px] justify-center">
        <div className="flex items-center gap-2 text-amber-500">
          <Heart size={18} fill="currentColor" />
          <span className="text-xs font-bold uppercase tracking-widest">Ayat Hari Ini</span>
        </div>
        
        {loading ? (
          <div className="flex items-center gap-3 text-slate-400 py-4">
            <Loader2 size={18} className="animate-spin" />
            <span className="text-sm font-medium">Menyiapkan Firman...</span>
          </div>
        ) : dailyVerse ? (
          <div className="animate-in fade-in duration-700">
            <p className="serif text-xl italic text-slate-800 leading-relaxed">
              "{dailyVerse.verse}"
            </p>
            <p className="text-sm font-semibold text-slate-500 mt-2">— {dailyVerse.reference}</p>
          </div>
        ) : (
          <p className="text-sm text-slate-400">Gagal memuat ayat. Periksa koneksi internet Anda.</p>
        )}
      </div>

      {/* Secondary Actions */}
      <div className="space-y-4">
        <button 
          onClick={() => onNavigate(NavPage.BIBLE)}
          className="w-full bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between group active:scale-95 transition-all"
        >
          <div className="flex flex-col items-start">
            <span className="text-xs font-bold text-amber-500 uppercase">Baca Firman</span>
            <span className="font-bold text-slate-800">Buka Alkitab Digital</span>
          </div>
          <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-400 group-hover:text-amber-500 transition-colors">
            <ArrowRight size={20} />
          </div>
        </button>
        
        <button 
          onClick={() => onNavigate(NavPage.COMMUNITY)}
          className="w-full bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between group active:scale-95 transition-all"
        >
          <div className="flex flex-col items-start">
            <span className="text-xs font-bold text-blue-500 uppercase">Komunitas</span>
            <span className="font-bold text-slate-800">Tentang Salt & Light</span>
          </div>
          <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-400 group-hover:text-blue-500 transition-colors">
            <ArrowRight size={20} />
          </div>
        </button>
      </div>

      <div className="text-center pt-4">
        <p className="text-[10px] text-slate-300 uppercase tracking-widest font-bold">
          © 2024 Salt & Light Community
        </p>
      </div>
    </div>
  );
};

export default Home;
