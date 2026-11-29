
import { Routes, Route, Navigate } from "react-router-dom";

import DashboardLayout from "./components/layout/dashboardlayout";

import Dashboard from "./pages/dashboard/dashboard";
import Artisans from "./pages/artisans/artisans";
import Jobs from "./pages/jobs/jobs";
import Bookings from "./pages/bookings/bookings";
import Settings from "./pages/settings/settings";
import Messages from "./pages/messages/messages";
import Earnings from "./pages/earnings/earnings";

function App() {
  return (
    <DashboardLayout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/artisans" element={<Artisans />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/bookings" element={<Bookings />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/earnings" element={<Earnings />} />
        <Route path="/settings" element={<Settings />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </DashboardLayout>
  );
}

export default App;
