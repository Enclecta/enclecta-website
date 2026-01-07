"use client";

import { motion } from "framer-motion";
import { Search, PenTool, Code2, Rocket, TrendingUp } from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Discovery & Strategy",
    description:
      "We understand your business goals, users, and technical landscape to define a clear execution roadmap.",
    icon: Search,
  },
  {
    step: "02",
    title: "Design & Experience",
    description:
      "User-centric design and scalable architecture tailored to long-term growth.",
    icon: PenTool,
  },
  {
    step: "03",
    title: "Development & Engineering",
    description:
      "Secure, high-performance development using modern frameworks and best practices.",
    icon: Code2,
  },
  {
    step: "04",
    title: "Launch & Optimization",
    description:
      "Testing, deployment, and optimization to ensure reliability and speed.",
    icon: Rocket,
  },
  {
    step: "05",
    title: "Scale & Growth",
    description:
      "Continuous improvements, analytics, and enhancements for sustained growth.",
    icon: TrendingUp,
  },
];

const Process = () => {
  return (
    <section className="py-28 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-24">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-sm font-semibold tracking-wide text-blue-600 uppercase mb-4"
          >
            Our Process
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            A Clear Road from Idea to Scale
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-lg text-gray-600"
          >
            Each step is structured to reduce risk, increase clarity, and
            deliver measurable results.
          </motion.p>
        </div>

        {/* Timeline Grid */}
        <div className="relative">
          {/* Center Road Line */}
          <div className="absolute left-1/2 top-0 h-full w-[4px] bg-gray-200 -translate-x-1/2 hidden md:block rounded-full" />

          <div className="space-y-24">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.08 }}
                  className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-6"
                >
                  {/* Left Content */}
                  <div className={`${isLeft ? "block" : "hidden md:block"}`}>
                    {isLeft && (
                      <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow text-right">
                        <span className="text-sm font-semibold text-blue-600">
                          Step {step.step}
                        </span>
                        <h3 className="text-2xl font-semibold text-gray-900 mt-2 mb-4">
                          {step.title}
                        </h3>
                        <p className="text-gray-600">{step.description}</p>
                      </div>
                    )}
                  </div>

                  {/* Center Icon (LOCKED TO ROAD) */}
                  <div className="flex justify-center">
                    <div className="relative">
                      <div className="absolute inset-0 rounded-full bg-blue-600/30 blur-lg" />
                      <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-white shadow-xl">
                        <Icon className="h-7 w-7" />
                      </div>
                    </div>
                  </div>

                  {/* Right Content */}
                  <div className={`${!isLeft ? "block" : "hidden md:block"}`}>
                    {!isLeft && (
                      <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow text-left">
                        <span className="text-sm font-semibold text-blue-600">
                          Step {step.step}
                        </span>
                        <h3 className="text-2xl font-semibold text-gray-900 mt-2 mb-4">
                          {step.title}
                        </h3>
                        <p className="text-gray-600">{step.description}</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
