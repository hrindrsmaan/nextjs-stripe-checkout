// components/Navbar.tsx
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-gray-800 text-white py-4">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo or Home link */}
        <Link href="/" className="text-xl font-bold">
          Stripe Lab
        </Link>
        {/* Navigation links */}
        <div className="space-x-4">
          {/* <Link href="/redirect-checkout" className="hover:underline">
            Redirect Checkout
          </Link>
          <Link href="/embedded-checkout" className="hover:underline">
            Embedded Checkout
          </Link> */}
        </div>
      </div>
    </nav>
  );
}
