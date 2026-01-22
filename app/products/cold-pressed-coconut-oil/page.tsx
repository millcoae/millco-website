"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function ProductDetail() {
  return (
    <main className="bg-white">

      {/* HERO */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">

          {/* IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative h-[520px] rounded-3xl overflow-hidden"
          >
            <Image
              src="/images/oil.png"
              alt="Cold Pressed Coconut Oil"
              fill
              className="object-cover"
            />
          </motion.div>

          {/* CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl mb-6">
              Cold-Pressed Coconut Oil
            </h1>

            <p className="text-gray-600 text-lg leading-relaxed mb-10">
              Millco Cold-Pressed Coconut Oil is produced in small batches
              using traditional extraction methods to preserve natural aroma,
              nutrition, and purity.
            </p>

            <div className="space-y-4 text-sm text-gray-700 mb-10">
              <p>• Freshly pressed in-store</p>
              <p>• No heat processing</p>
              <p>• No additives or blending</p>
              <p>• Suitable for daily cooking & raw consumption</p>
            </div>

            <div className="flex gap-4">
              <a
                href="https://wa.me/971XXXXXXXXX"
                className="px-8 py-4 bg-green-900 text-white rounded-xl"
              >
                Order via WhatsApp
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

      {/* SPECIFICATIONS */}
      <section className="bg-[#faf9f6] py-32">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-4xl mb-16 text-center">
            Product Specifications
          </h2>

          <div className="grid md:grid-cols-2 gap-12 text-gray-700">
            <div>
              <p className="font-medium mb-2">Source</p>
              <p>Hand-selected coconuts from trusted farms in India</p>
            </div>

            <div>
              <p className="font-medium mb-2">Extraction Method</p>
              <p>Traditional cold-press (no heat)</p>
            </div>

            <div>
              <p className="font-medium mb-2">Batch Size</p>
              <p>Small batches for freshness</p>
            </div>

            <div>
              <p className="font-medium mb-2">Shelf Life</p>
              <p>12 months from pressing date</p>
            </div>

            <div>
              <p className="font-medium mb-2">Storage</p>
              <p>Store in a cool, dry place away from sunlight</p>
            </div>

            <div>
              <p className="font-medium mb-2">Usage</p>
              <p>Cooking, frying, baking, and raw consumption</p>
            </div>
          </div>
        </div>
      </section>

      {/* QUALITY NOTE */}
      <section className="py-32">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl mb-8">
            Millco Quality Note
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            This product is pressed fresh and may vary slightly in aroma
            and appearance from batch to batch. Such variation is a sign
            of authenticity, not processing.
          </p>
        </div>
      </section>

    </main>
  );
}
