import type { ReactNode } from "react";
import DashboardLayout from "@/layouts/DashboardLayout";

interface DashboardGroupLayoutProps {
    children: ReactNode;
}

export default function DashboardGroupLayout({
    children,
}: DashboardGroupLayoutProps) {
    return (
            <DashboardLayout>{children}</DashboardLayout>
    );
}
