import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SmartLine",
  description: "Production Monitoring Dashboard (BFF Mock)"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
