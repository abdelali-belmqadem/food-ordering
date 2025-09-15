import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 mt-16 ">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 ">
        {/* Brand / About */}
        <div>
          <h2 className="text-white text-xl font-semibold mb-4">DoxADD</h2>
          <p className="text-sm leading-6">
            We craft modern, secure, and high-performance websites tailored to
            your business needs. Let’s build your digital presence together.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-white text-xl font-semibold mb-4">Quick Links</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:text-white transition">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white transition">
                About
              </Link>
            </li>
            <li>
              <Link href="/menu" className="hover:text-white transition">
                Menu
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white transition">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h2 className="text-white text-xl font-semibold mb-4">Contact</h2>
          <ul className="space-y-2 text-sm">
            <li>📍 Casablanca, Morocco</li>
            <li>📞 +212 600 000 000</li>
            <li>✉️ support@doxadd.com</li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} DoxADD. All rights reserved.
      </div>
    </footer>
  );
}
