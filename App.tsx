
import React, { useState } from 'react';
import { getMusicRecommendations } from './services/geminiService';
import { RecommendationResponse } from './types';
import SongCard from './components/SongCard';

const App: React.FC = () => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RecommendationResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPlaylistMode, setIsPlaylistMode] = useState(false);

  const handleSubmit = async (e: React.FormEvent, asPlaylist: boolean = false) => {
    if (e) e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    setError(null);
    setIsPlaylistMode(asPlaylist);
    
    try {
      const data = await getMusicRecommendations(input, asPlaylist);
      setResult(data);
    } catch (err) {
      console.error(err);
      setError('The AI is having trouble tuning into that frequency. Try rephrasing your mood.');
    } finally {
      setLoading(false);
    }
  };

  const clearSearch = () => {
    setResult(null);
    setInput('');
    setIsPlaylistMode(false);
  };

  const openSpotifyMix = () => {
    if (!result) return;
    // Targeting Spotify's search to find the most relevant "Mood" curated by Spotify or the AI title
    const searchUrl = `https://open.spotify.com/search/${encodeURIComponent(result.playlistTitle || result.mood)}`;
    window.open(searchUrl, '_blank');
  };

  return (
    <div className="min-h-screen pb-20 selection:bg-green-500/30">
      {/* Header */}
      <nav className="sticky top-0 z-50 glass-panel py-5 px-6 mb-8 border-b border-white/5">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3" onClick={clearSearch} style={{cursor: 'pointer'}}>
            <div className="w-10 h-10 bg-[#1DB954] rounded-full flex items-center justify-center shadow-lg shadow-green-500/20">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-black" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.49 17.306c-.215.353-.675.464-1.024.25-2.862-1.748-6.464-2.143-10.706-1.176-.403.093-.81-.16-.902-.562-.093-.403.16-.81.562-.902 4.643-1.062 8.625-.615 11.82 1.334.348.214.46.674.25 1.056zm1.464-3.258c-.27.442-.847.582-1.288.312-3.277-2.014-8.272-2.597-12.146-1.42-.5.152-1.026-.13-1.178-.63-.153-.5.13-1.026.63-1.178 4.426-1.343 9.932-.693 13.67 1.605.44.27.58.846.312 1.31zm.126-3.393C15.222 8.3 8.81 8.087 5.093 9.215c-.593.18-1.22-.158-1.4-.75-.18-.592.158-1.22.75-1.4 4.274-1.297 11.353-1.047 15.82 1.604.533.317.707 1.01.39 1.543-.318.533-1.01.708-1.543.39z"/></svg>
            </div>
            <h1 className="text-2xl font-black tracking-tighter text-white">
              MoodTune<span className="text-[#1DB954]">PRO</span>
            </h1>
          </div>
          <div className="hidden md:block text-slate-500 text-xs font-bold uppercase tracking-widest">
            AI Emotional Discovery
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6">
        {!result && (
          <section className="mt-12 mb-16 text-center animate-in fade-in duration-1000 zoom-in-95">
            <h2 className="text-5xl md:text-6xl font-black mb-6 leading-none tracking-tighter text-white">
              Stop searching.<br/><span className="text-[#1DB954]">Start feeling.</span>
            </h2>
            <p className="text-slate-400 text-xl mb-12 max-w-xl mx-auto font-medium">
              Tell us exactly how you feel. We'll find the songs you didn't know you needed.
            </p>
            
            <form onSubmit={(e) => handleSubmit(e, false)} className="relative max-w-2xl mx-auto group">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="I'm feeling that weird mixture of excitement for a new job but also that deep fear of failing in front of everyone..."
                className="w-full glass-panel rounded-3xl p-8 pr-16 text-white text-lg placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-green-500/50 min-h-[180px] resize-none transition-all shadow-2xl border-white/10"
                disabled={loading}
              />
              
              <div className="flex flex-wrap gap-4 mt-6 justify-center">
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-white/5 hover:bg-white/10 text-white font-bold transition-all hover:scale-105 disabled:opacity-30 border border-white/10"
                >
                   {loading && !isPlaylistMode ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>}
                   Analyze Emotion
                </button>
                <button
                  type="button"
                  onClick={(e) => handleSubmit(e as any, true)}
                  disabled={loading || !input.trim()}
                  className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-[#1DB954] text-black font-black transition-all hover:scale-105 hover:bg-[#1ed760] shadow-xl shadow-green-500/20 disabled:opacity-30"
                >
                   {loading && isPlaylistMode ? <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div> : <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20v-6M9 18V6l12-2v12"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>}
                   Build Custom Mix
                </button>
              </div>
            </form>
          </section>
        )}

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-6 rounded-2xl text-center mb-8 font-bold animate-bounce">
            {error}
          </div>
        )}

        {result && (
          <div className="space-y-10 animate-in fade-in slide-in-from-bottom-10 duration-1000 ease-out">
            <div className="glass-panel p-10 rounded-[2.5rem] border-white/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-6">
                 <button onClick={clearSearch} className="text-slate-500 hover:text-white transition-all hover:rotate-90">
                   <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
                 </button>
              </div>
              
              <div className="flex items-center gap-4 mb-8">
                <span className="px-5 py-2 bg-green-500 text-black rounded-full text-xs font-black uppercase tracking-widest shadow-lg shadow-green-500/40">
                  {result.mood}
                </span>
                <div className="h-[1px] flex-1 bg-gradient-to-r from-green-500/50 to-transparent"></div>
              </div>

              {result.playlistTitle && (
                <h2 className="text-4xl md:text-5xl font-black mb-6 text-white tracking-tighter leading-none">
                  {result.playlistTitle}
                </h2>
              )}

              <p className="text-2xl text-slate-300 leading-snug font-medium mb-10 max-w-2xl">
                {result.summary}
              </p>

              <button 
                onClick={openSpotifyMix}
                className="inline-flex items-center gap-3 px-10 py-5 bg-[#1DB954] hover:bg-[#1ed760] text-black rounded-2xl font-black transition-all hover:scale-[1.03] shadow-2xl shadow-green-500/30 active:scale-95"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.49 17.306c-.215.353-.675.464-1.024.25-2.862-1.748-6.464-2.143-10.706-1.176-.403.093-.81-.16-.902-.562-.093-.403.16-.81.562-.902 4.643-1.062 8.625-.615 11.82 1.334.348.214.46.674.25 1.056zm1.464-3.258c-.27.442-.847.582-1.288.312-3.277-2.014-8.272-2.597-12.146-1.42-.5.152-1.026-.13-1.178-.63-.153-.5.13-1.026.63-1.178 4.426-1.343 9.932-.693 13.67 1.605.44.27.58.846.312 1.31zm.126-3.393C15.222 8.3 8.81 8.087 5.093 9.215c-.593.18-1.22-.158-1.4-.75-.18-.592.158-1.22.75-1.4 4.274-1.297 11.353-1.047 15.82 1.604.533.317.707 1.01.39 1.543-.318.533-1.01.708-1.543.39z"/></svg>
                Launch Spotify Experience
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {result.songs.map((song, idx) => (
                <SongCard key={`${song.title}-${idx}`} song={song} index={idx} />
              ))}
            </div>
          </div>
        )}

        {!result && !loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto mt-12 opacity-30 hover:opacity-100 transition-all duration-500">
            <button onClick={() => setInput("An eerie walk through a fog-covered forest at 3 AM")} className="glass-panel p-5 rounded-2xl text-sm hover:bg-white/5 transition-colors text-left border-white/5 font-semibold">
              "Fog-covered forest at 3 AM"
            </button>
            <button onClick={() => setInput("The sheer adrenaline of a first date going perfectly")} className="glass-panel p-5 rounded-2xl text-sm hover:bg-white/5 transition-colors text-left border-white/5 font-semibold">
              "Adrenaline of a perfect first date"
            </button>
            <button onClick={() => setInput("Staring at the ceiling on a Sunday afternoon, missing someone who doesn't miss me")} className="glass-panel p-5 rounded-2xl text-sm hover:bg-white/5 transition-colors text-left border-white/5 font-semibold">
              "Sunday longing for the past"
            </button>
          </div>
        )}
      </main>

      <footer className="fixed bottom-0 left-0 right-0 py-6 text-center text-slate-700 text-[11px] font-black tracking-[0.3em] uppercase pointer-events-none bg-gradient-to-t from-[#0f172a] to-transparent">
        Powered by Gemini 3 Pro • Spotify Certified Routing
      </footer>
    </div>
  );
};

export default App;
