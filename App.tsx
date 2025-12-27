
import React, { useState } from 'react';
import NeuroCanvas from './components/NeuroCanvas';
import VoiceAssistant from './components/VoiceAssistant';
import NeuroImage from './components/NeuroImage';
import DrawingCanvas from './components/DrawingCanvas';
import AlgorithmTracker from './components/AlgorithmTracker';
import Logo from './components/Logo';
import SocialRoom from './components/SocialRoom';
import ScienceHub from './components/ScienceHub';
import SavedGallery from './components/SavedGallery';
import { Palette, MessageSquare, BookOpen, ChevronRight, Home, Zap, Heart, Shield, Users, Microscope, Images } from 'lucide-react';

type View = 'home' | 'assistant' | 'drawing' | 'guide' | 'social' | 'science';

const App: React.FC = () => {
  const [view, setView] = useState<View>('home');

  const renderHome = () => (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-20 text-center relative overflow-hidden">
      {/* Background Glows with vibrant colors */}
      <div className="blur-circle w-[500px] h-[500px] bg-red-500/10 top-0 left-0 animate-pulse" />
      <div className="blur-circle w-[400px] h-[400px] bg-emerald-500/10 bottom-0 right-0 animate-pulse" style={{animationDelay: '1s'}} />
      <div className="blur-circle w-[600px] h-[600px] bg-amber-500/10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" style={{animationDelay: '2s'}} />
      <div className="blur-circle w-[300px] h-[300px] bg-purple-500/10 top-1/4 right-1/4 animate-pulse" style={{animationDelay: '1.5s'}} />

      <div className="neuro-float relative z-10 mb-12">
        <Logo size="lg" />
      </div>

      <h1 className="text-5xl md:text-8xl font-serif font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-amber-200 to-emerald-200 z-10 drop-shadow-2xl">
        NeuroFlow
      </h1>
      
      <p className="max-w-2xl text-lg md:text-2xl text-white/80 mb-12 leading-relaxed z-10 px-4 font-light">
        Neyrografika — bu grafik usul orqali ong osti bilan ishlash san'ati. 
        <span className="block mt-4 text-amber-300 font-medium">Burchaklarni yumshatish va neyrochiziqlar chizish orqali hayotingizda yangi imkoniyatlarni oching.</span>
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl z-10">
        <button 
          onClick={() => setView('assistant')}
          className="glass-panel p-8 rounded-[2rem] hover:bg-white/10 transition-all group border-white/10 hover:border-indigo-400/50"
        >
          <div className="w-14 h-14 bg-indigo-500/20 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:rotate-12 transition-all">
            <MessageSquare className="w-7 h-7 text-indigo-400" />
          </div>
          <h3 className="text-xl font-bold mb-2 text-white">AI Yo'riqchi</h3>
          <p className="text-xs text-gray-400">Ovozli yo'l ko'rsatuvchi hamroh.</p>
        </button>

        <button 
          onClick={() => setView('drawing')}
          className="glass-panel p-8 rounded-[2rem] hover:bg-white/10 transition-all group border-white/10 hover:border-emerald-400/50"
        >
          <div className="w-14 h-14 bg-emerald-500/20 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:-rotate-12 transition-all">
            <Palette className="w-7 h-7 text-emerald-400" />
          </div>
          <h3 className="text-xl font-bold mb-2 text-white">Ijodiy Maydon</h3>
          <p className="text-xs text-gray-400">Neyrochiziqlar yaratish maydoni.</p>
        </button>

        <button 
          onClick={() => setView('social')}
          className="glass-panel p-8 rounded-[2rem] hover:bg-white/10 transition-all group border-white/10 hover:border-purple-400/50"
        >
          <div className="w-14 h-14 bg-purple-500/20 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-all">
            <Users className="w-7 h-7 text-purple-400" />
          </div>
          <h3 className="text-xl font-bold mb-2 text-white">Do'stlar bilan</h3>
          <p className="text-xs text-gray-400">Birgalikda chizish va chat.</p>
        </button>

        <button 
          onClick={() => setView('science')}
          className="glass-panel p-8 rounded-[2rem] hover:bg-white/10 transition-all group border-white/10 hover:border-blue-400/50"
        >
          <div className="w-14 h-14 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:rotate-6 transition-all">
            <Microscope className="w-7 h-7 text-blue-400" />
          </div>
          <h3 className="text-xl font-bold mb-2 text-white">Olimlar va Manbalar</h3>
          <p className="text-xs text-gray-400">Neyrobiologiya va asarlar.</p>
        </button>

        <button 
          onClick={() => setView('guide')}
          className="glass-panel p-8 rounded-[2rem] hover:bg-white/10 transition-all group border-white/10 hover:border-amber-400/50 md:col-span-2 lg:col-span-1"
        >
          <div className="w-14 h-14 bg-amber-500/20 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-all">
            <BookOpen className="w-7 h-7 text-amber-400" />
          </div>
          <h3 className="text-xl font-bold mb-2 text-white">Qo'llanma</h3>
          <p className="text-xs text-gray-400">7 bosqichli algoritm sirlari.</p>
        </button>
      </div>
    </div>
  );

  const renderWorkspace = () => (
    <main className="relative z-10 w-full min-h-screen flex flex-col animate-[fadeIn_0.5s_ease-out]">
      <header className="px-6 py-4 md:px-12 flex justify-between items-center bg-black/40 backdrop-blur-xl border-b border-white/5">
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setView('home')}>
          <Logo size="sm" />
          <span className="font-serif text-2xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-amber-200">NeuroFlow</span>
        </div>
        
        <nav className="hidden xl:flex items-center gap-10">
          {[
            { id: 'assistant', label: 'AI Hamroh', color: 'amber' },
            { id: 'drawing', label: 'Maydon', color: 'emerald' },
            { id: 'social', label: 'Do\'stlar bilan', color: 'purple' },
            { id: 'science', label: 'Olimlar', color: 'blue' },
            { id: 'guide', label: 'Qo\'llanma', color: 'red' }
          ].map(nav => (
            <button 
              key={nav.id}
              onClick={() => setView(nav.id as View)}
              className={`text-xs font-bold tracking-widest uppercase transition ${view === nav.id ? `text-${nav.color}-400 border-b-2 border-${nav.color}-400` : 'text-gray-400 hover:text-white'}`}
            >
              {nav.label}
            </button>
          ))}
        </nav>
      </header>

      <section className="flex-1 container mx-auto px-4 py-8">
        {view === 'assistant' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch h-full">
            <div className="lg:col-span-8"><VoiceAssistant /></div>
            <div className="lg:col-span-4 flex flex-col gap-6">
              <NeuroImage />
              <div className="flex-1"><SavedGallery /></div>
            </div>
          </div>
        )}
        
        {view === 'drawing' && (
          <div className="space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[700px]">
              <div className="lg:col-span-9 h-full"><DrawingCanvas /></div>
              <div className="lg:col-span-3 flex flex-col gap-6">
                <AlgorithmTracker />
                <NeuroImage />
              </div>
            </div>
            
            <div id="gallery-section" className="pt-10 border-t border-white/5">
              <SavedGallery />
            </div>
          </div>
        )}

        {view === 'social' && <SocialRoom />}
        {view === 'science' && <ScienceHub />}

        {view === 'guide' && (
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 py-10">
            <AlgorithmTracker />
            <div className="space-y-6">
              <NeuroImage />
              <div className="glass-panel p-10 rounded-[2.5rem] border-amber-500/20 shadow-xl">
                <h3 className="text-2xl font-serif font-bold text-amber-300 mb-6">Nega aynan neyrografika?</h3>
                <div className="grid grid-cols-1 gap-4 text-gray-200">
                  <div className="flex gap-4 items-start bg-white/5 p-4 rounded-2xl">
                    <div className="w-8 h-8 rounded-lg bg-red-500/20 flex items-center justify-center shrink-0">
                      <Heart className="w-4 h-4 text-red-400" />
                    </div>
                    <div>
                      <p className="font-bold text-sm">Stressni kamaytiradi</p>
                      <p className="text-xs text-gray-400">Marker bilan ishlash meditativ holatga olib keladi.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start bg-white/5 p-4 rounded-2xl">
                    <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center shrink-0">
                      <Zap className="w-4 h-4 text-blue-400" />
                    </div>
                    <div>
                      <p className="font-bold text-sm">Yangi neyron aloqalari</p>
                      <p className="text-xs text-gray-400">Ongdagi eski qoliplarni yangi yechimlar bilan almashtiradi.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start bg-white/5 p-4 rounded-2xl">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center shrink-0">
                      <Shield className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div>
                      <p className="font-bold text-sm">Ziddiyatlarni yumshatish</p>
                      <p className="text-xs text-gray-400">Hayotiy qiyinchiliklarni "burchaklarni yumshatish" orqali hal qilish.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </main>
  );

  return (
    <div className={`min-h-screen shimmer-bg relative selection:bg-indigo-500/30`}>
      <NeuroCanvas active={true} />
      {view === 'home' ? renderHome() : renderWorkspace()}
    </div>
  );
};

export default App;
