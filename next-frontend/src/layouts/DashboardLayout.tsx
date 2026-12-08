import type { ReactNode } from "react";

import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

interface DashboardLayoutProps {
    children: ReactNode;
}

function DashboardLayout({ children }: DashboardLayoutProps) {
    return (
        <div className="min-h-screen bg-slate-50">

            {/* Sidebar */}
            <Sidebar />

            {/* Main section */}
            <div className="ml-64 min-h-screen">

                {/* Topbar */}
                <Topbar />

                {/* Page content */}
                <main className="p-8">
                    {children}
                </main>

            </div>
        </div>
    );
}

export default DashboardLayout;