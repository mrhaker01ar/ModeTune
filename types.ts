
export interface Song {
  title: string;
  artist: string;
  album?: string;
  year?: string;
  description: string;
  emotionalContext: string;
}

export interface RecommendationResponse {
  mood: string;
  summary: string;
  songs: Song[];
  playlistTitle?: string;
}

export interface Playlist {
  title: string;
  description: string;
  songs: Song[];
}
