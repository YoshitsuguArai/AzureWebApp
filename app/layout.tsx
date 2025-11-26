import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Azure Web App with MongoDB",
  description: "Low-cost web service on Azure with MongoDB Atlas",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
