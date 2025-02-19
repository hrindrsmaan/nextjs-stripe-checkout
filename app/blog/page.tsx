export default function Blog() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <h1 className="text-4xl font-bold text-gray-800">Blog</h1>
      <p className="text-lg text-gray-600 mt-4">
        Insights, tips, and updates on Stripe integration and payment
        processing.
      </p>
      <ul className="mt-6 space-y-4 text-gray-700">
        <li>📌 How to Set Up Stripe Checkout for Your Business</li>
        <li>📌 Stripe vs PayPal: Which is Better for Your Business?</li>
        <li>📌 Understanding Stripe Webhooks and Payment Notifications</li>
      </ul>
    </div>
  );
}
