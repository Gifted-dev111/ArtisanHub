
import {
  Users,
  BriefcaseBusiness,
  CalendarCheck,
  Wallet,
} from "lucide-react";

const stats = [
  {
    title: "Total Artisans",
    value: "15",
    change: "+12.5%",
    icon: Users,
    color: "bg-teal-100 text-teal-600",
  },
  {
    title: "Active Jobs",
    value: "12",
    change: "+8.2%",
    icon: BriefcaseBusiness,
    color: "bg-sky-100 text-sky-600",
  },
  {
    title: "Bookings",
    value: "15",
    change: "+15.3%",
    icon: CalendarCheck,
    color: "bg-amber-100 text-amber-600",
  },
  {
    title: "Total Revenue",
    value: "₦1.08M",
    change: "+10.8%",
    icon: Wallet,
    color: "bg-rose-100 text-rose-600",
  },
];

const recentActivity = [
  { id: "BKG-1015", title: "Perimeter wall construction", party: "Patrick Edozie → Samuel Oyelaran", date: "Nov 16, 2026", status: "Cancelled" },
  { id: "BKG-1014", title: "Living room redesign consult", party: "Zainab Ibrahim → Maryam Abdullahi", date: "Nov 15, 2026", status: "Completed" },
  { id: "BKG-1013", title: "Product shoot for online store", party: "Oluwaseun Fashola → David Bello", date: "Nov 14, 2026", status: "Pending" },
  { id: "BKG-1012", title: "15kVA generator overhaul", party: "Chioma Nwankwo → Ahmed Lawal", date: "Nov 13, 2026", status: "Confirmed" },
  { id: "BKG-1011", title: "Bathroom floor tiling", party: "Femi Balogun → Sunday Ekpo", date: "Nov 12, 2026", status: "Pending" },
];

const statusStyles = {
  Completed: "bg-emerald-50 text-emerald-700",
  Confirmed: "bg-teal-50 text-teal-700",
  Pending: "bg-amber-50 text-amber-700",
  Cancelled: "bg-rose-50 text-rose-700",
};

function Dashboard() {
  return (
    <div className="space-y-6">

      {/* Welcome banner */}
      <div className="rounded-2xl bg-gradient-to-r from-teal-700 via-teal-600 to-emerald-500 p-8 text-white relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-white/10"></div>
        <div className="absolute right-24 -bottom-16 w-40 h-40 rounded-full bg-white/10"></div>

        <div className="relative">
          <h1 className="text-2xl font-bold">
            Dashboard Overview
          </h1>

          <p className="text-sm text-teal-100 mt-1">
            Welcome back! Here's what's happening on Artisan Hub.
          </p>
        </div>
      </div>

      {/* Statistics */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">

          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="p-6 hover:bg-slate-50 transition"
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl ${stat.color}`}>
                    <Icon size={20} />
                  </div>

                  <p className="text-sm text-slate-500">
                    {stat.title}
                  </p>
                </div>

                <h2 className="text-3xl font-bold text-slate-800 mt-4">
                  {stat.value}
                </h2>

                <span className="inline-block mt-3 text-xs font-semibold text-emerald-700 bg-emerald-50 rounded-full px-2.5 py-1">
                  {stat.change} <span className="font-normal text-slate-500">from last month</span>
                </span>
              </div>
            );
          })}

        </div>
      </div>

      {/* Recent activity */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">

        <div className="border-l-4 border-teal-500 pl-4">
          <h2 className="text-lg font-semibold text-slate-800">
            Recent Activity
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Your platform activity will appear here.
          </p>
        </div>

        <ul className="mt-6 divide-y divide-slate-100">
          {recentActivity.map((item) => (
            <li key={item.id} className="flex items-center justify-between gap-4 py-3.5">
              <div className="min-w-0">
                <p className="text-sm font-medium text-slate-800 truncate">
                  {item.title}
                </p>
                <p className="text-xs text-slate-500 mt-0.5 truncate">
                  <span className="font-mono text-slate-400">{item.id}</span>
                  {" · "}
                  {item.party}
                </p>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <span className="text-xs text-slate-400 whitespace-nowrap">
                  {item.date}
                </span>
                <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[item.status]}`}>
                  {item.status}
                </span>
              </div>
            </li>
          ))}
        </ul>

      </div>

    </div>
  );
}

export default Dashboard;
