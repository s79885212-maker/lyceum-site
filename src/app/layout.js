import { Inter, Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// Matn uchun
const inter = Inter({
  variable: "--font-body",
  subsets: ["latin", "cyrillic"],
});

// Sarlavhalar uchun
const interTight = Inter_Tight({
  variable: "--font-heading",
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700", "800"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin", "cyrillic"],
});

export const metadata = {
  title: "SAMISI akademik litseyi",
  description:
    "Samarqand iqtisodiyot va servis instituti huzuridagi akademik litseyning rasmiy veb-sayti",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="uz"
      className={`${inter.variable} ${interTight.variable} ${jetbrains.variable} antialiased`}
    >
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
