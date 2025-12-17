
import React, { useState, useEffect } from 'react';
import { ChevronDown, Bookmark, Share2, BookOpen, Loader2 } from 'lucide-react';
import { GoogleGenAI, Type } from "@google/genai";

const BIBLE_BOOKS = [
  // Perjanjian Lama
  { name: 'Kejadian', chapters: 50 }, { name: 'Keluaran', chapters: 40 }, { name: 'Imamat', chapters: 27 },
  { name: 'Bilangan', chapters: 36 }, { name: 'Ulangan', chapters: 34 }, { name: 'Yosua', chapters: 24 },
  { name: 'Hakim-hakim', chapters: 21 }, { name: 'Rut', chapters: 4 }, { name: '1 Samuel', chapters: 31 },
  { name: '2 Samuel', chapters: 24 }, { name: '1 Raja-raja', chapters: 22 }, { name: '2 Raja-raja', chapters: 25 },
  { name: '1 Tawarikh', chapters: 29 }, { name: '2 Tawarikh', chapters: 36 }, { name: 'Ezra', chapters: 10 },
  { name: 'Nehemia', chapters: 13 }, { name: 'Ester', chapters: 10 }, { name: 'Ayub', chapters: 42 },
  { name: 'Mazmur', chapters: 150 }, { name: 'Amsal', chapters: 31 }, { name: 'Pengkhotbah', chapters: 12 },
  { name: 'Kidung Agung', chapters: 8 }, { name: 'Yesaya', chapters: 66 }, { name: 'Yeremia', chapters: 52 },
  { name: 'Ratapan', chapters: 5 }, { name: 'Yehezkiel', chapters: 48 }, { name: 'Daniel', chapters: 12 },
  { name: 'Hosea', chapters: 14 }, { name: 'Yoel', chapters: 3 }, { name: 'Amos', chapters: 9 },
  { name: 'Obaja', chapters: 1 }, { name: 'Yunus', chapters: 4 }, { name: 'Mikha', chapters: 7 },
  { name: 'Nahum', chapters: 3 }, { name: 'Habakuk', chapters: 3 }, { name: 'Zefanya', chapters: 3 },
  { name: 'Hagai', chapters: 2 }, { name: 'Zakharia', chapters: 14 }, { name: 'Maleakhi', chapters: 4 },
  // Perjanjian Baru
  { name: 'Matius', chapters: 28 }, { name: 'Markus', chapters: 16 }, { name: 'Lukas', chapters: 24 },
  { name: 'Yohanes', chapters: 21 }, { name: 'Kisah Para Rasul', chapters: 28 }, { name: 'Roma', chapters: 16 },
  { name: '1 Korintus', chapters: 16 }, { name: '2 Korintus', chapters: 13 }, { name: 'Galatia', chapters: 6 },
  { name: 'Efesus', chapters: 6 }, { name: 'Filipi', chapters: 4 }, { name: 'Kolose', chapters: 4 },
  { name: '1 Tesalonika', chapters: 5 }, { name: '2 Tesalonika', chapters: 3 }, { name: '1 Timotius', chapters: 6 },
  { name: '2 Timotius', chapters: 4 }, { name: 'Titus', chapters: 3 }, { name: 'Filemon', chapters: 1 },
  { name: 'Ibrani', chapters: 13 }, { name: 'Yakobus', chapters: 5 }, { name: '1 Petrus', chapters: 5 },
  { name: '2 Petrus', chapters: 3 }, { name: '1 Yohanes', chapters: 5 }, { name: '2 Yohanes', chapters: 1 },
  { name: '3 Yohanes', chapters: 1 }, { name: 'Yudas', chapters: 1 }, { name: 'Wahyu', chapters: 22 }
];

