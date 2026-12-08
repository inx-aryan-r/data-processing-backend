import { redirect } from "next/navigation";

// Equivalent of <Route path="*" element={<Navigate to="/login" replace />} />.
// The root not-found handles every unmatched URL.
export default function NotFound() {
    redirect("/login");
}
