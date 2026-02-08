import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Adnan Khan Portfolio | Full Stack Developer",
  description: "Full Stack Developer specializing in high-end startup ecosystems. Merging cinematic design with cloud-native engineering.",
  keywords: ["Full Stack Developer", "React", "Next.js", "AWS", "Cloud Engineering", "Web Development"],
  authors: [{ name: "Adnan Khan" }],
  openGraph: {
    title: "Adnan Khan Portfolio | Full Stack Developer",
    description: "Full Stack Developer specializing in high-end startup ecosystems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} bg-gray-950`}>
        {children}
      </body>
    </html>
  );
}
