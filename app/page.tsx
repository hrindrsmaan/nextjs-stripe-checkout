/* eslint-disable */

import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <header className="mb-12">
          <h1 className="text-5xl font-extrabold text-gray-800">StripeLab</h1>
          <p className="mt-4 text-xl text-gray-600">
            Explore different Stripe checkout methods.
          </p>
        </header>
        <section className="mb-12">
          <p className="text-lg text-gray-700">
            This demo showcases two innovative ways to integrate Stripe
            payments: one using a redirect-based checkout (Stripe's hosted
            payment page) and the other using an embedded checkout (Stripe
            Elements). Choose an option below to experience each method.
          </p>
        </section>
        <section className="flex space-x-4">
          <Link href="/redirect-checkout">
            <button className="px-6 py-3 bg-gray-800 text-white rounded-lg shadow transition-colors duration-300">
              Redirect Checkout
            </button>
          </Link>
          <Link href="/embedded-checkout">
            <button className="px-6 py-3 bg-gray-800 text-white rounded-lg shadow transition-colors duration-300">
              Embedded Checkout
            </button>
          </Link>
        </section>
      </div>
    </div>
  );
}
