
import React from 'react';
import { Song } from '../types';

interface SongCardProps {
  song: Song;
  index: number;
}

const SongCard: React.FC<SongCardProps> = ({ song, index }) => {
  const spotifyUrl = `https://open.spotify.com/search/${encodeURIComponent(`${song.artist} ${song.title}`)}`;

  return (
    <div 
      className="glass-panel rounded-2xl p-6 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:border-green-500/30 group relative overflow-hidden"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1 pr-4">
          <h3 className="text-xl font-bold text-white group-hover:text-green-400 transition-colors line-clamp-1">
            {song.title}
          </h3>
          <p className="text-slate-400 font-medium">{song.artist}</p>
          {song.album && <p className="text-xs text-slate-500 mt-1 uppercase tracking-tighter">{song.album} • {song.year}</p>}
        </div>
        <span className="shrink-0 px-2 py-1 bg-green-500/10 text-green-400 text-[10px] font-bold uppercase tracking-widest rounded-md border border-green-500/20">
          {song.emotionalContext}
        </span>
      </div>
      
      <p className="text-slate-300 text-sm leading-relaxed mb-6 italic opacity-80 group-hover:opacity-100 transition-opacity">
        "{song.description}"
      </p>
      
      <a 
        href={spotifyUrl} 
        target="_blank" 
        rel="noopener noreferrer"
        className="w-full inline-flex items-center justify-center px-4 py-3 bg-[#1DB954] hover:bg-[#1ed760] text-black text-sm font-bold rounded-xl transition-all gap-2 shadow-lg shadow-green-900/20 active:scale-95"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.49 17.306c-.215.353-.675.464-1.024.25-2.862-1.748-6.464-2.143-10.706-1.176-.403.093-.81-.16-.902-.562-.093-.403.16-.81.562-.902 4.643-1.062 8.625-.615 11.82 1.334.348.214.46.674.25 1.056zm1.464-3.258c-.27.442-.847.582-1.288.312-3.277-2.014-8.272-2.597-12.146-1.42-.5.152-1.026-.13-1.178-.63-.153-.5.13-1.026.63-1.178 4.426-1.343 9.932-.693 13.67 1.605.44.27.58.846.312 1.31zm.126-3.393C15.222 8.3 8.81 8.087 5.093 9.215c-.593.18-1.22-.158-1.4-.75-.18-.592.158-1.22.75-1.4 4.274-1.297 11.353-1.047 15.82 1.604.533.317.707 1.01.39 1.543-.318.533-1.01.708-1.543.39z"/></svg>
        Play on Spotify
      </a>
    </div>
  );
};

export default SongCard;
