import React from "react";
import Link from "next/link";
import { CompaniesList } from "@/data/companies";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const orderedSlugs = ["tivora", "nazmi-boutique", "spice-cora", "lutrix", "kshopify"];

const tagMap: Record<string, string> = {
  tivora: "Manufacturing & Consumer Electronics",
  "nazmi-boutique": "Fashion & Retail",
  "spice-cora": "FMCG & Food Products",
  lutrix: "Digital & Enterprise Systems",
  kshopify: "Commerce & E-commerce Infrastructure",
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const Companies = () => {
  const companies = orderedSlugs
    .map((slug) => CompaniesList.find((company) => company.slug === slug))
    .filter(Boolean);

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-b from-[#f7f8fa] via-white to-white"
      id="companies"
    >
      <motion.div
        className="absolute inset-0"
        aria-hidden="true"
        style={{
          background: "linear-gradient(135deg, #f8f9fb, #eef1f5, #f8f9fb)",
          backgroundSize: "200% 200%",
        }}
        animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }}
        transition={{ duration: 20, ease: "linear", repeat: Infinity }}
      />
      <div
        className="absolute inset-0 opacity-[0.03]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, rgba(0,0,0,0.35) 0px, rgba(0,0,0,0.35) 1px, transparent 1px, transparent 12px)",
        }}
      />
      <motion.div
        className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#c62828]/10 blur-3xl"
        aria-hidden="true"
        animate={{ y: [0, 24, 0], x: [0, 12, 0] }}
        transition={{ duration: 26, ease: "easeInOut", repeat: Infinity }}
      />
      <motion.div
        className="absolute top-16 -right-24 h-80 w-80 rounded-full bg-[#9aa3b2]/12 blur-3xl"
        aria-hidden="true"
        animate={{ y: [0, -18, 0], x: [0, -10, 0] }}
        transition={{ duration: 28, ease: "easeInOut", repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-0 left-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-[#6b7c93]/8 blur-3xl"
        aria-hidden="true"
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 30, ease: "easeInOut", repeat: Infinity }}
      />

      <div className="relative max-w-6xl mx-auto px-6 py-24">
        <div className="rounded-3xl border border-border/70 bg-white/80 px-6 py-10 shadow-[0_25px_60px_rgba(20,24,32,0.08)] backdrop-blur">
          <div className="max-w-3xl">
            <div className="section-title mb-4">OPERATING COMPANIES</div>
            <h2 className="text-4xl md:text-5xl font-display text-[#1c1f26]">
              Companies Driving the Karat Group Ecosystem
            </h2>
            <p className="mt-4 text-base md:text-lg text-[#1c1f26]/80 max-w-2xl">
              Karat Group International operates diversified business divisions across manufacturing, retail, FMCG,
              technology, and digital commerce, unified by structured governance, shared infrastructure, and scalable
              execution systems.
            </p>
          </div>

          <div className="mt-10">
            <motion.div
              className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.3 }}
              transition={{ staggerChildren: 0.1 }}
            >
              {companies.map((company) => {
                if (!company) return null;
                const isExternal = Boolean(company.href);
                const href = company.href ?? `/companies/${company.slug}`;
                const tag = tagMap[company.slug] ?? "Operating Division";
                const card = (
                  <div className="group relative overflow-hidden rounded-2xl border border-border bg-white p-6 shadow-card transition duration-300 hover:-translate-y-2 hover:shadow-lift hover:ring-1 hover:ring-[#c62828]/15">
                    <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-r from-[#c62828]/10 via-[#f5f1ef] to-[#9aa3b2]/10" />
                    <div className="relative flex items-center gap-4">
                      <div className="h-16 w-16 rounded-2xl bg-white border border-border shadow-md flex items-center justify-center overflow-hidden transition group-hover:scale-[1.03]">
                        <img
                          src={company.logo}
                          alt={company.name}
                          className="h-12 w-12 rounded-full object-cover"
                        />
                      </div>
                      <div>
                        <div className="text-lg font-semibold text-[#1c1f26]">{company.name}</div>
                        <div className="mt-1 text-xs uppercase tracking-[0.22em] text-[#1c1f26]/55">
                          {company.slug.replace(/-/g, " ")}
                        </div>
                      </div>
                    </div>
                    <div className="relative mt-5 inline-flex rounded-full border border-[#c62828]/25 bg-[#c62828]/10 px-3 py-1 text-xs font-semibold text-[#c62828]">
                      {tag}
                    </div>
                    <p className="mt-4 text-sm text-[#1c1f26]/70 leading-relaxed min-h-[72px]">
                      {company.description}
                    </p>
                    <div className="mt-5 pt-4 border-t border-border/80 flex items-center justify-between">
                      <div className="text-xs uppercase tracking-[0.2em] text-[#1c1f26]/55">
                        {isExternal ? "Website" : "Profile"}
                      </div>
                      <div className="inline-flex items-center gap-1 text-sm font-semibold text-[#1c1f26] transition group-hover:translate-x-0.5">
                        {isExternal ? "Visit site" : "View profile"}
                        <ArrowUpRight className="h-4 w-4" />
                      </div>
                    </div>
                  </div>
                );

                return (
                  <motion.div key={company.slug} variants={cardVariants} transition={{ duration: 0.6 }}>
                    {isExternal ? (
                      <a href={href} target="_blank" rel="noopener noreferrer" className="group block">
                        {card}
                      </a>
                    ) : (
                      <Link href={href} className="group block">
                        {card}
                      </Link>
                    )}
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Companies;

