import React, { useState, useRef, useEffect } from "react";
import { songs as songData } from "./data/songs";
import Sidebar from "./components/Sidebar";
import PlayingView from "./components/PlayingView";
import { Play, Plus, Search as SearchIcon, CheckCircle2 } from "lucide-react";

export default function App() {
  const [view, setView] = useState("home");
  const [currentSong, setCurrentSong] = useState(songData[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isAutoplay, setAutoplay] = useState(true);
  const [likedSongs, setLikedSongs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [playlists, setPlaylists] = useState({ "My Mix": [] });

  const [toast, setToast] = useState({ show: false, message: "" });

  const audioRef = useRef(null);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  const showToast = (msg) => {
    setToast({ show: true, message: msg });
    setTimeout(() => setToast({ show: false, message: "" }), 3000);
  };

  const handleAddToPlaylist = (song) => {
    const songId = song.id;
    const alreadyIn = playlists["My Mix"].includes(songId);

    setPlaylists((prev) => ({
      ...prev,
      "My Mix": alreadyIn ? prev["My Mix"] : [...prev["My Mix"], songId],
    }));

    showToast(
      alreadyIn
        ? `${song.title} is already in My Mix`
        : `Added ${song.title} to My Mix`,
    );
  };

  const playSong = (song) => {
    setView("playing");
    setCurrentSong(song);
    setIsPlaying(true);
    setProgress(0);
    setCurrentTime(0);

    requestAnimationFrame(() => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = song.audioUrl;
        audioRef.current.load();
        audioRef.current.play().catch(() => {});
      }
    });
  };

  const closePlayer = () => {
    if (audioRef.current) audioRef.current.pause();
    setIsPlaying(false);
    setView("home");
  };

  const skipSong = (dir) => {
    const idx = songData.findIndex((s) => s.id === currentSong.id);
    const nextIdx =
      dir === "next"
        ? (idx + 1) % songData.length
        : (idx - 1 + songData.length) % songData.length;
    playSong(songData[nextIdx]);
  };

  return (
    <div className="flex h-screen bg-black text-white overflow-hidden font-sans relative">
      <audio
        ref={audioRef}
        onTimeUpdate={() => {
          if (audioRef.current && audioRef.current.duration) {
            setCurrentTime(audioRef.current.currentTime);
            setProgress(
              (audioRef.current.currentTime / audioRef.current.duration) * 100,
            );
          }
        }}
        onEnded={() => (isAutoplay ? skipSong("next") : setIsPlaying(false))}
      />

      <Sidebar setView={setView} playlists={playlists} />

      <main className="flex-1 overflow-y-auto bg-gradient-to-b from-[#121212] to-black p-8">
        {/* TOAST NOTIFICATION */}
        {toast.show && (
          <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[200] bg-cyan-600 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 animate-in slide-in-from-bottom-5 duration-300">
            <CheckCircle2 size={20} />
            <span className="font-bold text-sm">{toast.message}</span>
          </div>
        )}

        {view === "home" && (
          <>
            <h1 className="text-3xl font-black mb-8">Explore Music</h1>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
              {songData.map((song) => (
                <SongCard
                  key={song.id}
                  song={song}
                  onPlay={() => playSong(song)}
                  onAdd={() => handleAddToPlaylist(song)}
                />
              ))}
            </div>
          </>
        )}

        {view === "search" && (
          <>
            <div className="relative mb-10 max-w-md">
              <SearchIcon
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                size={20}
              />
              <input
                autoFocus
                placeholder="Search..."
                className="w-full bg-[#181818] p-4 pl-12 rounded-full outline-none focus:ring-2 ring-cyan-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
              {songData
                .filter((s) =>
                  s.title.toLowerCase().includes(searchTerm.toLowerCase()),
                )
                .map((song) => (
                  <SongCard
                    key={song.id}
                    song={song}
                    onPlay={() => playSong(song)}
                    onAdd={() => handleAddToPlaylist(song)}
                  />
                ))}
            </div>
          </>
        )}

        {view === "liked" && (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {songData
              .filter((s) => likedSongs.includes(s.id))
              .map((song) => (
                <SongCard
                  key={song.id}
                  song={song}
                  onPlay={() => playSong(song)}
                  onAdd={() => handleAddToPlaylist(song)}
                />
              ))}
          </div>
        )}

        {view.startsWith("playlist-") && (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {songData
              .filter((s) => playlists["My Mix"].includes(s.id))
              .map((song) => (
                <SongCard
                  key={song.id}
                  song={song}
                  onPlay={() => playSong(song)}
                  onAdd={() => handleAddToPlaylist(song)}
                />
              ))}
          </div>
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
            progress={progress}
            currentTime={currentTime}
            closePlayer={closePlayer}
            isAutoplay={isAutoplay}
            setAutoplay={setAutoplay}
            isLiked={likedSongs.includes(currentSong.id)}
            onLike={() => {
              const liking = !likedSongs.includes(currentSong.id);
              setLikedSongs((p) =>
                liking
                  ? [...p, currentSong.id]
                  : p.filter((i) => i !== currentSong.id),
              );
              showToast(
                liking ? "Added to Liked Songs" : "Removed from Liked Songs",
              );
            }}
            volume={volume}
            onVolumeChange={(e) => setVolume(parseFloat(e.target.value))}
            isMuted={isMuted}
            setIsMuted={setIsMuted}
            handleSeek={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              audioRef.current.currentTime =
                ((e.clientX - rect.left) / rect.width) *
                audioRef.current.duration;
            }}
          />
        )}
      </main>
    </div>
  );
}

function SongCard({ song, onPlay, onAdd }) {
  return (
    <div className="bg-[#181818] p-4 rounded-lg cursor-pointer hover:bg-[#282828] transition group relative">
      <div className="relative mb-4">
        <img
          src={song.img}
          onClick={onPlay}
          className="rounded-md shadow-lg aspect-square object-cover"
          alt=""
        />
        <button
          onClick={(e) => {
            e.stopPropagation();
            onAdd();
          }}
          className="absolute top-2 right-2 bg-black/80 p-2 rounded-full opacity-0 group-hover:opacity-100 transition hover:bg-cyan-500 z-10"
        >
          <Plus size={16} />
        </button>
      </div>
      <div onClick={onPlay}>
        <p className="font-bold truncate">{song.title}</p>
        <p className="text-gray-500 text-xs">{song.artist}</p>
      </div>
    </div>
  );
}
