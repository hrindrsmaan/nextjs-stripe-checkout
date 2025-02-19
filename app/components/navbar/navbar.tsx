import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white py-4">
      <div className="container mx-auto flex justify-between items-center px-6">
        <Link href="/">
          <span className="text-2xl font-bold cursor-pointer">StripeLab</span>
        </Link>
        <div className="space-x-6">
          <Link href="/services" className="hover:underline">
            Services
          </Link>
          <Link href="/blog" className="hover:underline">
            Blog
          </Link>
          <Link href="/about" className="hover:underline">
            About
          </Link>
          <Link href="/contact">
            <button className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition">
              Contact
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
