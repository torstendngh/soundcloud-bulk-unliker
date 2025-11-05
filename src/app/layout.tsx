import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import "./globals.css";

const regularSans = Geist_Mono({
  variable: "--font-regular-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Soundcloud Bulk Unliker",
  description:
    "Remove Soundcloud likes in bulk that come from imports from other apps like Spotify.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${regularSans.variable} flex min-h-dvh flex-col font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
