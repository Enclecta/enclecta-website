"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Palette,
  Share2,
  TrendingUp,
  Brain,
  Database,
} from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Code2,
      title: "Web Development",
      description:
        "Robust, scalable applications built with modern frameworks and best practices.",
      features: ["Next.js & React", "Backend APIs", "Performance & Security"],
      gradient: "from-blue-600 to-cyan-600",
    },
    {
      icon: Palette,
      title: "Web & Graphic Design",
      description:
        "Clean, intuitive, and conversion-focused designs that elevate your brand.",
      features: ["UI/UX Strategy", "Brand Systems", "Design Consistency"],
      gradient: "from-purple-600 to-pink-600",
    },
    {
      icon: Share2,
      title: "Social Media Management",
      description:
        "Strategic content and platform management to grow visibility and engagement.",
      features: ["Content Planning", "Audience Growth", "Performance Insights"],
      gradient: "from-emerald-600 to-green-600",
    },
    {
      icon: Brain,
      title: "AI-Powered SEO",
      description:
        "Search optimization driven by AI insights and data-backed strategies.",
      features: ["Technical SEO", "AI Content Analysis", "Ranking Growth"],
      gradient: "from-orange-600 to-red-600",
    },
    {
      icon: TrendingUp,
      title: "Digital Marketing",
      description:
        "Performance marketing designed to drive qualified traffic and conversions.",
      features: ["Paid Campaigns", "Lead Funnels", "Conversion Optimization"],
      gradient: "from-indigo-600 to-blue-600",
    },
    {
      icon: Database,
      title: "Digital Transformation",
      description:
        "End-to-end modernization of systems, workflows, and digital strategy.",
      features: ["Automation", "Cloud Adoption", "Process Optimization"],
      gradient: "from-violet-600 to-purple-600",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block mb-4 text-sm font-semibold tracking-wide text-blue-600 uppercase"
          >
            Our Services
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            Solutions Designed for Growth
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-lg text-gray-600"
          >
            We partner with businesses to deliver reliable, scalable, and
            future-ready digital solutions.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group rounded-2xl border border-gray-200 bg-white p-8 hover:shadow-xl transition-all"
              >
                {/* Icon */}
                <div
                  className={`mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-r ${service.gradient}`}
                >
                  <Icon className="h-7 w-7 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {service.title}
                </h3>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-3 mb-8">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center text-gray-700 text-sm"
                    >
                      <span
                        className={`mr-3 h-2 w-2 rounded-full bg-gradient-to-r ${service.gradient}`}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors">
                  Learn More
                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
