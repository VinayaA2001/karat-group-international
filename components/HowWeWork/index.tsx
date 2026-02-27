import React from "react";
import Link from "next/link";
import { WorkProcessList } from "@/data/workprocess";
import { motion } from "framer-motion";

const HowWeWork = () => {
  return (
    <section className="relative overflow-hidden" id="how-we-work">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/images/slide1.webp')" }} />
      <div className="absolute inset-0 bg-gradient-to-br from-white/88 via-white/82 to-white/76" />
      <div className="relative max-w-6xl mx-auto px-6 pt-10 pb-20 grid lg:grid-cols-[1.05fr,1.3fr] gap-12">
        <div>
          <div className="section-title mb-4">OUR OPERATING MODEL</div>
          <h2 className="text-3xl md:text-4xl font-display text-ink">
            Structured Execution. Measurable Outcomes.
          </h2>
          <p className="mt-4 text-ink/80 text-sm md:text-base leading-relaxed">
            A disciplined framework with clear milestones, metrics, and accountability.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="button-primary">
              Initiate Strategic Engagement
            </Link>
          </div>
        </div>

        <div className="space-y-6">
          {WorkProcessList.map((step, index) => (
            <motion.div
              key={step.title}
              className="flex gap-4"
              initial={{ opacity: 0, y: 70, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.38 }}
              transition={{ duration: 0.75, ease: "easeOut", delay: index * 0.12 }}
            >
              <div className="flex flex-col items-center">
                <div className="h-10 w-10 rounded-full bg-ink text-white flex items-center justify-center text-sm font-semibold">
                  {String(index + 1).padStart(2, "0")}
                </div>
                {index < WorkProcessList.length - 1 ? (
                  <div className="w-px flex-1 bg-border mt-2" />
                ) : null}
              </div>
              <div className="flex-1 rounded-2xl border border-border bg-sand/70 p-5 shadow-card">
                <div className="text-lg font-semibold text-ink">{step.title}</div>
                <p className="mt-2 text-text-secondary text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowWeWork;




