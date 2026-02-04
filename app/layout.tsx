import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "NEX - AI Powered Software Solutions",
  description: "AI Powered Software Solutions. We combine cutting-edge AI with world-class engineering to deliver software that thinks, learns, and evolves with your business.",
  keywords: "AI development, software development, machine learning, custom software, enterprise solutions, MVP development",
  openGraph: {
    title: "NexusAI - AI-Powered Software Development",
    description: "Transform your business with cutting-edge AI solutions and custom software development.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased bg-white text-black`}>
        {children}
      </body>
    </html>
  );
}