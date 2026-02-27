import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Factory, Globe2, Network, LineChart } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/images/pic1.webp')" }} />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/92 via-ink/78 to-ink/58" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/62 via-ink/18 to-ink/82" />
      <div className="absolute inset-0 bg-ink/40" />
      <div className="absolute -top-24 right-0 h-80 w-80 rounded-full bg-accent/15 blur-3xl" />
      <div className="absolute -bottom-32 left-0 h-80 w-80 rounded-full bg-accent-2/15 blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-3 sm:px-5 pt-2 pb-2 sm:pt-4 sm:pb-4">
        <div className="max-w-[13rem] sm:max-w-xs">
          <div className="hero-text-panel">
            <motion.div
              className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[7px] sm:text-[8px] font-semibold tracking-[0.3em] text-white/85 hero-text-shadow"
              initial={{ opacity: 0, y: 40, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.38 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.04 }}
            >
              THE KARAT GROUP INTERNATIONAL
            </motion.div>

            <motion.h1
              className="mt-2 text-xs sm:text-base md:text-lg lg:text-xl font-display text-white leading-tight hero-text-shadow"
              initial={{ opacity: 0, y: 50, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.38 }}
              transition={{ duration: 0.75, ease: "easeOut", delay: 0.12 }}
            >
              Integrated Industrial & Technology Group
            </motion.h1>

            <motion.p
              className="mt-1 text-[9px] sm:text-[10px] text-white/90 leading-relaxed hero-text-shadow"
              initial={{ opacity: 0, y: 50, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.38 }}
              transition={{ duration: 0.75, ease: "easeOut", delay: 0.2 }}
            >
              Operating across manufacturing, electronics, digital infrastructure, and cross-border supply chain systems.
              We build scalable enterprises through disciplined execution, operational control, and global ambition.
            </motion.p>

            <motion.div
              className="mt-2 flex flex-wrap gap-1"
              initial={{ opacity: 0, y: 50, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.38 }}
              transition={{ duration: 0.75, ease: "easeOut", delay: 0.28 }}
            >
              <Link href="/companies" className="button-ghost text-xs sm:text-sm px-2 py-0.5">
                Explore Our Verticals
              </Link>
              <Link href="/contact" className="button-primary text-xs sm:text-sm px-2 py-0.5">
                Start a Strategic Discussion
              </Link>
            </motion.div>

            <motion.div
              className="mt-4 hidden sm:block overflow-hidden rounded-2xl border border-white/10 bg-ink/55 backdrop-blur"
              initial={{ opacity: 0, y: 50, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.38 }}
              transition={{ duration: 0.75, ease: "easeOut", delay: 0.36 }}
            >
              <div className="grid grid-cols-2 md:grid-cols-4">
                {[
                  { label: "Multi-Vertical Enterprise", icon: Factory },
                  { label: "Global Execution Model", icon: Globe2 },
                  { label: "Integrated Supply Chain", icon: Network },
                  { label: "Scalable Growth Systems", icon: LineChart },
                ].map((item, index) => {
                  const Icon = item.icon;
                  const baseClass =
                    "flex flex-col items-center justify-center gap-2 px-4 py-6 text-center text-white/85 hero-text-shadow";
                  const borderClass =
                    index % 2 === 1 ? "border-l border-white/10 md:border-l" : "md:border-l";
                  return (
                    <div
                      key={item.label}
                      className={`${baseClass} ${borderClass} md:first:border-l-0`}
                    >
                      <Icon className="h-7 w-7 text-white/90" />
                      <div className="text-sm leading-tight">{item.label}</div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;




