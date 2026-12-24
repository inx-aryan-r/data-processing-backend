// import NextAuth from "next-auth";
// import Credentials from "next-auth/providers/credentials";
// // import { cookies as nextCookies } from "next/headers";

// interface BackendUserResponse {
//   success: boolean;
//   message: string;
//   data: {
//     id?: string;
//     _id?: string;
//     username: string;
//     email: string;
//     role: "admin" | "user";
//   };
// }

// export const { handlers, signIn, signOut, auth } = NextAuth({
//   // trustHost: true,

//   providers: [
//     Credentials({
//       // You can specify which fields should be submitted, by adding keys to the `credentials` object.
//       // e.g. domain, username, password, 2FA token, etc.
//       credentials: {
//         email: {},
//         password: {},
//       },
//       async authorize(_credentials, request) {
//         console.log("is inside")
//         // console.log("AUTH.JS AUTHORIZE CALLED");
//         // let cookieHeader = request?.headers?.get("cookie") ?? "";

//         // if (!cookieHeader.includes("accessToken=")) {
//         //   const cookieStore = await nextCookies();

//         //   cookieHeader = cookieStore
//         //     .getAll()
//         //     .map((cookie) => `${cookie.name}=${cookie.value}`)
//         //     .join("; ");
//         // }

//         // const backendCookies = cookieHeader
//         //   .split(";")
//         //   .map((cookie) => cookie.trim())
//         //   .filter(
//         //     (cookie) =>
//         //       cookie.startsWith("accessToken=") ||
//         //       cookie.startsWith("refreshToken="),
//         //   )
//         //   .join("; ");

//         // console.log(
//         //   "Access cookie found:",
//         //   backendCookies.includes("accessToken="),
//         // );

//         // console.log(
//         //   "Refresh cookie found:",
//         //   backendCookies.includes("refreshToken="),
//         // );

//         // if (!backendCookies.includes("accessToken=")) {
//         //   console.log("Authorization failed: Access token missing.");
//         //   return null;
//         // }

//         try {
//           const response = await fetch(`${process.env.API_URL}/auth/me`, {
//             method: "GET",
//             // headers: {
//             //   Cookie: backendCookies,
//             // },
//             cache: "no-store",
//           });

//           if (!response.ok) {
//             return null;
//           }

//           const result: BackendUserResponse = await response.json();

//           const userId = result.data?.id ?? result.data?._id;

//           if (!result.success || !userId) {
//             console.log("Authorization failed: Invalid user response.");
//             return null;
//           }
//           console.log(result.data, "result")
//           return {
//             id: userId,
//             name: result.data.username,
//             email: result.data.email,
//             role: result.data.role,
//           };
//         } catch (err) {
//           console.log(err, "catch in auth.ts");
//         }

//         // console.log("Backend /auth/me status:", response.status);

//         return null;
//       },
//     }),
//   ],

//   session: {
//     strategy: "jwt",
//   },

//   callbacks: {
//     async jwt({ token, user }) {
//       console.log(token, 'in jwt')
//       console.log(user, 'in jwt')
//       if (user?.id) {
//         token.id = user.id;
//         token.role = user.role;
//       }


//       return token;
//     },

//     async session({ session, token }) {
//       console.log(session, 'in session')
//       console.log(token, 'in session')
//       if (session.user) {
//         session.user.id = token.id as string;
//         session.user.role = token.role as "admin" | "user";
//       }


//       return session;
//     },
//   },

//   pages: {
//     signIn: "/login",
//   },
// });


