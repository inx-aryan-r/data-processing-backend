// import {
//     createContext,
//     useContext,
//     useEffect,
//     useRef,
//     useState,
// } from "react";

// import type { ReactNode } from "react";
// import type { AuthUser } from "../types/auth.types";

// import { refreshSession } from "../services/auth.service";

// interface AuthContextType {
//     user: AuthUser | null;
//     setUser: (user: AuthUser | null) => void;
//     isAuthenticated: boolean;
//     isLoading: boolean;
// }

// const AuthContext = createContext<AuthContextType | undefined>(
//     undefined
// );

// interface AuthProviderProps {
//     children: ReactNode;
// }

// export const AuthProvider = ({ children }: AuthProviderProps) => {
//     const [user, setUser] = useState<AuthUser | null>(null);
//     const [isLoading, setIsLoading] = useState(true);

//     // Prevent duplicate refresh requests in React StrictMode.
//     const refreshPromise = useRef<Promise<AuthUser> | null>(null);

//     useEffect(() => {
//         let isMounted = true;

//         const restoreSession = async () => {
//             try {
//                 if (!refreshPromise.current) {
//                     refreshPromise.current = refreshSession();
//                 }

//                 const restoredUser = await refreshPromise.current;

//                 if (isMounted) {
//                     setUser(restoredUser);
//                 }
//             } catch {
//                 if (isMounted) {
//                     setUser(null);
//                 }
//             } finally {
//                 refreshPromise.current = null;

//                 if (isMounted) {
//                     setIsLoading(false);
//                 }
//             }
//         };

//         void restoreSession();

//         return () => {
//             isMounted = false;
//         };
//     }, []);

//     const isAuthenticated = user !== null;

//     return (
//         <AuthContext
//             value={{
//                 user,
//                 setUser,
//                 isAuthenticated,
//                 isLoading,
//             }}
//         >
//             {children}
//         </AuthContext>
//     );
// };

// export const useAuth = () => {
//     const context = useContext(AuthContext);

//     if (!context) {
//         throw new Error(
//             "useAuth must be used within an AuthProvider"
//         );
//     }

//     return context;
// };

"use client";

import { SessionProvider } from "next-auth/react";
import type { ReactNode } from "react";

export function AuthProvider({ children }: { children: ReactNode }) {
    return <SessionProvider>{children}</SessionProvider>;
}