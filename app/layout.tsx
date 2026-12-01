import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muhammad Asghar | AI Engineer",
  description:
    "Portfolio of Muhammad Asghar, AI Engineer specializing in Generative AI, Voice AI, RAG, and AI agents.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
