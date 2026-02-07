import React, { useState, useRef, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import { songs } from "./data/songs";
import PlayingView from "./components/PlayingView";
import { Play, Search as SearchIcon } from "lucide-react";

export default function App() {
  const [view, setView] = useState("home");
  const [currentSong, setCurrentSong] = useState(songs[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isAutoplay, setAutoplay] = useState(true);
  const [likedSongs, setLikedSongs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef(null);

  // Sync Volume/Mute
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  // Handle Search Filtering
  const filteredSongs = songs.filter(
    (s) =>
      s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.artist.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  // Handle Liked Songs List
  const savedSongs = songs.filter((s) => likedSongs.includes(s.id));

  const playSong = (song) => {
    setCurrentSong(song);
    setIsPlaying(true);
    setView("playing");
    setProgress(0);
    setCurrentTime(0);

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = song.audioUrl;
      audioRef.current.load();
      audioRef.current.play().catch((e) => console.log("Playback error", e));
    }
  };

  // THE FIX: Stop music when closing the window
  const closePlayer = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setIsPlaying(false);
    setView("home");
  };

  const skipSong = (dir) => {
    const idx = songs.findIndex((s) => s.id === currentSong.id);
    const nextIdx =
      dir === "next"
        ? (idx + 1) % songs.length
        : (idx - 1 + songs.length) % songs.length;
    playSong(songs[nextIdx]);
  };

  const toggleLike = (id) => {
    setLikedSongs((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
    );
  };

  return (
    <div className="flex h-screen bg-black text-white overflow-hidden font-sans">
      <audio
        ref={audioRef}
        onTimeUpdate={() => {
          if (audioRef.current) {
            setCurrentTime(audioRef.current.currentTime);
            setProgress(
              (audioRef.current.currentTime / audioRef.current.duration) * 100,
            );
          }
        }}
        onEnded={() => (isAutoplay ? skipSong("next") : setIsPlaying(false))}
      />

      <Sidebar setView={setView} />

      <main className="flex-1 overflow-y-auto bg-gradient-to-b from-[#121212] to-black p-8">
        {/* Home View */}
        {view === "home" && (
          <>
            <h1 className="text-3xl font-black mb-8">Explore Music</h1>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
              {songs.map((song) => (
                <SongCard
                  key={song.id}
                  song={song}
                  onClick={() => playSong(song)}
                />
              ))}
            </div>
          </>
        )}

        {/* Search View */}
        {view === "search" && (
          <>
            <div className="relative mb-10 max-w-md">
              <SearchIcon
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                size={20}
              />
              <input
                autoFocus
                type="text"
                placeholder="Search artists or songs..."
                className="w-full bg-[#181818] p-4 pl-12 rounded-full outline-none focus:ring-2 ring-white/20 transition"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
              {filteredSongs.map((song) => (
                <SongCard
                  key={song.id}
                  song={song}
                  onClick={() => playSong(song)}
                />
              ))}
            </div>
          </>
        )}

        {/* Liked Songs View */}
        {view === "liked" && (
          <>
            <h1 className="text-3xl font-black mb-8 text-white">Liked Songs</h1>
            {savedSongs.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                {savedSongs.map((song) => (
                  <SongCard
                    key={song.id}
                    song={song}
                    onClick={() => playSong(song)}
                  />
                ))}
              </div>
            ) : (
              <p className="text-gray-500">You haven't liked any songs yet.</p>
            )}
          </>
        )}

        {view === "playing" && (
          <PlayingView
            currentSong={currentSong}
            isPlaying={isPlaying}
            togglePlay={() => {
              if (isPlaying) audioRef.current.pause();
              else audioRef.current.play();
              setIsPlaying(!isPlaying);
            }}
            skipSong={skipSong}
            songs={songs}
            progress={progress}
            currentTime={currentTime}
            closePlayer={closePlayer}
            isAutoplay={isAutoplay}
            setAutoplay={setAutoplay}
            isLiked={likedSongs.includes(currentSong.id)}
            onLike={() => toggleLike(currentSong.id)}
            volume={volume}
            onVolumeChange={(e) => setVolume(parseFloat(e.target.value))}
            isMuted={isMuted}
            setIsMuted={setIsMuted}
            handleSeek={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const percent = (e.clientX - rect.left) / rect.width;
              audioRef.current.currentTime =
                percent * audioRef.current.duration;
            }}
          />
        )}
      </main>
    </div>
  );
}

// Simple Song Card Component
function SongCard({ song, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-[#181818] p-4 rounded-lg cursor-pointer hover:bg-[#282828] transition group"
    >
      <img
        src={song.img}
        className="rounded-md mb-4 shadow-lg w-full aspect-square object-cover"
        alt=""
      />
      <p className="font-bold truncate">{song.title}</p>
      <p className="text-gray-500 text-xs">{song.artist}</p>
    </div>
  );
}
