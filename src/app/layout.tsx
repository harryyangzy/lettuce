import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";

export const metadata: Metadata = {
  title: "lettuce",
  description: "Design activity for Figma.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://api.fontshare.com/v2/css?f[]=aeonik@400,500,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${GeistSans.className} min-h-screen bg-surface text-text antialiased`}
        style={
          {
            "--font-geist": GeistSans.style.fontFamily,
            "--font-aeonik": "'Aeonik', sans-serif",
          } as React.CSSProperties
        }
      >
        {children}
      </body>
    </html>
  );
}
