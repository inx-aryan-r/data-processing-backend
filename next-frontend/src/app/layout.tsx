import type { Metadata } from "next";
import "./globals.css";

import Providers from "./providers";

export const metadata: Metadata = {
    title: "frontend",
    icons: {
        icon: { url: "/favicon.svg", type: "image/svg+xml" },
    },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html lang="en">
            <body>
                {children}
            </body>
        </html>
    );
}
