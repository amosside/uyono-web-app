
import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import { Suspense } from "react";
import Topbar, { TopbarFallback } from "@/components/layout/Topbar";
import Footer from "@/components/layout/Footer";
import { AuthProvider } from "@/providers/AuthProvider";

const nunito = Nunito({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Uyono | Learn in Nigerian Sign Language",
    template: "%s | Uyono",
  },
  description:
    "An academic library for Deaf children, with lessons explained in Nigerian Sign Language.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${nunito.className} flex min-h-screen flex-col bg-white text-slate-800 antialiased`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-teal-700 focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>

        <Suspense fallback={<TopbarFallback />}>
          <Topbar />
        </Suspense>
        <AuthProvider>
        <main id="main" className="flex-1 pt-28">
          {children}
        </main>
        </AuthProvider>
        <Footer />
      </body>
    </html>
  );
}
