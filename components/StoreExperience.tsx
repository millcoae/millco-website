"use client";

import { motion } from "framer-motion";

export default function StoreExperience() {
  return (
    <section className="bg-[#0f1f17] text-white py-40">
      <div className="max-w-6xl mx-auto px-6 text-center">

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-5xl mb-12"
        >
          The Millco Store Experience
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto mb-20"
        >
          Millco stores are designed to remove uncertainty from food purchasing.
          Customers are invited to see, understand, and trust what they consume.
        </motion.p>

        <div className="grid md:grid-cols-3 gap-12 text-left">

          {[
            {
              title: "Live Cold-Pressing",
              desc: "Oils are pressed in-store, allowing customers to witness the process and understand the source of their food.",
            },
            {
              title: "Taste Before Purchase",
              desc: "Select products are available for tasting, ensuring confidence before commitment.",
            },
            {
              title: "Knowledge-Led Service",
              desc: "Our team focuses on education and guidance rather than selling — helping customers make informed decisions.",
            },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              viewport={{ once: true }}
              className="p-10 rounded-3xl bg-white/5 backdrop-blur transition-all duration-500 hover:-translate-y-2 hover:bg-white/10 hover:shadow-2xl"
            >
              <h3 className="text-xl mb-4">{item.title}</h3>
              <p className="text-gray-300 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}
