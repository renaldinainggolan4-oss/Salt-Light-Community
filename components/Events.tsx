
import React, { useState, useRef } from 'react';
import { ArrowLeft, MapPin, Clock, CheckCircle2, Plus, X, Camera, Image as ImageIcon } from 'lucide-react';
import { Activity } from '../types';

interface EventsProps {
  onBack: () => void;
}

const Events: React.FC<EventsProps> = ({ onBack }) => {
  const [joined, setJoined] = useState<number[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [activities, setActivities] = useState<Activity[]>([
    {
      id: 1,
      title: "Kebaktian Padang Pemuda",
      date: "Sabtu, 25 Mei 2024",
      time: "08:00 - 15:00",
      location: "Taman Bunga Nusantara",
      category: "Pemuda",
      image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: 2,
      title: "Workshop Digital Ministry",
      date: "Minggu, 26 Mei 2024",
      time: "13:00 - selesai",
      location: "R. Serbaguna Lt. 2",
      category: "Umum",
      image: "https://images.unsplash.com/photo-1591115765373-520b7a052565?auto=format&fit=crop&q=80&w=400"
    }
  ]);

  const [newActivity, setNewActivity] = useState({
    title: '',
    date: '',
    time: '',
    location: '',
    category: 'Umum',
    image: ''
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const toggleJoin = (id: number) => {
    if (joined.includes(id)) {
      setJoined(joined.filter(item => item !== id));
    } else {
      setJoined([...joined, id]);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewActivity({ ...newActivity, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newActivity.title || !newActivity.date) return;

    const activityToAdd: Activity = {
      id: Date.now(),
      ...newActivity,
      image: newActivity.image || 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&q=80&w=400'
    };

    setActivities([activityToAdd, ...activities]);
    setNewActivity({ title: '', date: '', time: '', location: '', category: 'Umum', image: '' });
    setShowAddForm(false);
  };

  return (
    <div className="relative min-h-full pb-20">
      <div className="p-6 space-y-6 animate-in slide-in-from-right duration-300">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="p-2 bg-white rounded-xl shadow-sm border border-slate-100 text-slate-600">
              <ArrowLeft size={20} />
            </button>
            <h2 className="text-xl font-bold text-slate-800">Kegiatan Kita</h2>
          </div>
          <button 
            onClick={() => setShowAddForm(true)}
            className="flex items-center gap-2 bg-amber-500 text-white px-4 py-2 rounded-xl font-bold text-sm shadow-lg shadow-amber-200 active:scale-95 transition-all"
          >
            <Plus size={18} />
            Tambah
          </button>
        </div>

        <div className="space-y-6">
          {activities.map(act => (
            <div key={act.id} className="bg-white rounded-[32px] overflow-hidden shadow-md border border-slate-50">
              <div className="relative h-48">
                <img src={act.image} className="w-full h-full object-cover" alt={act.title} />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-blue-600">
                  {act.category}
                </div>
              </div>
              <div className="p-6 space-y-4">
                <h3 className="text-lg font-bold text-slate-800">{act.title}</h3>
                <div className="space-y-2 text-sm text-slate-500">
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-amber-500" />
                    <span>{act.date} • {act.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-amber-500" />
                    <span>{act.location}</span>
                  </div>
                </div>
                <button 
                  onClick={() => toggleJoin(act.id)}
                  className={`w-full py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 ${
                    joined.includes(act.id) 
                    ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' 
                    : 'bg-amber-500 text-white shadow-lg shadow-amber-200 active:scale-95'
                  }`}
                >
                  {joined.includes(act.id) ? (
                    <>
                      <CheckCircle2 size={18} />
                      Sudah Terdaftar
                    </>
                  ) : 'Daftar Sekarang'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Activity Modal Overlay */}
      {showAddForm && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-lg rounded-t-[40px] sm:rounded-[40px] p-8 space-y-6 max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom duration-500">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold text-slate-800">Tambah Kegiatan</h3>
              <button onClick={() => setShowAddForm(false)} className="p-2 bg-slate-100 rounded-full text-slate-500">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Photo Upload Area */}
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="relative h-44 bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl overflow-hidden flex flex-col items-center justify-center cursor-pointer hover:border-amber-400 transition-colors group"
              >
                {newActivity.image ? (
                  <>
                    <img src={newActivity.image} className="w-full h-full object-cover" alt="Preview" />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Camera className="text-white" size={32} />
                    </div>
                  </>
                ) : (
                  <div className="text-center space-y-2">
                    <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center mx-auto text-slate-400">
                      <ImageIcon size={24} />
                    </div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Upload Foto Kegiatan</p>
                  </div>
                )}
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleImageUpload} 
                  accept="image/*" 
                  className="hidden" 
                />
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Nama Kegiatan</label>
                  <input 
                    type="text" 
                    required
                    value={newActivity.title}
                    onChange={e => setNewActivity({...newActivity, title: e.target.value})}
                    placeholder="Contoh: Ibadah Natal"
                    className="w-full mt-1 bg-slate-50 border-none rounded-2xl px-5 py-4 text-sm focus:ring-2 focus:ring-amber-500 outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Tanggal</label>
                    <input 
                      type="date" 
                      required
                      value={newActivity.date}
                      onChange={e => setNewActivity({...newActivity, date: e.target.value})}
                      className="w-full mt-1 bg-slate-50 border-none rounded-2xl px-5 py-4 text-sm focus:ring-2 focus:ring-amber-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Waktu</label>
                    <input 
                      type="text" 
                      placeholder="09:00 - Selesai"
                      value={newActivity.time}
                      onChange={e => setNewActivity({...newActivity, time: e.target.value})}
                      className="w-full mt-1 bg-slate-50 border-none rounded-2xl px-5 py-4 text-sm focus:ring-2 focus:ring-amber-500 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Lokasi</label>
                  <input 
                    type="text" 
                    placeholder="Nama gedung atau ruangan"
                    value={newActivity.location}
                    onChange={e => setNewActivity({...newActivity, location: e.target.value})}
                    className="w-full mt-1 bg-slate-50 border-none rounded-2xl px-5 py-4 text-sm focus:ring-2 focus:ring-amber-500 outline-none"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Kategori</label>
                  <select 
                    value={newActivity.category}
                    onChange={e => setNewActivity({...newActivity, category: e.target.value})}
                    className="w-full mt-1 bg-slate-50 border-none rounded-2xl px-5 py-4 text-sm focus:ring-2 focus:ring-amber-500 outline-none"
                  >
                    <option value="Umum">Umum</option>
                    <option value="Pemuda">Pemuda</option>
                    <option value="Anak">Anak (Sekolah Minggu)</option>
                    <option value="Wanita">Wanita / Pria</option>
                  </select>
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-slate-900 text-white py-5 rounded-[2rem] font-bold shadow-xl shadow-slate-200 active:scale-95 transition-all mt-4"
              >
                Simpan Kegiatan
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Events;
