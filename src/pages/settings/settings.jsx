
import { Settings as SettingsIcon } from "lucide-react";

function Settings() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Settings</h1>
        <p className="text-sm text-slate-500 mt-1">
          Manage your account and platform preferences.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-8">
        <SettingsIcon size={36} className="text-teal-600" />
        <h2 className="font-semibold text-slate-700 mt-4">
          Account Settings
        </h2>
        <p className="text-sm text-slate-500 mt-2">
          Your settings options will be available here.
        </p>
      </div>
    </div>
  );
}

export default Settings;
