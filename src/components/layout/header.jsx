
import { Bell, Search, ChevronDown } from "lucide-react";

function Header() {
  return (
    <header className="h-20 bg-white/80 backdrop-blur border-b border-slate-200 flex items-center justify-between px-8">

      {/* Search */}
      <div className="relative w-96">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          type="text"
          placeholder="Search artisans, jobs..."
          className="w-full bg-slate-100 border border-transparent rounded-full py-2.5 pl-11 pr-4 text-sm outline-none focus:bg-white focus:border-teal-500 transition"
        />
      </div>

      {/* User actions */}
      <div className="flex items-center gap-6">

        <button className="relative text-slate-500 hover:text-teal-600 transition">
          <Bell size={21} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-rose-500 rounded-full"></span>
        </button>

        <div className="flex items-center gap-3 cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 font-semibold">
            AH
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-800">
              Admin User
            </p>
            <p className="text-xs text-slate-500">
              Administrator
            </p>
          </div>

          <ChevronDown size={17} className="text-slate-400" />
        </div>

      </div>
    </header>
  );
}

export default Header;
