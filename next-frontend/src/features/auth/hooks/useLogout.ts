"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
// import { logoutAction } from "../actions";
import { logoutUser } from "../services/auth.service";
// import { signOut } from "next-auth/react";

function useLogout() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const logout = async () => {
    try {
      setLoading(true);
      setError(null);

      try {
        await logoutUser();
      } catch (err) {
        console.error("Backend logout failed:", err);
      }

    //   await logoutAction();
    //   await signOut({ redirectTo: "/login" });

      router.replace("/login");
      router.refresh();
    } catch (err) {
      console.error("Auth.js logout failed:", err);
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
