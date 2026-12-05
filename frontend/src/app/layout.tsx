
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NisaShield AI | Your Digital Safety Companion",
  description:
    "Protect your digital identity, detect potential image misuse, and take informed action with NisaShield AI.",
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
