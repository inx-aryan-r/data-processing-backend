import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

const protectedRoutes = [
  {
    path: "/dashboard/users",
    roles: ["admin"],
  },
  {
    path: "/dashboard",
    roles: ["admin", "user"],
  },
];

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Read the NextAuth JWT
  const token = await getToken({
    req: request,
    secret: process.env.AUTH_SECRET,
  });

  console.log("PROXY CHECK:", {
    pathname,
    authenticated: Boolean(token?.sub),
    role: token?.role,
    tokenExists: Boolean(token),
  });

  const isAuthenticated = Boolean(token?.sub);
  const role = token?.role as string | undefined;

  const isDashboardRoute = pathname.startsWith("/dashboard");

  const isAuthRoute = pathname === "/login" || pathname === "/register";

  // Protect dashboard routes
  if (isDashboardRoute) {
    if (!isAuthenticated || !role) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    // Find the most specific matching route
    const matchedRoute = protectedRoutes.find(
      (route) =>
        pathname === route.path || pathname.startsWith(`${route.path}/`),
    );

    if (matchedRoute && !matchedRoute.roles.includes(role)) {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
  }

  // Redirect root route
  if (pathname === "/") {
    return NextResponse.redirect(
      new URL(isAuthenticated ? "/dashboard" : "/login", request.url),
    );
  }

  // Redirect authenticated users away from login/register
  if (isAuthRoute && isAuthenticated) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/dashboard/:path*", "/login", "/register"],
};
