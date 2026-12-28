import axios from "axios";
import { cookies } from "next/headers";
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const handler = NextAuth({
  secret: process.env.AUTH_SECRET,

  providers: [
    CredentialsProvider({
      name: "Credentials",

      credentials: {
        email: {
          label: "Email",
          type: "email",
        },
        password: {
          label: "Password",
          type: "password",
        },
      },

      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        console.log("Inside Nextauth");

        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}/auth/login`,
          {
            email: credentials.email,
            password: credentials.password,
          },
        );

        const result = response.data;

        console.log("Backend status:", response.status);
        console.log("Backend response:", result);

        if (!result.success || !result.data) {
          return null;
        }

        // Forward backend auth cookies (accessToken, refreshToken) to the browser
        const setCookieHeaders = response.headers["set-cookie"];
        if (setCookieHeaders?.length) {
          const cookieStore = await cookies();
          for (const rawCookie of setCookieHeaders) {
            const [nameValue, ...attributes] = rawCookie.split(";");
            const eqIndex = nameValue.indexOf("=");
            if (eqIndex === -1) continue;

            const name = nameValue.slice(0, eqIndex).trim();
            const value = decodeURIComponent(nameValue.slice(eqIndex + 1).trim());

            const maxAgeAttr = attributes.find((attr) =>
              attr.trim().toLowerCase().startsWith("max-age="),
            );
            const maxAge = maxAgeAttr
              ? Number(maxAgeAttr.split("=")[1])
              : undefined;

            cookieStore.set(name, value, {
              httpOnly: true,
              secure: process.env.NODE_ENV === "production",
              sameSite: "lax",
              path: "/",
              ...(maxAge && !Number.isNaN(maxAge) ? { maxAge } : {}),
            });
          }
        }

        return {
          id: result.data.id ?? result.data._id,
          name: result.data.username,
          email: result.data.email,
          role: result.data.role,
        };
      },
    }),
  ],

  session: {
    strategy: "jwt",
  },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }

      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.role = token.role;
      }

      return session;
    },
  },

  pages: {
    signIn: "/login",
  },
});

export { handler as GET, handler as POST };
