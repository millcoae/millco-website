"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center">
      <Image
        src="/images/hero.png"
        alt="Millco Hero"
        fill
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-white">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-6xl md:text-7xl mb-8"
        >
          Premium Food.
          <br />
          No Compromise.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-lg max-w-2xl mb-10"
        >
          Cold-pressed oils, export-grade spices, and natural foods
          curated for families who demand the best.
        </motion.p>

        <div className="flex gap-4">
  <a
    href="/products"
    className="px-8 py-4 bg-white text-black rounded-xl inline-block"
  >
    Shop Products
  </a>

  <a
    href="/subscriptions"
    className="px-8 py-4 border border-white text-white rounded-xl inline-block"
  >
    Subscribe Monthly
  </a>
</div>

      </div>
    </section>
  );
}
