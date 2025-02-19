// app/services/page.tsx (Services Page)
export default function Services() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <h1 className="text-4xl font-bold text-gray-800">
        Our Stripe Integration Services
      </h1>
      <ul className="mt-6 text-gray-700 space-y-4">
        <li>🔹 Stripe Checkout Setup (Hosted & Embedded)</li>
        <li>🔹 Subscriptions & Recurring Payments</li>
        <li>🔹 Digital Wallets (Apple Pay, Google Pay)</li>
        <li>🔹 Custom Payment UI & Branding</li>
        <li>🔹 USDC & Crypto Payment Integration</li>
      </ul>
      <p className="mt-6">
        Want to integrate Stripe?{" "}
        <a href="/contact" className="text-blue-600 underline">
          Get in touch
        </a>
      </p>
    </div>
  );
}
