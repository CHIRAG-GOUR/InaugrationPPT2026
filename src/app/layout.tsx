import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Inauguration Presentation",
  description: "A modern interactive presentation experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
