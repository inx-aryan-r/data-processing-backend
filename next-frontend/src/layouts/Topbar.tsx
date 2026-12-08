import {
    Search,
    Bell,
    ChevronDown,
    CalendarDays,
} from "lucide-react";

function Topbar() {
    return (
        <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-8">

            <div>
                <h2 className="text-xl font-bold text-slate-800">
                    Dashboard Overview
                </h2>
                <p className="text-sm text-slate-500">
                    Welcome back! Here's what's happening with your store.
                </p>
            </div>

            <div className="flex items-center gap-5">

                <button className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
                    <Search size={20} />
                </button>

                <button className="hidden items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 sm:flex">
                    <CalendarDays size={17} />
                    <span>Today</span>
                    <ChevronDown size={15} />
                </button>

                <button className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100">
                    <Bell size={20} />
                    <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
                </button>

            </div>
        </header>
    );
}

export default Topbar;