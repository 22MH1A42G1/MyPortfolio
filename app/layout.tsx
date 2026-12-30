import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Indana Aditya | Python Developer",
  description:
    "Explore my work in Python, AWS and machine learning, my education in Andhra Pradesh, coding activity and certifications.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          href="/fonts/dm.woff"
          as="font"
          type="font/woff"
          crossOrigin="anonymous"
        />
        <link rel="preload" href="/assets/aditya.webp" as="image" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(localStorage.getItem("aditya-theme")==="dark")document.documentElement.dataset.theme="dark"}catch{}',
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
