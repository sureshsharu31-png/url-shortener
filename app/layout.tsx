import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "URL Shortener",
  description: "Shorten links with custom slugs, QR codes and click counts",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
