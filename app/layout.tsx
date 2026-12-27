import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#070709",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "VR Mounish Reddy | Portfolio",
  description: "Portfolio of VR Mounish Reddy",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#070709] text-gray-100 antialiased">{children}</body>
    </html>
  );
}