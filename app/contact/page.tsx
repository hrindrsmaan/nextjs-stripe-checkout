export default function Contact() {
  return (
    <div className="max-w-2xl mx-auto py-12 px-6">
      <h1 className="text-4xl font-bold text-gray-800">Contact Us</h1>
      <p className="text-lg text-gray-600 mt-4">
        Let’s discuss how we can help integrate Stripe for you.
      </p>
      <form className="mt-6 space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 border rounded"
          required
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-3 border rounded"
          required
        />
        <textarea
          placeholder="Your Message"
          className="w-full p-3 border rounded h-32"
          required
        ></textarea>
        <button
          type="submit"
          className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}
