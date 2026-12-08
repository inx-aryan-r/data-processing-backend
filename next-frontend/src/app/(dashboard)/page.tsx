import DashboardPage from "@/features/dashboard/components/DashboardPage";

// The dashboard is intentionally not rendered until ProtectedRoute has
// restored the session in the browser, so it can never appear in the
// prerendered shell. Opt this segment out of instant-navigation validation
// (dev-only check under cacheComponents); prerendering is unaffected.
export const instant = false;

export default function Page() {
    return <DashboardPage />;
}
