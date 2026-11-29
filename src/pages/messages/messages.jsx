
import { MessageSquare } from "lucide-react";

function Messages() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Messages</h1>
        <p className="text-sm text-slate-500 mt-1">
          Communicate with artisans and customers.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-6 text-center py-16">
        <MessageSquare size={40} className="mx-auto text-slate-300" />
        <h2 className="font-semibold text-slate-700 mt-4">
          No messages yet
        </h2>
        <p className="text-sm text-slate-400 mt-2">
          New conversations will appear here.
        </p>
      </div>
    </div>
  );
}

export default Messages;
