import { Home, Search, Heart, Music } from "lucide-react";

export default function Sidebar({ setView }) {
  return (
    <aside className="w-64 bg-black h-full p-6 flex flex-col border-r border-white/5">
      {/* Brand Logo */}
      <div className="flex items-center gap-3 text-white mb-10">
        <div className="bg-cyan-500 p-2 rounded-lg">
          <Music size={24} fill="white" />
        </div>
        <h1 className="text-2xl font-black tracking-tighter">Musicify</h1>
      </div>

      {/* Your Navigation Links */}
      <nav className="flex flex-col gap-6 font-bold text-gray-400">
        <div
          className="flex items-center gap-4 hover:text-white cursor-pointer transition"
          onClick={() => setView("home")}
        >
          <Home size={24} /> <span>Home</span>
        </div>
        <div
          className="flex items-center gap-4 hover:text-white cursor-pointer transition"
          onClick={() => setView("search")}
        >
          <Search size={24} /> <span>Search</span>
        </div>
        <div
          className="flex items-center gap-4 hover:text-white cursor-pointer transition"
          onClick={() => setView("liked")}
        >
          <Heart size={24} /> <span>Liked Songs</span>
        </div>
      </nav>

      {/* Short Information Section */}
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
