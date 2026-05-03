import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "API Response Diff Alerter — Get alerts when API responses change",
  description: "Monitor API endpoints and get instant alerts when response structure or data patterns change unexpectedly. Built for developers using third-party APIs."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="feb8c798-61ce-4795-bcf0-81205308a191"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
