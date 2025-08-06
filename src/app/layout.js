import "./globals.css";

export const metadata = {
  title: "Site Scanner",
  description:
    "A tool for analyzing websites and extracting valuable information",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
