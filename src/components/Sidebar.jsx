import React from "react";
import { Home, Search, Heart, Music, PlusCircle } from "lucide-react";

export default function Sidebar({ setView, playlists }) {
  return (
    <aside className="w-64 bg-black h-full p-6 flex flex-col border-r border-white/5">
      <div className="flex items-center gap-3 text-white mb-10">
        <div className="bg-cyan-500 p-2 rounded-lg">
          <Music size={24} fill="white" />
        </div>
        <h1 className="text-2xl font-black tracking-tighter">Musicify</h1>
      </div>

      <nav className="flex flex-col gap-6 font-bold text-gray-400 mb-12">
        <div
          className="flex items-center gap-4 hover:text-white cursor-pointer transition"
          onClick={() => setView("home")}
        >
          <Home size={24} /> Home
        </div>
        <div
          className="flex items-center gap-4 hover:text-white cursor-pointer transition"
          onClick={() => setView("search")}
        >
          <Search size={24} /> Search
        </div>
        <div
          className="flex items-center gap-4 hover:text-white cursor-pointer transition"
          onClick={() => setView("liked")}
        >
          <Heart size={24} /> Liked
        </div>
      </nav>

      <div className="text-gray-500 uppercase text-[10px] font-black tracking-widest mb-4 flex justify-between items-center px-1">
        <span>Playlists</span>
        <PlusCircle size={16} className="cursor-pointer hover:text-white" />
      </div>

      <div className="flex flex-col gap-3 flex-grow">
        {Object.keys(playlists).map((name) => (
          <div
            key={name}
            className="text-gray-400 hover:text-white cursor-pointer text-sm font-bold truncate px-1"
            onClick={() => setView(`playlist-${name}`)}
          >
            # {name}
          </div>
        ))}
      </div>

      <div className="mt-auto pt-6 border-t border-white/10 text-gray-500">
        <p className="text-[10px] font-black uppercase tracking-widest mb-2">
          Info
        </p>
        <ul className="text-[11px] space-y-1 font-medium">
          <li>• 15 Premium Tracks</li>
          <li>• High Fidelity Audio</li>
          <li>• Real-time Controls</li>
        </ul>
      </div>
    </aside>
  );
}
