"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Amit Sharma",
    role: "Founder, SaaSCore",
    feedback:
      "Enclecta Ventures transformed our idea into a scalable product. Their technical clarity and execution speed were exceptional.",
    highlight: true,
  },
  {
    name: "Neha Kulkarni",
    role: "Marketing Head, Growthify",
    feedback:
      "The team delivered a clean, high-conversion website that significantly improved our lead quality.",
  },
  {
    name: "Rahul Mehta",
    role: "CTO, FinEdge",
    feedback:
      "Strong engineering practices, transparent communication, and a clear understanding of scalable systems.",
  },
  {
    name: "Sneha Iyer",
    role: "Co-Founder, BrandNest",
    feedback:
      "From design to deployment, the process was smooth and highly professional.",
  },
];

const Testimonials = () => {
  const featured = testimonials.find((t) => t.highlight);
  const others = testimonials.filter((t) => !t.highlight);

  return (
    <section className="py-28 bg-gray-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-sm font-semibold tracking-wide text-blue-600 uppercase mb-4"
          >
            Testimonials
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            Trusted by Growing Businesses
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-lg text-gray-600"
          >
            What our clients say about working with Enclecta Ventures.
          </motion.p>
        </div>

        {/* Featured Testimonial */}
        {featured && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative max-w-4xl mx-auto mb-20"
          >
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-600 to-purple-600 blur-xl opacity-20" />
            <div className="relative bg-white rounded-3xl border border-gray-200 p-10 shadow-xl">
              <Quote className="w-10 h-10 text-blue-600 mb-6" />

              <p className="text-xl md:text-2xl font-medium text-gray-900 leading-relaxed mb-8">
                “{featured.feedback}”
              </p>

              <div>
                <div className="font-semibold text-gray-900">
                  {featured.name}
                </div>
                <div className="text-gray-600 text-sm">{featured.role}</div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Supporting Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {others.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow"
            >
              <Quote className="w-6 h-6 text-blue-600 mb-4" />
              <p className="text-gray-700 leading-relaxed mb-6">
                “{item.feedback}”
              </p>
              <div>
                <div className="font-semibold text-gray-900">{item.name}</div>
                <div className="text-sm text-gray-600">{item.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
