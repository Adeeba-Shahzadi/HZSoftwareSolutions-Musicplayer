export default function SongRow({ song, index, currentSong, playSong }) {
  const isActive = currentSong.id === song.id;

  return (
    <div
      onClick={() => playSong(song)}
      className={`grid grid-cols-[16px_4fr_3fr_1fr] gap-4 px-4 py-2 rounded-md group cursor-pointer items-center transition ${isActive ? "bg-white/10" : "hover:bg-white/5 text-gray-400"}`}
    >
      <span
        className={`text-sm ${isActive ? "text-sp-green" : "group-hover:text-white"}`}
      >
        {index + 1}
      </span>
      <div className="flex items-center gap-3">
        <img src={song.img} alt="" className="w-10 h-10 object-cover rounded" />
        <div>
          <p
            className={`font-medium ${isActive ? "text-sp-green" : "text-white"}`}
          >
            {song.title}
          </p>
          <p className="text-sm">{song.artist}</p>
        </div>
      </div>
      <span className="text-sm truncate">{song.album}</span>
      <span className="text-sm text-right">{song.duration}</span>
    </div>
  );
}
