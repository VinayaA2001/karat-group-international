import React from "react";
import { AboutData } from "@/data/about";
import { MdShield } from "react-icons/md";
import { BsPersonHeart } from "react-icons/bs";
import { FaHandHoldingHeart } from "react-icons/fa";
import Link from "next/link";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section className="relative overflow-hidden" id="about">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/images/mission.webp')" }} />
      <div className="absolute inset-0 bg-gradient-to-br from-white/88 via-white/82 to-white/76" />
      <div className="absolute -top-20 -left-10 h-64 w-64 rounded-full bg-accent/8 blur-3xl" />
      <div className="absolute -bottom-24 -right-10 h-72 w-72 rounded-full bg-accent-2/8 blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-6 py-24">
        <div className="grid gap-10 lg:grid-cols-[1.15fr,0.85fr] items-start">
          <div className="rounded-3xl border border-border bg-white/85 backdrop-blur p-7 md:p-9 shadow-card">
            <div className="section-title mb-4">ABOUT</div>
            <motion.h2
              className="text-4xl md:text-5xl font-display text-ink leading-tight"
              initial={{ opacity: 0, y: 70, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.38 }}
              transition={{ duration: 0.75, ease: "easeOut", delay: 0.06 }}
            >
              Strategic Partnership. Disciplined Delivery.
            </motion.h2>
            <p className="mt-5 text-text-secondary leading-relaxed text-lg">{AboutData.about}</p>
            <p className="mt-3 text-text-secondary leading-relaxed">
              We partner with organizations across sectors to align strategy, execution, and
              long-term business performance.
            </p>

            <div className="mt-7 grid grid-cols-3 gap-3">
              <div className="rounded-2xl border border-border bg-sand/50 p-4">
                <div className="text-2xl font-semibold text-ink leading-none">7+</div>
                <div className="mt-1 text-sm text-text-secondary">Industries</div>
              </div>
              <div className="rounded-2xl border border-border bg-sand/50 p-4">
                <div className="text-2xl font-semibold text-ink leading-none">20+</div>
                <div className="mt-1 text-sm text-text-secondary">Projects</div>
              </div>
              <div className="rounded-2xl border border-border bg-sand/50 p-4">
                <div className="text-2xl font-semibold text-ink leading-none">4-8</div>
                <div className="mt-1 text-sm text-text-secondary">Weeks avg</div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/contact" className="button-primary">
                Schedule a consultation
              </Link>
              <Link href="/services" className="button-ghost">
                View services
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-3xl border border-border bg-white/90 p-6 shadow-card">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-10 w-10 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center">
                  <MdShield className="text-accent" />
                </div>
                <div className="text-lg font-semibold text-ink">Vision</div>
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">{AboutData.vision}</p>
            </div>

            <div className="rounded-3xl border border-border bg-white/90 p-6 shadow-card">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-10 w-10 rounded-full bg-accent-2/10 border border-accent-2/20 flex items-center justify-center">
                  <BsPersonHeart className="text-accent-2" />
                </div>
                <div className="text-lg font-semibold text-ink">Mission</div>
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">{AboutData.mission}</p>
            </div>

            <div className="rounded-3xl border border-border bg-white/90 p-6 shadow-card">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-10 w-10 rounded-full bg-ink/10 border border-ink/20 flex items-center justify-center">
                  <FaHandHoldingHeart className="text-ink" />
                </div>
                <div className="text-lg font-semibold text-ink">Values</div>
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">{AboutData.values.desc}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {AboutData.values.sections.map((value) => (
                  <span key={value.title} className="chip">
                    {value.title}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
