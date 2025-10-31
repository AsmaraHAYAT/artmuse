import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "ArtMuse - Discover Beautiful Art",
  description: "An online art gallery showcasing creativity and imagination.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800">
        {/* Navbar */}
        <header className="flex justify-between items-center p-4 bg-white shadow-md">
          <h1 className="text-2xl font-bold text-purple-600">ArtMuse</h1>
          <nav className="space-x-4">
            <Link href="/" className="hover:text-purple-600">Home</Link>
            <Link href="/about" className="hover:text-purple-600">About</Link>
            <Link href="/contact" className="hover:text-purple-600">Contact</Link>
          </nav>
        </header>

        {/* Main */}
        <main className="p-6">{children}</main>

        {/* Footer */}
        <footer className="text-center py-4 bg-white mt-10 text-sm text-gray-500">
          © 2025 ArtMuse — Where Creativity Speaks.
        </footer>
      </body>
    </html>
  );
}
