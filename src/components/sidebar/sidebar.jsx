import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  BriefcaseBusiness,
  CalendarCheck,
  MessageSquare,
  Wallet,
  Settings,
  LogOut,
} from "lucide-react";

const menuItems = [
  { name: "Overview", path: "/", icon: LayoutDashboard },
  { name: "Artisans", path: "/artisans", icon: Users },
  { name: "Jobs", path: "/jobs", icon: BriefcaseBusiness },
  { name: "Bookings", path: "/bookings", icon: CalendarCheck },
  { name: "Messages", path: "/messages", icon: MessageSquare },
  { name: "Earnings", path: "/earnings", icon: Wallet },
];

function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-teal-900 text-white flex flex-col">

      {/* Logo */}
      <div className="px-6 py-7 border-b border-white/10">
        <h1 className="text-xl font-bold">
          Artisan<span className="text-amber-300">Hub</span>
        </h1>
        <p className="text-[11px] text-teal-300 mt-1 whitespace-nowrap">
          Your Skills. Your Opportunities.
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6">
        <p className="text-[11px] uppercase tracking-widest text-teal-400 mb-4 px-3">
          Main Menu
        </p>

        <div className="space-y-1.5">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `w-full flex items-center gap-3 px-4 py-2.5 rounded-full text-sm transition ${
                    isActive
                      ? "bg-teal-500 text-white shadow-lg shadow-teal-500/30"
                      : "text-teal-100/80 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                <Icon size={18} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </div>

        {/* Settings */}
        <div className="mt-10">
          <p className="text-[11px] uppercase tracking-widest text-teal-400 mb-4 px-3">
            Preferences
          </p>

          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `w-full flex items-center gap-3 px-4 py-2.5 rounded-full text-sm transition ${
                isActive
                  ? "bg-teal-500 text-white shadow-lg shadow-teal-500/30"
                  : "text-teal-100/80 hover:bg-white/10 hover:text-white"
              }`
            }
          >
            <Settings size={18} />
            Settings
          </NavLink>
        </div>
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-white/10">
        <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-full text-sm text-teal-100/80 hover:bg-white/10 hover:text-white transition">
          <LogOut size={18} />
          Logout
        </button>
      </div>

    </aside>
  );
}

export default Sidebar;
