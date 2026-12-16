import { Outlet } from "react-router";
import Navbar from "./Navbar";

function Layout() {
  return (
    <div
      className="min-h-dvh mx-auto max-w-[430px] relative bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 
    dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-all duration-500"
    >
      <main>
        <div>
          <Outlet />
        </div>
      </main>
      <div className="fixed bottom-4 left-0 right-0 mx-auto w-full max-w-[430px]">
        <Navbar />
      </div>
    </div>
  );
}

export default Layout;
