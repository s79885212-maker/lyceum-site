import { Inter, Inter_Tight } from "next/font/google";
import "../globals.css";

const inter = Inter({ variable: "--font-body", subsets: ["latin", "cyrillic"] });
const interTight = Inter_Tight({ variable: "--font-heading", subsets: ["latin", "cyrillic"], weight: ["600", "700"] });

// Admin sahifalari har doim soʻrov paytida tuziladi (seans tekshiriladi)
export const instant = false;

export const metadata = {
  title: { default: "Admin panel", template: "%s | Admin panel" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return (
    <html lang="uz" className={`${inter.variable} ${interTight.variable} antialiased`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
