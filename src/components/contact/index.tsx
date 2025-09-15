import MainHeading from "@/components/main-header";

export default function Contact() {
  return (
    <main className="container mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <MainHeading title="Contact Us"  />
        <p className="text-gray-600 mt-3 max-w-xl mx-auto">
          Whether you have a question about our services, need a custom quote,
          or just want to say hello — we’re here to help.
        </p>
      </div>

      {/* Contact Form */}
      {/* <form className="max-w-2xl mx-auto bg-white shadow-md rounded-2xl p-8 space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700">Name</label>
          <input
            type="text"
            placeholder="Your full name"
            className="mt-1 block w-full rounded-xl border-gray-300 shadow-sm focus:ring-black focus:border-black p-3"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            placeholder="your@email.com"
            className="mt-1 block w-full rounded-xl border-gray-300 shadow-sm focus:ring-black focus:border-black p-3"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Message</label>
          <textarea
            rows={5}
            placeholder="Write your message..."
            className="mt-1 block w-full rounded-xl border-gray-300 shadow-sm focus:ring-black focus:border-black p-3"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-black text-white py-3 rounded-xl font-medium hover:bg-gray-800 transition"
        >
          Send Message
        </button>
      </form> */}

      {/* Contact Info */}
      <div className="text-center mt-12 space-y-2">
        <p className="text-gray-700">📍 Morocco, Casablanca</p>
        <p className="text-gray-700">📞 +212 600 000 000</p>
        <p className="text-gray-700">✉️ support@doxadd.com</p>
      </div>
    </main>
  );
}
