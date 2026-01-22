import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0f1f17] text-gray-300 py-24">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-16 text-sm">

        {/* Brand */}
        <div>
          <h3 className="text-white text-lg mb-4">
            Millco Foodstuff Trading L.L.C
          </h3>
          <p className="leading-relaxed mb-6">
            Supplying premium cold-pressed oils, export-grade spices,
            and natural foods for families in the UAE.
          </p>
          <p className="text-gray-400 leading-relaxed">
            Office No. 2401, Clover Bay Building,<br />
            Business Bay, Dubai, UAE
          </p>
        </div>

        {/* Company */}
        <div>
          <h4 className="text-white mb-4">Company</h4>
          <ul className="space-y-3">
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/quality">Quality Promise</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Products */}
        <div>
          <h4 className="text-white mb-4">Products</h4>
          <ul className="space-y-3">
            <li><Link href="/products/cold-pressed-coconut-oil">Cold-Pressed Oils</Link></li>
            <li><Link href="/products/export-grade-spices">Export-Grade Spices</Link></li>
            <li><Link href="/products/natural-nut-pastes">Nut Pastes</Link></li>
            <li><Link href="/products/premium-rice">Premium Rice</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white mb-4">Contact</h4>
          <ul className="space-y-3">
            <li>Phone & WhatsApp</li>
            <li>
              <a href="https://wa.me/971502923935">
                +971 50 292 3935
              </a>
            </li>
          </ul>
        </div>

      </div>

      <div className="mt-20 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Millco Foodstuff Trading L.L.C.
        All rights reserved.
      </div>
    </footer>
  );
}
