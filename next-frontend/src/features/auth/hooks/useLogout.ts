"use client";

import { useState } from "react";
// import { logoutAction } from "../actions";
import { logoutUser } from "../services/auth.service";
// import { signOut } from "next-auth/react";
import { signOut } from "next-auth/react";

function useLogout() {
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

      await signOut({
        callbackUrl: "/login",
      });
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
