import "./globals.css";
import React from "react";

export const metadata = {
  title: "Green & Black Project",
  description: "A stylish dark theme project with green highlights",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header>
          <h1>GREEN & BLACK PROJECT</h1>
          <nav>
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/services">Services</a>
            <a href="/contact">Contact</a>
          </nav>
        </header>
        <main>{children}</main>
        <footer>© 2025 Stylish Green Project | Designed with 💚</footer>
      </body>
    </html>
  );
}
