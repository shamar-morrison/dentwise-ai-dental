import TanStackProvider from "@/components/providers/TanStackProvider";
import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import TopLoader from "@/components/TopLoader";
import { Toaster } from "sonner";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://dentwise-ai-dental.shamar-webdev.workers.dev";

export const metadata: Metadata = {
  title: "DentWise - AI Powered Dental Assistant",
  description:
    "Get instant dental advice through voice calls with our AI assistant. Available 24/7.",
  metadataBase: new URL(siteUrl),
  // Open Graph (Facebook, LinkedIn, WhatsApp, Discord, etc.)
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "DentWise",
    title: "DentWise - AI Powered Dental Assistant",
    description:
      "Chat with our AI dental assistant for instant advice, book smart appointments, and get personalized care recommendations. Available 24/7.",
    images: [
      {
        url: `${siteUrl}/og.png`,
        width: 1200,
        height: 630,
        alt: "DentWise - Your dental questions answered instantly",
      },
    ],
  },
  // Twitter/X Card
  twitter: {
    card: "summary_large_image",
    title: "DentWise - AI Powered Dental Assistant",
    description:
      "Chat with our AI dental assistant for instant advice, book smart appointments, and get personalized care recommendations. Available 24/7.",
    images: [`${siteUrl}/og.png`],
  },
};

import { AdminProvider } from "@/components/providers/AdminProvider";
import { currentUser } from "@clerk/nextjs/server";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await currentUser();
  const isAdmin =
    user?.emailAddresses?.[0]?.emailAddress === process.env.ADMIN_EMAIL;

  return (
    <TanStackProvider>
      <ClerkProvider
        appearance={{
          variables: {
            colorPrimary: "#e78a53",
            colorBackground: "#f3f4f6",
            colorText: "#111827",
            colorTextSecondary: "#6b7280",
            colorInputBackground: "#f3f4f6",
          },
        }}
      >
        <html lang="en">
          <body
            className={`${geistSans.variable} ${geistMono.variable} antialiased dark`}
          >
            <TopLoader
              color="#e78a53"
              initialPosition={0.08}
              crawlSpeed={200}
              height={3}
              crawl={true}
              showSpinner={true}
              easing="ease"
              speed={200}
              shadow="0 0 10px #e78a53,0 0 5px #e78a53"
            />
            {/* this is done in the home page component */}
            {/* <UserSync /> */}
            <Toaster />
            <AdminProvider isAdmin={isAdmin}>{children}</AdminProvider>
          </body>
        </html>
      </ClerkProvider>
    </TanStackProvider>
  );
}
