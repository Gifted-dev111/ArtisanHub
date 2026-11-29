
import { Search, Plus } from "lucide-react";

const bookings = [
  { id: "BKG-1001", customer: "Chinedu Okafor", artisan: "Emeka Nwosu", skill: "Plumbing", service: "Kitchen pipe leak repair", date: "Nov 2, 2026", amount: "₦18,500", status: "Completed" },
  { id: "BKG-1002", customer: "Aisha Bello", artisan: "Fatima Yusuf", skill: "Tailoring", service: "Wedding dress alterations", date: "Nov 3, 2026", amount: "₦45,000", status: "Confirmed" },
  { id: "BKG-1003", customer: "Tunde Adeleke", artisan: "Ibrahim Sule", skill: "Electrical", service: "House rewiring inspection", date: "Nov 4, 2026", amount: "₦62,000", status: "Pending" },
  { id: "BKG-1004", customer: "Ngozi Eze", artisan: "Kelechi Obi", skill: "Carpentry", service: "Custom wardrobe build", date: "Nov 5, 2026", amount: "₦120,000", status: "Confirmed" },
  { id: "BKG-1005", customer: "Segun Alabi", artisan: "Musa Danjuma", skill: "Welding", service: "Gate frame fabrication", date: "Nov 6, 2026", amount: "₦85,000", status: "Pending" },
  { id: "BKG-1006", customer: "Blessing Ekanem", artisan: "Grace Ojo", skill: "Hair Styling", service: "Bridal hair and makeup", date: "Nov 7, 2026", amount: "₦25,000", status: "Completed" },
  { id: "BKG-1007", customer: "Yusuf Garba", artisan: "Peter Uche", skill: "AC Repair", service: "Split AC servicing ×3", date: "Nov 8, 2026", amount: "₦32,000", status: "Confirmed" },
  { id: "BKG-1008", customer: "Amaka Chukwu", artisan: "Bola Adesanya", skill: "Painting", service: "3-bedroom interior painting", date: "Nov 9, 2026", amount: "₦95,000", status: "Cancelled" },
  { id: "BKG-1009", customer: "Daniel Adebayo", artisan: "Chidi Okonkwo", skill: "Auto Mechanic", service: "Brake pad replacement", date: "Nov 10, 2026", amount: "₦42,000", status: "Completed" },
  { id: "BKG-1010", customer: "Hauwa Sani", artisan: "Ifeoma Nnamdi", skill: "Baking", service: "50-piece birthday cake order", date: "Nov 11, 2026", amount: "₦38,000", status: "Confirmed" },
  { id: "BKG-1011", customer: "Femi Balogun", artisan: "Sunday Ekpo", skill: "Tiling", service: "Bathroom floor tiling", date: "Nov 12, 2026", amount: "₦56,000", status: "Pending" },
  { id: "BKG-1012", customer: "Chioma Nwankwo", artisan: "Ahmed Lawal", skill: "Generator Repair", service: "15kVA generator overhaul", date: "Nov 13, 2026", amount: "₦74,500", status: "Confirmed" },
  { id: "BKG-1013", customer: "Oluwaseun Fashola", artisan: "David Bello", skill: "Photography", service: "Product shoot for online store", date: "Nov 14, 2026", amount: "₦65,000", status: "Pending" },
  { id: "BKG-1014", customer: "Zainab Ibrahim", artisan: "Maryam Abdullahi", skill: "Interior Design", service: "Living room redesign consult", date: "Nov 15, 2026", amount: "₦110,000", status: "Completed" },
  { id: "BKG-1015", customer: "Patrick Edozie", artisan: "Samuel Oyelaran", skill: "Bricklaying", service: "Perimeter wall construction", date: "Nov 16, 2026", amount: "₦210,000", status: "Cancelled" },
];

const statusStyles = {
  Completed: "bg-emerald-50 text-emerald-700",
  Confirmed: "bg-teal-50 text-teal-700",
  Pending: "bg-amber-50 text-amber-700",
  Cancelled: "bg-rose-50 text-rose-700",
};

function Bookings() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Bookings</h1>
          <p className="text-sm text-slate-500 mt-1">
            Track and manage customer bookings.
          </p>
        </div>

        <button className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 transition text-white px-4 py-2.5 rounded-full text-sm">
          <Plus size={18} />
          New Booking
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

        {/* Toolbar */}
        <div className="flex items-center justify-between gap-3 px-6 py-4 border-b border-slate-200">
          <div className="flex items-center gap-3 border border-slate-200 rounded-full px-4 py-2 w-80 bg-slate-50">
            <Search size={16} className="text-slate-400" />
            <input
              type="text"
              placeholder="Search bookings..."
              className="outline-none w-full text-sm bg-transparent"
            />
          </div>

          <p className="text-sm text-slate-500">
            {bookings.length} bookings
          </p>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-slate-400 bg-slate-50">
                <th className="px-6 py-3 font-medium">Booking</th>
                <th className="px-6 py-3 font-medium">Customer</th>
                <th className="px-6 py-3 font-medium">Artisan</th>
                <th className="px-6 py-3 font-medium">Skill</th>
                <th className="px-6 py-3 font-medium">Service</th>
                <th className="px-6 py-3 font-medium">Date</th>
                <th className="px-6 py-3 font-medium">Amount</th>
                <th className="px-6 py-3 font-medium">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {bookings.map((booking) => (
                <tr key={booking.id} className="hover:bg-slate-50 transition">
                  <td className="px-6 py-4 font-mono text-xs text-slate-500">
                    {booking.id}
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-800">
                    {booking.customer}
                  </td>
                  <td className="px-6 py-4 text-slate-700">
                    {booking.artisan}
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-block bg-teal-50 text-teal-700 rounded-full px-2.5 py-1 text-xs font-medium">
                      {booking.skill}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-500">
                    {booking.service}
                  </td>
                  <td className="px-6 py-4 text-slate-500 whitespace-nowrap">
                    {booking.date}
                  </td>
                  <td className="px-6 py-4 font-semibold text-slate-800 whitespace-nowrap">
                    {booking.amount}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[booking.status]}`}>
                      {booking.status}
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

export default Bookings;
