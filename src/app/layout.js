import { Manrope, Unbounded, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
});

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin", "cyrillic"],
  weight: ["500", "700", "800"],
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
      className={`${manrope.variable} ${unbounded.variable} ${jetbrains.variable} antialiased`}
    >
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
