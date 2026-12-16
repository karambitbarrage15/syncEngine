import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { TRPCReactProvider } from "@/trpc/client";
import { Toaster } from "@/components/ui/sonner";
import {NuqsAdapter} from "nuqs/adapters/next/app";
import { Provider } from "jotai";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SyncEngine",
  description: "SyncEngine - The next generation of automation infrastructure. Visual workflows for modern developers.",
  icons: {
    icon: "/logos/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-neutral-950 text-white min-h-screen`}
      ><TRPCReactProvider> 
        <NuqsAdapter>
          <Provider>
        {children}</Provider>
      <Toaster />
      </NuqsAdapter>
      </TRPCReactProvider>
       
      </body>
    </html>
  );
}
