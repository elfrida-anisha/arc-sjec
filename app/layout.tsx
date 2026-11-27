
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ARC SJEC | Innovate. Automate. Dominate.",
  description:
    "Official website of the Automation and Robotics Club, St Joseph Engineering College.",
  keywords: [
    "ARC SJEC",
    "Automation",
    "Robotics",
    "St Joseph Engineering College",
    "Engineering Club",
  ],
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
