import type { Metadata } from "next";
import { Inter } from "next/font/google";
import logo from "@/assets/cv-logo.png";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "CareerVista",
    template: "%s | CareerVista",
  },
  description: "AI-powered dual-mode career platform for hiring and job seekers.",
  icons: {
    icon: logo.src,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
