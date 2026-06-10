import type { Metadata } from "next";
import { Inter, Noto_Sans_JP, Share_Tech_Mono } from "next/font/google";
import { AppProvider } from "@/context/AppContext";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-jp",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "700", "900"],
});

const shareTechMono = Share_Tech_Mono({
  variable: "--font-share-tech",
  subsets: ["latin"],
  display: "swap",
  weight: "400",
});

export const metadata: Metadata = {
  title: "Anish S | Data Analyst & Power BI Developer",
  description:
    "Portfolio of Anish S — Data Analyst, Power BI Developer, and AI & Data Science student. Transforming raw data into meaningful insights with Power BI, Python, Machine Learning, and more.",
  keywords: [
    "Anish S",
    "Data Analyst",
    "Power BI Developer",
    "AI",
    "Data Science",
    "Machine Learning",
    "Portfolio",
    "Python",
    "DAX",
  ],
  authors: [{ name: "Anish S" }],
  openGraph: {
    title: "Anish S | Data Analyst & Power BI Developer",
    description:
      "Transforming raw data into meaningful insights. Explore my projects, skills, and experience.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${notoSansJP.variable} ${shareTechMono.variable} antialiased`}
    >
      <body suppressHydrationWarning className="min-h-screen bg-bg-dark text-soft-white overflow-x-hidden">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
