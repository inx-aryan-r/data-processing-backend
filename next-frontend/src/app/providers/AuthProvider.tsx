// "use client";

// import {
//   createContext,
//   useCallback,
//   useContext,
//   useEffect,
//   useState,
//   type ReactNode,
// } from "react";

// import { getCurrentUser } from "@/features/auth/services/auth.service";

// interface CurrentUser {
//   _id: string;
//   username: string;
//   email: string;
//   role: "user" | "admin";
// }

// interface AuthContextType {
//   user: CurrentUser | null;
//   loading: boolean;
//   error: string | null;
//   isAuthenticated: boolean;
//   refreshCurrentUser: () => Promise<void>;
// }

// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// export function AuthProvider({ children }: { children: ReactNode }) {
//   const [user, setUser] = useState<CurrentUser | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   const refreshCurrentUser = useCallback(async () => {
//     try {
//       setLoading(true);
//       setError(null);

//       const response = await getCurrentUser();
//       setUser(response.data);
//     } catch {
//       setError("Failed to fetch current user");
//       setUser(null);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     refreshCurrentUser();
//   }, [refreshCurrentUser]);

//   const isAuthenticated = !!user;

//   return (
//     <AuthContext.Provider
//       value={{ user, loading, error, isAuthenticated, refreshCurrentUser }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// }

// export function useAuth() {
//   const context = useContext(AuthContext);

//   if (!context) {
//     throw new Error("useAuth must be used within AuthProvider");
//   }

//   return context;
// }

"use client";

import { SessionProvider } from "next-auth/react";
import type { ReactNode } from "react";

export function AuthProvider({ children }: { children: ReactNode }) {
  return (
    <SessionProvider>
      {children}
    </SessionProvider>
  );
}