import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    template: "%s | JulesDev",
    default: "JulesDev - Premium Next.js Templates & Custom Web Development"
  },
  description: "High-performance, SEO-optimized Next.js templates and custom web development services for startups and businesses.",
  keywords: ["Next.js templates", "React templates", "Tailwind CSS", "Web Development", "Freelance Developer"],
  authors: [{ name: "Jules" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://julesdev.com",
    title: "JulesDev - Premium Next.js Templates",
    description: "Launch your startup faster with production-ready Next.js templates.",
    siteName: "JulesDev"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}>
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
