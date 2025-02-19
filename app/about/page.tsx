export default function About() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <h1 className="text-4xl font-bold text-gray-800">About StripeLab</h1>
      <p className="text-lg text-gray-600 mt-4">
        StripeLab specializes in seamless Stripe integration, ensuring
        businesses can accept payments with ease and security.
      </p>
      <p className="mt-6 text-gray-700">
        Our team has extensive experience in handling Stripe API
        implementations, subscription models, and customized checkout flows.
      </p>
      <p className="mt-6">
        Want to work with us?{" "}
        <a href="/contact" className="text-blue-600 underline">
          Get in touch
        </a>
      </p>
    </div>
  );
}
