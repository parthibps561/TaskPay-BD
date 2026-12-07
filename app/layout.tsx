
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TaskPay BD",
  description: "TaskPay BD - Online task platform",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="bn">
      <body>{children}</body>
    </html>
  );
}
