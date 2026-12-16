import {
  ChartNoAxesColumnIncreasing,
  House,
  Plus,
  ReceiptText,
  Settings,
} from "lucide-react";

function Navbar() {
  return (
    <div
      className="px-4 py-2 rounded-full bg-white/80 dark:bg-slate-900/80
     backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-700/50 px-3 py-1.5"
    >
      <div className="relative flex items-center justify-around">
        <button className="flex flex-col items-center px-4 py-2 rounded-lg">
          <House size={20} />
          <p className="text-xs ">Home</p>
        </button>
        <button className="flex flex-col items-center px-4 py-2 rounded-lg">
          <ReceiptText size={20} />
          <p className="text-xs ">Expenses</p>
        </button>

        <button className="absolute left-1/2 -translate-x-1/2 h-14 w-14 flex justify-center items-center rounded-full 
        bg-violet-700 hover:bg-violet-800 transition text-white -top-10 shadow-lg z-10">
          <Plus size={24} strokeWidth={2.5}/>
        </button>

        <button className="flex flex-col items-center px-4 py-2 rounded-lg">
          <ChartNoAxesColumnIncreasing size={20} />
          <p className="text-xs ">Summary</p>
        </button>
        <button className="flex flex-col items-center gap-1 px-4 py-2 rounded-lg">
          <Settings size={20} strokeWidth={2} />
          <p className="text-xs ">Settings</p>
        </button>
      </div>
    </div>
  );
}

export default Navbar;
