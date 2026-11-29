
import Sidebar from "../sidebar/sidebar";
import Header from "./header";

function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen flex bg-slate-100/70">

      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">

        <Header />

        <main className="flex-1 p-8">
          {children}
        </main>

      </div>

    </div>
  );
}

export default DashboardLayout;

