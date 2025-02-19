import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-100">
      <div className="max-w-4xl mx-auto py-12 px-6">
        <header className="mb-12 text-center">
          <h1 className="text-5xl font-extrabold text-gray-800">
            Seamless Stripe Payment Integration
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Boost conversions with professional Stripe checkout solutions.
          </p>
          <div className="mt-6 flex justify-center space-x-4">
            <Link href="/services">
              <button className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">
                Get Started
              </button>
            </Link>
            <Link href="/contact">
              <button className="px-6 py-3 border border-gray-800 rounded-lg shadow hover:bg-gray-200 transition">
                Contact Us
              </button>
            </Link>
          </div>
        </header>

        <section className="bg-white shadow p-6 rounded-lg mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Experience Stripe Checkout
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link href="/redirect-checkout">
              <button className="px-6 py-3 bg-gray-800 text-white rounded-lg shadow transition-colors duration-300 w-full">
                Redirect Checkout
              </button>
            </Link>
            <Link href="/embedded-checkout">
              <button className="px-6 py-3 bg-gray-800 text-white rounded-lg shadow transition-colors duration-300 w-full">
                Embedded Checkout
              </button>
            </Link>
          </div>
        </section>

        <section className="bg-white shadow p-6 rounded-lg">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Pricing Plans
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 border border-gray-200 rounded">
              <h3 className="text-xl font-semibold text-gray-800">
                Redirect Checkout
              </h3>
              <p className="text-gray-600 font-bold">$499 Setup</p>
              <p className="text-gray-600">✔️ Stripe-hosted payments</p>
              <p className="text-gray-600">✔️ Fastest setup</p>
            </div>
            <div className="p-4 border border-gray-200 rounded">
              <h3 className="text-xl font-semibold text-gray-800">
                Embedded Checkout
              </h3>
              <p className="text-gray-600 font-bold">$999 Setup</p>
              <p className="text-gray-600">✔️ Custom UI experience</p>
              <p className="text-gray-600">✔️ Best for SaaS & eCommerce</p>
            </div>
          </div>
          <p className="mt-6 text-center text-gray-700">
            Have questions? Email us at{" "}
            <a
              href="mailto:harinder@stripelab.com"
              className="text-blue-600 underline"
            >
              harinder@stripelab.com
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