const Bible: React.FC = () => {
  const [selectedBook, setSelectedBook] = useState(BIBLE_BOOKS[0].name);
  const [selectedChapter, setSelectedChapter] = useState(1);
  const [verses, setVerses] = useState<{ verse: number; text: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [highlightedVerses, setHighlightedVerses] = useState<number[]>([]);

  useEffect(() => {
    const fetchVerses = async () => {
      setLoading(true);
      setError(null);
      setHighlightedVerses([]); // Reset highlights when changing chapter
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
        const prompt = `Berikan seluruh ayat Alkitab Indonesia Terjemahan Baru (TB) untuk kitab ${selectedBook} pasal ${selectedChapter}. Tampilkan semua ayat yang ada di pasal tersebut tanpa terkecuali. Pastikan teksnya akurat sesuai Terjemahan Baru.`;
        
        const response = await ai.models.generateContent({
          model: "gemini-3-flash-preview",
          contents: prompt,
          config: {
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  verse: { type: Type.INTEGER, description: "Nomor urut ayat" },
                  text: { type: Type.STRING, description: "Teks lengkap ayat" }
                },
                required: ["verse", "text"]
              }
            }
          }
        });

        const text = response.text;
        if (text) {
          const parsedVerses = JSON.parse(text);
          setVerses(parsedVerses);
          // Scroll content area back to top
          const scrollContainer = document.querySelector('.bible-content-area');
          if (scrollContainer) scrollContainer.scrollTop = 0;
        }
      } catch (err) {
        console.error("Error fetching Bible verses:", err);
        setError("Maaf, tidak dapat memuat ayat saat ini. Pastikan Anda terhubung ke internet.");
      } finally {
        setLoading(false);
      }
    };

    fetchVerses();
  }, [selectedBook, selectedChapter]);

  const toggleHighlight = (verseNum: number) => {
    setHighlightedVerses(prev => 
      prev.includes(verseNum) 
        ? prev.filter(v => v !== verseNum) 
        : [...prev, verseNum]
    );
  };

  const currentBook = BIBLE_BOOKS.find(b => b.name === selectedBook);

  return (
    <div className="flex flex-col h-full animate-in fade-in duration-500 bg-white">
      {/* Book & Chapter Selectors Header */}
      <div className="p-4 flex gap-2 overflow-x-auto bg-white border-b border-slate-100 scrollbar-hide shadow-sm sticky top-0 z-10">
        <div className="relative shrink-0">
          <select 
            value={selectedBook}
            onChange={(e) => {
              setSelectedBook(e.target.value);
              setSelectedChapter(1);
            }}
            className="appearance-none bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 pr-10 text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all outline-none"
          >
            {BIBLE_BOOKS.map(book => (
              <option key={book.name} value={book.name}>{book.name}</option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={14} />
        </div>
        <div className="relative shrink-0">
          <select 
            value={selectedChapter}
            onChange={(e) => setSelectedChapter(Number(e.target.value))}
            className="appearance-none bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 pr-10 text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all outline-none"
          >
            {Array.from({ length: currentBook?.chapters || 1 }, (_, i) => (
              <option key={i + 1} value={i + 1}>{i + 1}</option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={14} />
        </div>
      </div>

      {/* Verse Content Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#fafafa] bible-content-area">
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
                <BookOpen className="text-amber-500" size={24} />
                {selectedBook} {selectedChapter}
              </h3>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Terjemahan Baru (TB)</p>
            </div>
            <div className="flex gap-1">
               <button className="p-2.5 text-slate-400 hover:text-amber-500 hover:bg-amber-50 rounded-full transition-all active:scale-90"><Bookmark size={20} /></button>
               <button className="p-2.5 text-slate-400 hover:text-amber-500 hover:bg-amber-50 rounded-full transition-all active:scale-90"><Share2 size={20} /></button>
            </div>
          </div>

          <div className="w-10 h-1 bg-amber-400 rounded-full opacity-50" />

          {loading ? (
            <div className="flex flex-col items-center justify-center py-24 space-y-4 text-slate-400">
              <Loader2 className="animate-spin text-amber-500" size={40} />
              <div className="text-center">
                <p className="text-base font-bold text-slate-600 animate-pulse">Menyiapkan Firman...</p>
              </div>
            </div>
          ) : error ? (
            <div className="p-8 bg-red-50 border border-red-100 text-red-600 rounded-3xl text-center space-y-4 shadow-sm">
              <p className="text-sm font-bold">{error}</p>
              <button 
                onClick={() => setSelectedChapter(c => c)} 
                className="text-xs underline font-black uppercase tracking-widest"
              >
                Coba Lagi
              </button>
            </div>
          ) : (
            <div className="space-y-4 pb-32">
              {verses.length > 0 ? verses.map((v) => (
                <div 
                  key={v.verse} 
                  onClick={() => toggleHighlight(v.verse)}
                  className={`flex gap-5 group cursor-pointer p-3 -mx-3 rounded-2xl transition-all duration-200 active:scale-[0.98] ${
                    highlightedVerses.includes(v.verse) 
                      ? 'bg-amber-100/70 shadow-sm border border-amber-200/30' 
                      : 'hover:bg-slate-100/50'
                  }`}
                >
                  <div className="flex flex-col items-center w-8 shrink-0 mt-1.5">
                    <span className={`text-[10px] font-black transition-colors ${
                      highlightedVerses.includes(v.verse) ? 'text-amber-600' : 'text-amber-500/40'
                    }`}>{v.verse}</span>
                  </div>
                  <p className="text-slate-700 leading-relaxed text-[1.15rem] flex-1 font-medium serif tracking-wide">
                    {v.text}
                  </p>
                </div>
              )) : (
                <div className="text-center py-10 text-slate-400">
                  <p className="text-sm italic">Memuat ayat...</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Bible;
