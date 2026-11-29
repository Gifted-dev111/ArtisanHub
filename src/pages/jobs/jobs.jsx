
import { Search, Plus } from "lucide-react";

const jobs = [
  { id: "JOB-201", title: "Kitchen pipe leak repair", skill: "Plumbing", client: "Chinedu Okafor", location: "Lekki, Lagos", budget: "₦18,500", type: "One-off", posted: "Nov 1, 2026", status: "Open" },
  { id: "JOB-202", title: "House rewiring inspection", skill: "Electrical", client: "Tunde Adeleke", location: "Wuse II, Abuja", budget: "₦62,000", type: "Contract", posted: "Nov 1, 2026", status: "Open" },
  { id: "JOB-203", title: "Custom wardrobe build", skill: "Carpentry", client: "Ngozi Eze", location: "GRA, Port Harcourt", budget: "₦120,000", type: "Project", posted: "Nov 2, 2026", status: "Urgent" },
  { id: "JOB-204", title: "Gate frame fabrication", skill: "Welding", client: "Segun Alabi", location: "Bodija, Ibadan", budget: "₦85,000", type: "One-off", posted: "Nov 2, 2026", status: "Open" },
  { id: "JOB-205", title: "Split AC servicing ×3 units", skill: "AC Repair", client: "Yusuf Garba", location: "Ungwan Rimi, Kaduna", budget: "₦32,000", type: "One-off", posted: "Nov 3, 2026", status: "Closed" },
  { id: "JOB-206", title: "3-bedroom interior painting", skill: "Painting", client: "Amaka Chukwu", location: "New Haven, Enugu", budget: "₦95,000", type: "Project", posted: "Nov 3, 2026", status: "Open" },
  { id: "JOB-207", title: "Brake pad replacement", skill: "Auto Mechanic", client: "Daniel Adebayo", location: "Ikeja, Lagos", budget: "₦42,000", type: "One-off", posted: "Nov 4, 2026", status: "Urgent" },
  { id: "JOB-208", title: "50-piece birthday cake order", skill: "Baking", client: "Hauwa Sani", location: "Zaria, Kaduna", budget: "₦38,000", type: "One-off", posted: "Nov 4, 2026", status: "Closed" },
  { id: "JOB-209", title: "Bathroom floor tiling", skill: "Tiling", client: "Femi Balogun", location: "Ajah, Lagos", budget: "₦56,000", type: "Project", posted: "Nov 5, 2026", status: "Open" },
  { id: "JOB-210", title: "15kVA generator overhaul", skill: "Generator Repair", client: "Chioma Nwankwo", location: "Warri, Delta", budget: "₦74,500", type: "Contract", posted: "Nov 5, 2026", status: "Open" },
  { id: "JOB-211", title: "Product shoot for online store", skill: "Photography", client: "Oluwaseun Fashola", location: "Yaba, Lagos", budget: "₦65,000", type: "One-off", posted: "Nov 6, 2026", status: "Urgent" },
  { id: "JOB-212", title: "Living room redesign consult", skill: "Interior Design", client: "Zainab Ibrahim", location: "Maitama, Abuja", budget: "₦110,000", type: "Contract", posted: "Nov 6, 2026", status: "Open" },
  { id: "JOB-213", title: "Perimeter wall construction", skill: "Bricklaying", client: "Patrick Edozie", location: "Ekpoma, Edo", budget: "₦210,000", type: "Project", posted: "Nov 7, 2026", status: "Open" },
  { id: "JOB-214", title: "Bridal hair and makeup", skill: "Hair Styling", client: "Blessing Ekanem", location: "Lekki, Lagos", budget: "₦25,000", type: "One-off", posted: "Nov 7, 2026", status: "Closed" },
  { id: "JOB-215", title: "Wedding dress alterations", skill: "Tailoring", client: "Aisha Bello", location: "Kano, Kano", budget: "₦45,000", type: "One-off", posted: "Nov 8, 2026", status: "Open" },
];

const statusStyles = {
  Open: "bg-teal-50 text-teal-700",
  Urgent: "bg-amber-50 text-amber-700",
  Closed: "bg-slate-100 text-slate-500",
};

function Jobs() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Jobs</h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage job opportunities posted on Artisan Hub.
          </p>
        </div>

        <button className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 transition text-white px-4 py-2.5 rounded-full text-sm">
          <Plus size={18} />
          Post a Job
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

        {/* Toolbar */}
        <div className="flex items-center justify-between gap-3 px-6 py-4 border-b border-slate-200">
          <div className="flex items-center gap-3 border border-slate-200 rounded-full px-4 py-2 w-80 bg-slate-50">
            <Search size={16} className="text-slate-400" />
            <input
              type="text"
              placeholder="Search jobs..."
              className="outline-none w-full text-sm bg-transparent"
            />
          </div>

          <p className="text-sm text-slate-500">
            {jobs.length} jobs
          </p>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-slate-400 bg-slate-50">
                <th className="px-6 py-3 font-medium">Job</th>
                <th className="px-6 py-3 font-medium">Title</th>
                <th className="px-6 py-3 font-medium">Skill</th>
                <th className="px-6 py-3 font-medium">Client</th>
                <th className="px-6 py-3 font-medium">Location</th>
                <th className="px-6 py-3 font-medium">Budget</th>
                <th className="px-6 py-3 font-medium">Type</th>
                <th className="px-6 py-3 font-medium">Posted</th>
                <th className="px-6 py-3 font-medium">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {jobs.map((job) => (
                <tr key={job.id} className="hover:bg-slate-50 transition">
                  <td className="px-6 py-4 font-mono text-xs text-slate-500">
                    {job.id}
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-800">
                    {job.title}
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-block bg-teal-50 text-teal-700 rounded-full px-2.5 py-1 text-xs font-medium">
                      {job.skill}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-700">
                    {job.client}
                  </td>
                  <td className="px-6 py-4 text-slate-500 whitespace-nowrap">
                    {job.location}
                  </td>
                  <td className="px-6 py-4 font-semibold text-slate-800 whitespace-nowrap">
                    {job.budget}
                  </td>
                  <td className="px-6 py-4 text-slate-500 whitespace-nowrap">
                    {job.type}
                  </td>
                  <td className="px-6 py-4 text-slate-500 whitespace-nowrap">
                    {job.posted}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[job.status]}`}>
                      {job.status}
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

export default Jobs;
