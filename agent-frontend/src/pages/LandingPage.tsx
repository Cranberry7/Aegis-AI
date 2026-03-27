import React from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="fluid-gradient-bg text-on-surface font-body selection:bg-primary/30 min-h-screen overflow-x-hidden w-full relative z-50">
      <div className="mesh-glow"></div>
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between bg-black/40 backdrop-blur-2xl rounded-full mt-4 mx-auto max-w-fit px-6 py-2 border border-white/5 shadow-2xl">
        <div className="flex items-center gap-8">
          <span className="font-['Dancing_Script'] text-2xl text-purple-300">Aegis</span>
          <div className="hidden md:flex items-center gap-6">
            <a className="font-['Epilogue'] tracking-tight text-purple-300 font-bold hover:text-white transition-all duration-300 scale-95 active:scale-90" href="#">Home</a>
          </div>
        </div>
      </nav>
      
      <main className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-20">
        <section className="max-w-4xl w-full text-center z-10">
          <h1 className="font-['Dancing_Script'] text-7xl md:text-9xl text-primary drop-shadow-[0_0_25px_rgba(192,161,249,0.4)] mb-6 animate-pulse transition-all duration-1000">
            Aegis AI
          </h1>
          <p className="font-label text-on-surface-variant uppercase tracking-[0.4em] text-xs md:text-sm mb-8 opacity-80">
            Processing your consciousness...
          </p>
          <p className="font-body text-lg md:text-xl text-on-surface/90 leading-relaxed mb-12 max-w-2xl mx-auto font-light">
            An ethereal bridge between human thought and synthetic intelligence. Aegis transcends mere computation to offer deep, resonant insights through a cinematic interface designed for the focused explorer.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <button 
              onClick={() => navigate('/chat')}
              className="px-12 py-5 rounded-2xl font-label text-base font-bold uppercase tracking-[0.2em] bg-gradient-to-r from-primary to-inverse-primary text-black shadow-[0_0_30px_rgba(192,161,249,0.5)] hover:shadow-[0_0_60px_rgba(192,161,249,0.8)] transition-all duration-500 scale-100 hover:scale-105 active:scale-95">
                Get Started
            </button>
          </div>
        </section>
        
        <section className="mt-24 w-full max-w-6xl z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-black/20 backdrop-blur-md p-8 rounded-xl border border-white/5 hover:border-white/10 hover:bg-black/30 transition-all duration-300 group">
              <h3 className="font-headline text-xl text-on-surface mb-3">Synthesized Insight</h3>
              <p className="font-body text-sm text-on-surface-variant leading-relaxed">Leveraging the latest in neural architecture to provide answers that feel intuitive, not just calculated.</p>
            </div>
            <div className="bg-black/20 backdrop-blur-md p-8 rounded-xl border border-white/5 hover:border-white/10 hover:bg-black/30 transition-all duration-300 group">
              <h3 className="font-headline text-xl text-on-surface mb-3">Atmospheric Interface</h3>
              <p className="font-body text-sm text-on-surface-variant leading-relaxed">Experience a workspace that adapts to the mood of your inquiries, using tonal depth and light.</p>
            </div>
            <div className="bg-black/20 backdrop-blur-md p-8 rounded-xl border border-white/5 hover:border-white/10 hover:bg-black/30 transition-all duration-300 group">
              <h3 className="font-headline text-xl text-on-surface mb-3">Private Oracle</h3>
              <p className="font-body text-sm text-on-surface-variant leading-relaxed">Your data remains within the void. Encrypted local-first processing ensures complete cognitive privacy.</p>
            </div>
          </div>
        </section>
      </main>
      
      <footer className="w-full flex flex-col md:flex-row items-center justify-center gap-8 px-4 py-12 relative z-10">
        <span className="font-label text-[10px] uppercase opacity-40 text-slate-400">© 2026 Aegis - The Ethereal Interface</span>
        <div className="flex gap-4">
          <a className="font-label text-[10px] uppercase opacity-40 text-slate-400 hover:text-purple-300 hover:opacity-100 transition-all" href="#">Privacy</a>
          <a className="font-label text-[10px] uppercase opacity-40 text-slate-400 hover:text-purple-300 hover:opacity-100 transition-all" href="#">Terms</a>
          <a className="font-label text-[10px] uppercase opacity-40 text-slate-400 hover:text-purple-300 hover:opacity-100 transition-all" href="#">Support</a>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
