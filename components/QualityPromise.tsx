"use client";

import { motion } from "framer-motion";

export default function QualityPromise() {
  return (
    <section className="bg-white py-40">
      <div className="max-w-5xl mx-auto px-6 text-center">

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-5xl mb-12"
        >
          The Millco Quality Promise
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto mb-20"
        >
          Millco operates on a simple principle — if we would not confidently
          serve a product to our own family, it does not belong on our shelves.
        </motion.p>

        <div className="grid md:grid-cols-3 gap-12 text-left">

          {[
            {
              title: "Export-Grade Standards",
              desc: "Every product is evaluated against international export-quality benchmarks for purity, consistency, and safety.",
            },
            {
              title: "Small-Batch Processing",
              desc: "Oils and select products are processed in limited batches to preserve freshness, nutrition, and natural character.",
            },
            {
              title: "Complete Transparency",
              desc: "We believe trust is built through visibility — from sourcing and processing to final delivery.",
            },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              viewport={{ once: true }}
              className="p-10 rounded-3xl bg-[#faf9f6] transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
            >
              <h3 className="text-xl mb-4">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}
