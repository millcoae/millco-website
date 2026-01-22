"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const products = [
  {
    title: "Cold-Pressed Coconut Oil",
    desc: "Freshly pressed in small batches using traditional cold-press methods.",
    image: "/images/oil.png",
    link: "/products/cold-pressed-coconut-oil",
  },
  {
    title: "Export-Grade Spices",
    desc: "Hand-selected spices meeting international export standards.",
    image: "/images/spices.png",
    link: "/products/export-grade-spices",
  },
  {
    title: "Natural Nut Pastes",
    desc: "Pure peanut, almond, and hazelnut pastes with no additives.",
    image: "/images/nuts.png",
    link: "/products/natural-nut-pastes",
  },
  {
    title: "Premium Rice Selection",
    desc: "Carefully chosen rice varieties for consistency and purity.",
    image: "/images/rice.png",
    link: "/products/premium-rice",
  },
];

export default function ProductsPage() {
  return (
    <main className="bg-white">

      {/* HERO */}
      <section className="py-32 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-5xl mb-6">Our Products</h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            A carefully curated range of export-grade food products,
            selected to meet the highest standards of quality and trust.
          </p>
        </div>
      </section>

      {/* PRODUCT GRID */}
      <section className="bg-[#faf9f6] py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12">

            {products.map((p, index) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <Link
                  href={p.link}
                  className="block bg-white rounded-3xl overflow-hidden shadow-md transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
                >
                  <div className="relative h-64">
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="p-8">
                    <h3 className="text-xl mb-3">{p.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}

          </div>
        </div>
      </section>

    </main>
  );
}
