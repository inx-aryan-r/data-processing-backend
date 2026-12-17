"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { logoutUser } from "../services/auth.service";

function useLogout() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const logout = async () => {
        try {
            setLoading(true);
            setError(null);

            await logoutUser();

            router.replace("/login");
            router.refresh();
        } catch (err) {
            setError("Logout failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return {
        logout,
        loading,
        error,
    };
}

export default useLogout;