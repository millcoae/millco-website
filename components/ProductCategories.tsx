"use client";

import Image from "next/image";
import Link from "next/link";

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
    desc: "100% peanut, almond & hazelnut pastes. No sugar. No additives.",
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

export default function ProductCategories() {
  return (
    <section className="bg-[#faf9f6] py-32">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-5xl mb-20 text-center">
          Our Products
        </h2>

        <div className="grid md:grid-cols-4 gap-10">
          {products.map((p) => (
            <Link
              key={p.title}
              href={p.link}
              className="group bg-white rounded-3xl overflow-hidden shadow-md transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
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
                <h3 className="text-xl mb-3">
                  {p.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {p.desc}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
