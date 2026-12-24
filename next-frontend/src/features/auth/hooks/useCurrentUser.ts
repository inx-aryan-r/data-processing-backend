// "use client";

// import { useEffect, useState } from "react";
// import { getCurrentUser } from "../services/auth.service";

// interface CurrentUser {
//     _id: string;
//     username: string;
//     email: string;
//     role: "user" | "admin";
// }

// function useCurrentUser() {
//     const [user, setUser] = useState<CurrentUser | null>(null);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState<string | null>(null);

//     useEffect(() => {
//         const fetchCurrentUser = async () => {
//             try {
//                 setLoading(true);
//                 setError(null);

//                 const response = await getCurrentUser();

//                 setUser(response.data);
//             } catch (err) {
//                 setError("Failed to fetch current user");
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchCurrentUser();
//     }, []);

//     return {
//         user,
//         role: user?.role,
//         loading,
//         error,
//     };
// }

// export default useCurrentUser;

"use client";

import { useSession } from "next-auth/react";

function useCurrentUser() {
    const { data: session, status } = useSession();

    const user = session?.user ?? null;

    return {
        user,
        role: user?.role,
        loading: status === "loading",
        error: null,
    };
}

export default useCurrentUser;