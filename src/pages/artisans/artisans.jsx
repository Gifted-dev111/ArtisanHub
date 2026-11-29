
import { Search, Plus, Star } from "lucide-react";

const artisans = [
  { id: "ART-011", name: "Emeka Nwosu", skill: "Plumbing", location: "Lekki, Lagos", jobs: 48, rating: "4.9", status: "Active" },
  { id: "ART-012", name: "Fatima Yusuf", skill: "Tailoring", location: "Kano, Kano", jobs: 63, rating: "4.8", status: "Active" },
  { id: "ART-013", name: "Ibrahim Sule", skill: "Electrical", location: "Wuse II, Abuja", jobs: 35, rating: "4.7", status: "Active" },
  { id: "ART-014", name: "Kelechi Obi", skill: "Carpentry", location: "GRA, Port Harcourt", jobs: 52, rating: "4.9", status: "Active" },
  { id: "ART-015", name: "Musa Danjuma", skill: "Welding", location: "Bodija, Ibadan", jobs: 27, rating: "4.6", status: "Offline" },
  { id: "ART-016", name: "Grace Ojo", skill: "Hair Styling", location: "Yaba, Lagos", jobs: 91, rating: "5.0", status: "Active" },
  { id: "ART-017", name: "Peter Uche", skill: "AC Repair", location: "Ungwan Rimi, Kaduna", jobs: 44, rating: "4.8", status: "Active" },
  { id: "ART-018", name: "Bola Adesanya", skill: "Painting", location: "New Haven, Enugu", jobs: 38, rating: "4.5", status: "Offline" },
  { id: "ART-019", name: "Chidi Okonkwo", skill: "Auto Mechanic", location: "Ikeja, Lagos", jobs: 76, rating: "4.9", status: "Active" },
  { id: "ART-020", name: "Ifeoma Nnamdi", skill: "Baking", location: "Zaria, Kaduna", jobs: 59, rating: "4.7", status: "Active" },
  { id: "ART-021", name: "Sunday Ekpo", skill: "Tiling", location: "Ajah, Lagos", jobs: 31, rating: "4.6", status: "Active" },
  { id: "ART-022", name: "Ahmed Lawal", skill: "Generator Repair", location: "Warri, Delta", jobs: 42, rating: "4.8", status: "Active" },
  { id: "ART-023", name: "David Bello", skill: "Photography", location: "Yaba, Lagos", jobs: 68, rating: "4.9", status: "Offline" },
  { id: "ART-024", name: "Maryam Abdullahi", skill: "Interior Design", location: "Maitama, Abuja", jobs: 24, rating: "5.0", status: "Active" },
  { id: "ART-025", name: "Samuel Oyelaran", skill: "Bricklaying", location: "Ekpoma, Edo", jobs: 55, rating: "4.7", status: "Active" },
];

const statusStyles = {
  Active: "bg-teal-50 text-teal-700",
  Offline: "bg-slate-100 text-slate-500",
};

function Artisans() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Artisans
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage and discover skilled artisans on the platform.
          </p>
        </div>

        <button className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 transition text-white px-4 py-2.5 rounded-full text-sm">
          <Plus size={18} />
          Add Artisan
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

        {/* Toolbar */}
        <div className="flex items-center justify-between gap-3 px-6 py-4 border-b border-slate-200">
          <div className="flex items-center gap-3 border border-slate-200 rounded-full px-4 py-2 w-80 bg-slate-50">
            <Search size={16} className="text-slate-400" />
            <input
              type="text"
              placeholder="Search artisans..."
              className="outline-none w-full text-sm bg-transparent"
            />
          </div>

          <p className="text-sm text-slate-500">
            {artisans.length} artisans
          </p>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-slate-400 bg-slate-50">
                <th className="px-6 py-3 font-medium">Artisan</th>
                <th className="px-6 py-3 font-medium">Skill</th>
                <th className="px-6 py-3 font-medium">Location</th>
                <th className="px-6 py-3 font-medium">Jobs Done</th>
                <th className="px-6 py-3 font-medium">Rating</th>
                <th className="px-6 py-3 font-medium">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {artisans.map((artisan) => (
                <tr key={artisan.id} className="hover:bg-slate-50 transition">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center text-xs font-semibold shrink-0">
                        {artisan.name.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <div>
                        <p className="font-medium text-slate-800">
                          {artisan.name}
                        </p>
                        <p className="font-mono text-[11px] text-slate-400">
                          {artisan.id}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-block bg-teal-50 text-teal-700 rounded-full px-2.5 py-1 text-xs font-medium">
                      {artisan.skill}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-500 whitespace-nowrap">
                    {artisan.location}
                  </td>
                  <td className="px-6 py-4 text-slate-700">
                    {artisan.jobs}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
                      <Star size={14} className="text-amber-400 fill-amber-400" />
                      {artisan.rating}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[artisan.status]}`}>
                      {artisan.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

export default Artisans;
