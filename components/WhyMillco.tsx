"use client";

import { motion } from "framer-motion";

const items = [
  {
    title: "Cold-Pressed In-House",
    desc: "All oils are pressed fresh in controlled small batches using traditional cold-press methods to preserve nutrition and aroma.",
    icon: "🛢️",
  },
  {
    title: "Export-Grade Sourcing",
    desc: "Every spice, nut, and raw material is selected to meet international export-quality standards.",
    icon: "🌍",
  },
  {
    title: "Founder Selected",
    desc: "Key ingredients are personally sourced and approved from trusted farms and suppliers across India.",
    icon: "✔️",
  },
  {
    title: "No Compromise Policy",
    desc: "No additives, no blending, no shortcuts. If it fails our standard, it never reaches our shelves.",
    icon: "🛡️",
  },
];

export default function WhyMillco() {
  return (
    <section className="bg-white py-36">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-5xl mb-20 text-center"
        >
          Why Choose Millco
        </motion.h2>

        <div className="grid md:grid-cols-4 gap-10">
          {items.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-[#faf9f6] rounded-3xl p-10 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="text-4xl mb-6">{item.icon}</div>
              <h3 className="text-xl mb-4">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
