import type { Metadata } from "next";
import { Mulish } from 'next/font/google';
import localFont from "next/font/local";
import "./globals.css";

const beachday = localFont({
  src: "./assets/fonts/beachday/beachday.ttf",
  variable: "--font-beachday",
});

const mulish = Mulish({
  variable: '--font-mulish',
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: "My Little Monsters - English Comics for Kids",
  description: "Create fun, engaging English comics tailored to your child's age and learning goals",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${beachday.variable} ${mulish.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-[family-name:var(--font-mulish)]" suppressHydrationWarning>{children}</body>
    </html>
  );
}
