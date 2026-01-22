"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="text-xl font-semibold">
          MILLCO
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-10 text-sm text-gray-700">
          <Link href="/products" className="hover:text-black">Products</Link>
          <Link href="/subscriptions" className="hover:text-black">Subscriptions</Link>
          <Link href="/quality" className="hover:text-black">Quality Promise</Link>
          <Link href="/about" className="hover:text-black">About</Link>
          <Link href="/contact" className="hover:text-black">Contact</Link>
        </nav>
        {/* CTA */}
        <a
          href="https://wa.me/971502923935"
          className="px-6 py-3 bg-green-900 text-white rounded-xl text-sm"
        >
          WhatsApp Order
        </a>

      </div>
    </header>
  );
}
