
import React from 'react';
import { Mail, Phone, Instagram, MessageCircle } from 'lucide-react';

const Community: React.FC = () => {
  return (
    <div className="p-6 space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      {/* Header Info */}
      <div className="text-center space-y-2">
        <h2 className="serif text-3xl font-bold text-slate-800">Tentang Kami</h2>
        <div className="w-12 h-1 bg-amber-400 mx-auto rounded-full" />
        <p className="text-slate-500 max-w-[280px] mx-auto text-sm mt-4">
          Garam yang memberi rasa, Terang yang memberi cahaya. Komunitas yang berakar dalam Kristus.
        </p>
      </div>

      {/* Social Media & Contact */}
      <section className="space-y-4">
        <h3 className="font-bold text-slate-800 ml-1">Terhubung dengan Kami</h3>
        <div className="space-y-3">
          <div className="bg-white p-4 rounded-2xl shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-pink-500">
                <Instagram size={20} />
              </div>
              <span className="font-medium text-slate-700">@saltlight_community</span>
            </div>
            <a 
              href="https://www.instagram.com/salt_light_community?igsh=M3dkb2p3ZzU3aHN1"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-amber-600 bg-amber-50 px-3 py-1.5 rounded-lg active:scale-95 transition-transform"
            >
              Follow
            </a>
          </div>
          
          <a 
            href="https://wa.me/qr/24W5Q2R4SNDEK1"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-500 p-4 rounded-2xl shadow-lg flex items-center justify-between text-white active:scale-95 transition-transform cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <MessageCircle size={20} />
              <span className="font-bold">WhatsApp Hotline</span>
            </div>
            <span className="text-xs font-bold">Chat Sekarang</span>
          </a>
        </div>
      </section>

      {/* Simple Contact Footer */}
      <section className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
        <h4 className="font-bold text-slate-800 text-center mb-4">Hubungi Kami</h4>
        <div className="space-y-4">
          <div className="flex items-center gap-4 text-slate-600">
            <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-400">
              <Phone size={18} />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-400 uppercase font-bold">Telepon</span>
              <span className="text-sm font-medium">0816-1747-6602</span>
            </div>
          </div>
          <div className="flex items-center gap-4 text-slate-600">
            <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-400">
              <Mail size={18} />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-400 uppercase font-bold">Email</span>
              <span className="text-sm font-medium">contact@saltlight.org</span>
            </div>
          </div>
        </div>
      </section>

      <div className="text-center pt-8 pb-12">
        <p className="text-[10px] text-slate-300 uppercase tracking-[0.2em] font-bold">
          © 2024 Salt & Light Community
        </p>
      </div>
    </div>
  );
};

export default Community;
