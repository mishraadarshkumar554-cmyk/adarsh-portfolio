
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Adarsh Kumar Mishra | AI/ML & Backend Developer",
  description:
    "Portfolio of Adarsh Kumar Mishra, an AI/ML and Backend Developer passionate about building intelligent applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
