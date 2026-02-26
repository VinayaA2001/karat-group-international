import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/images/pic1.webp')" }} />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/84 via-ink/68 to-ink/48" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/52 via-transparent to-ink/76" />
      <div className="absolute -top-24 right-0 h-80 w-80 rounded-full bg-accent/15 blur-3xl" />
      <div className="absolute -bottom-32 left-0 h-80 w-80 rounded-full bg-accent-2/15 blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-6 pt-32 pb-32">
        <div className="max-w-3xl">
          <motion.p
            className="section-title mb-5 text-white/85"
            initial={{ opacity: 0, y: 70, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.38 }}
            transition={{ duration: 0.75, ease: "easeOut", delay: 0.04 }}
          >
            THE K GROUP
          </motion.p>
          <motion.h1
            className="text-5xl md:text-6xl font-display text-white leading-[1.05] max-w-[11ch]"
            initial={{ opacity: 0, y: 70, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.38 }}
            transition={{ duration: 0.75, ease: "easeOut", delay: 0.12 }}
          >
              We Build Companies That Scale.
          </motion.h1>
          <motion.p
            className="mt-7 text-lg text-white/90 leading-relaxed max-w-[56ch]"
            initial={{ opacity: 0, y: 70, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.38 }}
            transition={{ duration: 0.75, ease: "easeOut", delay: 0.2 }}
          >
            We combine strategy, execution, and business clarity to help ambitious brands
            scale with confidence.
          </motion.p>
          <motion.div
            className="mt-11 flex flex-wrap gap-3 items-center"
            initial={{ opacity: 0, y: 70, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.38 }}
            transition={{ duration: 0.75, ease: "easeOut", delay: 0.28 }}
          >
            <Link href="/contact" className="button-primary">
              Work With Us
            </Link>
            <Link href="/#companies" className="button-ghost">
              View Our Companies
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
