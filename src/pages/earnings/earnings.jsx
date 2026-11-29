
import { Wallet } from "lucide-react";

function Earnings() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Earnings</h1>
        <p className="text-sm text-slate-500 mt-1">
          Track platform revenue and payouts.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-6 text-center py-16">
        <Wallet size={40} className="mx-auto text-slate-300" />
        <h2 className="font-semibold text-slate-700 mt-4">
          No earnings data yet
        </h2>
        <p className="text-sm text-slate-400 mt-2">
          Earnings will appear here once transactions occur.
        </p>
      </div>
    </div>
  );
}

export default Earnings;
