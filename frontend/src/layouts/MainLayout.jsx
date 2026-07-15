import Sidebar from "../components/layout/Sidebar";
import { Outlet } from "react-router-dom";

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-slate-100">

      <Sidebar />

      <main className="w-full px-6 lg:px-10 py-8">
        <Outlet />
      </main>

    </div>
  );
}