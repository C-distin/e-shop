import type { Metadata } from "next";
import { inter } from "@/components/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "E-commerce Website Template",
  description: "A template created for me to push out any e-commerce websites",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className}  antialiased`}>{children}</body>
    </html>
  );
}
