"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function ProductDetail() {
  return (
    <main className="bg-white">

      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative h-[520px] rounded-3xl overflow-hidden"
          >
            <Image
              src="/images/spices.png"
              alt="Export Grade Spices"
              fill
              className="object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl mb-6">
              Export-Grade Spices
            </h1>

            <p className="text-gray-600 text-lg leading-relaxed mb-10">
              Millco spices are hand-selected from trusted farms and processors
              in India, meeting strict export-quality benchmarks for aroma,
              purity, and consistency.
            </p>

            <div className="space-y-4 text-sm text-gray-700 mb-10">
              <p>• Single-origin sourcing</p>
              <p>• Export-quality grading</p>
              <p>• No artificial coloring or additives</p>
              <p>• Carefully packed for freshness</p>
            </div>

            <div className="flex gap-4">
              <a
                href="https://wa.me/971XXXXXXXXX"
                className="px-8 py-4 bg-green-900 text-white rounded-xl"
              >
                Enquire via WhatsApp
              </a>

              <a
                href="/subscriptions"
                className="px-8 py-4 border border-green-900 rounded-xl"
              >
                Monthly Subscription
              </a>
            </div>
          </motion.div>

        </div>
      </section>

      <section className="bg-[#faf9f6] py-32">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-4xl mb-16 text-center">
            Product Specifications
          </h2>

          <div className="grid md:grid-cols-2 gap-12 text-gray-700">
            <div><p className="font-medium mb-2">Origin</p><p>India</p></div>
            <div><p className="font-medium mb-2">Quality Grade</p><p>Export Grade</p></div>
            <div><p className="font-medium mb-2">Processing</p><p>Minimal, non-irradiated</p></div>
            <div><p className="font-medium mb-2">Shelf Life</p><p>12–18 months</p></div>
            <div><p className="font-medium mb-2">Packaging</p><p>Airtight, food-safe packs</p></div>
            <div><p className="font-medium mb-2">Usage</p><p>Daily cooking & seasoning</p></div>
          </div>
        </div>
      </section>

    </main>
  );
}
