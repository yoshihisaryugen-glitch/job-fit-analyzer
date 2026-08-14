import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "求人情報を書き込んでください",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
