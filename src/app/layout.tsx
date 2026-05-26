import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Saheli Crafts",
  description: "Empowering artisans through digital inclusion.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light">
      <head>
        {/* Preconnect for faster font loading */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* Material Symbols */}
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
        
        {/* Quicksand & Nunito Sans */}
        <link href="https://fonts.googleapis.com/css2?family=Quicksand:wght@300;400;500;600;700&family=Nunito+Sans:ital,wght@0,200;0,400;0,600;0,700;0,800;1,400&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-background text-on-surface font-body-md relative overflow-x-hidden min-h-screen">
        {/* The global background pattern */}
        <div className="fixed inset-0 kolam-pattern pointer-events-none z-0"></div>
        {children}
      </body>
    </html>
  );
}