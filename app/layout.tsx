import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zoom Background Brand Enforcer – Enforce Branded Backgrounds in Team Calls",
  description: "Automatically apply company-branded Zoom backgrounds for team members, track compliance, and manage background assets from one dashboard."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="7bf16f9c-5ce1-43c6-b8af-0aaf71593227"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
