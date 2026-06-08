import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LinkedIn Post Scheduler & Analyzer",
  description: "Schedule LinkedIn posts for maximum engagement. Analyzes your audience activity patterns and schedules posts at optimal times."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="0b9eeb4a-3bf8-492d-9d96-d3a2c60a7c0e"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
