import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "./provider";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Syed Anas Ahmed — Full-Stack Software Engineer",
  description:
    "Portfolio of Syed Anas Ahmed, a full-stack software engineer building web products, backend systems, and AI-powered applications.",
  keywords: [
    "Syed Anas Ahmed",
    "Full-Stack Software Engineer",
    "AI engineer",
    "Karachi",
    "React",
    "Node.js",
    "AI",
    "GenAI",
  ],
  authors: [{ name: "Syed Anas Ahmed" }],
  creator: "Syed Anas Ahmed",
  openGraph: {
    title: "Syed Anas Ahmed — Full-Stack Software Engineer",
    description:
      "Portfolio of Syed Anas Ahmed, a full-stack software engineer building web products, backend systems, and AI-powered applications.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Syed Anas Ahmed — Full-Stack Software Engineer",
    description:
      "Portfolio of Syed Anas Ahmed, a full-stack software engineer building web products, backend systems, and AI-powered applications.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
