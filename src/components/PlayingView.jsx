import React from "react";
import {
  X,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Heart,
  Square,
  Slash,
} from "lucide-react";

export default function PlayingView({
  currentSong,
  isPlaying,
  togglePlay,
  skipSong,
  progress,
  closePlayer,
  isAutoplay,
  setAutoplay,
  isLiked,
  onLike,
  currentTime,
  handleSeek,
  volume,
  onVolumeChange,
  isMuted,
  setIsMuted,
  songs,
}) {
  const currentIndex = songs.findIndex((s) => s.id === currentSong.id);
  const nextSong = songs[(currentIndex + 1) % songs.length];
  const prevSong = songs[(currentIndex - 1 + songs.length) % songs.length];

  const formatTime = (t) => {
    if (isNaN(t)) return "0:00";
    const m = Math.floor(t / 60);
    const s = Math.floor(t % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  return (
    <div className="fixed inset-0 bg-[#0a0a0a] z-[100] flex flex-col items-center justify-between p-12">
      <div className="w-full flex justify-between items-center max-w-6xl">
        <span className="text-gray-500 uppercase font-black text-xs tracking-widest">
          Hit list
        </span>
        <button
          onClick={closePlayer}
          className="text-gray-500 hover:text-white transition transform hover:scale-110"
        >
          <X size={40} />
        </button>
      </div>

      <div className="flex items-center gap-10 sm:gap-20 justify-center w-full">
        <div className="hidden lg:block opacity-10 scale-75 w-40 text-center">
          <img src={prevSong.img} className="mb-4 rounded" alt="" />
          <p className="font-bold truncate text-sm">{prevSong.title}</p>
        </div>
        <div className="text-center">
          <img
            src={currentSong.img}
            className="w-64 h-64 sm:w-80 sm:h-80 object-cover shadow-[0_40px_100px_rgba(0,0,0,0.8)] mb-8"
            alt=""
          />
          <h1 className="text-4xl sm:text-5xl font-black mb-2 tracking-tighter">
            {currentSong.title}
          </h1>
          <p className="text-gray-400 text-xl font-medium">
            {currentSong.artist}
          </p>
        </div>
        <div className="hidden lg:block opacity-10 scale-75 w-40 text-center">
          <img src={nextSong.img} className="mb-4 rounded" alt="" />
          <p className="font-bold truncate text-sm">{nextSong.title}</p>
        </div>
      </div>

      <div className="w-full max-w-4xl space-y-10">
        <div className="space-y-4">
          <div
            className="h-[4px] w-full bg-white/10 relative rounded-full cursor-pointer"
            onClick={handleSeek}
          >
            <div
              className="h-full bg-white relative rounded-full"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-4 h-4 bg-white rounded-full border-2 border-black" />
            </div>
          </div>
          <div className="flex justify-between text-xs text-gray-500 font-mono font-bold">
            <span>{formatTime(currentTime)}</span>
            <span>{currentSong.duration}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsMuted(!isMuted)}>
              {isMuted ? (
                <VolumeX size={24} className="text-red-500" />
              ) : (
                <Volume2 size={24} className="text-gray-500 hover:text-white" />
              )}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={isMuted ? 0 : volume}
              onChange={onVolumeChange}
              className="w-24 accent-white h-1 bg-white/10 rounded-full appearance-none cursor-pointer"
            />
          </div>

          <div className="flex items-center gap-10">
            <SkipBack
              size={36}
              className="cursor-pointer text-gray-500 hover:text-white transition"
              onClick={() => skipSong("prev")}
            />
            <button
              onClick={togglePlay}
              className="transition hover:scale-110 active:scale-95"
            >
              {isPlaying ? (
                <div className="w-16 h-16 rounded-full border-2 border-white flex items-center justify-center">
                  <Square size={20} fill="white" />
                </div>
              ) : (
                <Play size={64} fill="white" className="ml-2" />
              )}
            </button>
            <SkipForward
              size={36}
              className="cursor-pointer text-gray-500 hover:text-white transition"
              onClick={() => skipSong("next")}
            />
          </div>

          <div className="flex items-center gap-10">
            <Heart
              size={24}
              fill={isLiked ? "white" : "none"}
              className={`${isLiked ? "text-white" : "text-gray-500"} cursor-pointer`}
              onClick={onLike}
            />
            <div
              className="relative cursor-pointer flex items-center group"
              onClick={() => setAutoplay(!isAutoplay)}
            >
              <span
                className={`text-[10px] font-black tracking-widest transition ${isAutoplay ? "text-cyan-500" : "text-gray-500"}`}
              >
                AUTOPLAY
              </span>
              {!isAutoplay && (
                <div className="absolute inset-0 flex items-center justify-center text-gray-400 opacity-60">
                  <Slash size={32} strokeWidth={1.5} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
