// frontend/app/layout.js
import { Poppins } from "next/font/google";
import Link from "next/link";

const poppins = Poppins({ subsets: ["latin"], weight: ["400","600","700"] });

export const metadata = {
  title: "Aloukhya Fullstack Portfolio",
  description: "Fullstack Developer Portfolio by Aloukhya",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${poppins.className} bg-pink-100 text-gray-800 min-h-screen`}>
        <header className="bg-purple-600 text-white py-4 shadow-md flex justify-between px-8 items-center">
          <h1 className="text-2xl font-bold">Aloukhya Fullstack</h1>
          <nav className="space-x-4">
            <Link href="/" className="hover:text-pink-200">Dashboard</Link>
            <Link href="/login" className="hover:text-pink-200">Login</Link>
            <Link href="/register" className="hover:text-pink-200">Register</Link>
          </nav>
        </header>

        <main className="px-8 py-10">{children}</main>

        <footer className="bg-purple-600 text-white py-4 mt-10 text-center">
          Aloukhya | aloukhya1522@gmail.com | +91 6305805559
        </footer>
      </body>
    </html>
  );
}
