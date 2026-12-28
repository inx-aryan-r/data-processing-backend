import axios from "axios";
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { cookies } from "next/headers";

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

        try {
          const response = await axios.post(
            `${process.env.NEXT_PUBLIC_API_URL}/auth/login`,
            {
              email: credentials.email,
              password: credentials.password,
            },
          );

          const result = response.data;

          // Forward backend authentication cookies to the browser
          const setCookieHeaders = response.headers["set-cookie"];

          if (setCookieHeaders?.length) {
            const cookieStore = await cookies();

            for (const rawCookie of setCookieHeaders) {
              const [nameValue, ...attributes] = rawCookie.split(";");

              const separatorIndex = nameValue.indexOf("=");

              if (separatorIndex === -1) continue;

              const name = nameValue.slice(0, separatorIndex).trim();
              const value = nameValue.slice(separatorIndex + 1).trim();

              const maxAgeAttribute = attributes.find((attribute) =>
                attribute.trim().toLowerCase().startsWith("max-age="),
              );

              const maxAge = maxAgeAttribute
                ? Number(maxAgeAttribute.trim().split("=")[1])
                : undefined;

              cookieStore.set(name, value, {
                httpOnly: true,
                secure:
                  process.env.NODE_ENV === "production" ||
                  attributes.some(
                    (attribute) => attribute.trim().toLowerCase() === "secure",
                  ),
                sameSite: "lax",
                path: "/",
                ...(maxAge !== undefined && Number.isFinite(maxAge)
                  ? { maxAge }
                  : {}),
              });
            }
          }

          if (!result.success || !result.data) {
            return null;
          }

          return {
            id: result.data.id ?? result.data._id,
            name: result.data.username,
            email: result.data.email,
            role: result.data.role,
          };
        } catch (error) {
          console.error("NextAuth authorization failed:", error);
          return null;
        }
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
        session.user.id = token.id as string;
        session.user.role = token.role as "admin" | "user";
      }

      return session;
    },
  },

  pages: {
    signIn: "/login",
  },
});

export { handler as GET, handler as POST };
