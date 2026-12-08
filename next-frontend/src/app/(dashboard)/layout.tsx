import type { ReactNode } from "react";
import DashboardLayout from "@/layouts/DashboardLayout";

interface DashboardGroupLayoutProps {
    children: ReactNode;
}

// Route group: "(dashboard)" does not appear in the URL.
// Mirrors <ProtectedRoute allowedRoles={["admin", "user"]}> -> <DashboardLayout>.
export default function DashboardGroupLayout({
    children,
}: DashboardGroupLayoutProps) {
    return (
            <DashboardLayout>{children}</DashboardLayout>
    );
}
