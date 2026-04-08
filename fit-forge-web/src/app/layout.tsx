import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import BottomNav from "@/components/BottomNav";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "FIT FORGE — AI Fitness Tracker",
  description: "Next-Gen AI Fitness Tracker with On-Device ML Pose Detection, Personalized Workout Plans & Muscle Recovery Tracking",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} antialiased font-sans`}>
        <ThemeProvider>
          <div className="noise-overlay" />
          {children}
          <BottomNav />
        </ThemeProvider>
      </body>
    </html>
  );
}
