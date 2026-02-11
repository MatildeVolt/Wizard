import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/organisms/Footer";

export const metadata: Metadata = {
    title: "VIBE FORM",
    description: "The Workshop - 032c Aesthetic Form",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <head>
                {/* Simple Google Fonts Import for MVP */}
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet" />
            </head>
            <body className="font-sans min-h-screen flex flex-col">
                {children}
                <Footer />
            </body>
        </html>
    );
}
