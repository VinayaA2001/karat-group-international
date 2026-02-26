import React from "react";
import Link from "next/link";
import { CompaniesList } from "@/data/companies";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const companyGroups = [
  {
    key: "core",
    title: "Core Companies",
    description: "Primary operating companies responsible for delivery, technology, and scale.",
  },
  {
    key: "ventures",
    title: "Ventures & Brands",
    description: "Growth ventures and consumer brands built for long-term market expansion.",
  },
] as const;

const statusClassMap: Record<string, string> = {
  Live: "bg-red-50 text-red-700 border-red-200",
  Flagship: "bg-zinc-100 text-zinc-700 border-zinc-300",
  Growing: "bg-red-100 text-red-800 border-red-300",
};

const Companies = () => {
  return (
    <section className="bg-gradient-to-b from-[#f4f4f5] via-white to-[#fafafa]" id="companies">
      <div className="max-w-6xl mx-auto px-6 py-28">
        <div className="max-w-3xl">
          <div className="section-title mb-4">OUR COMPANIES</div>
          <h2 className="text-[2.1rem] md:text-[2.6rem] font-display text-ink leading-[1.18] max-w-[13ch]">
              Our Portfolio
          </h2>
          <p className="mt-4 text-lg text-text-secondary max-w-2xl">
            Building scalable companies across technology, commerce, and lifestyle.
          </p>
        </div>

        <div className="mt-10 space-y-10">
          {companyGroups.map((group) => {
            const items = CompaniesList.filter((company) => company.category === group.key);
            if (!items.length) return null;

            return (
              <div key={group.key}>
                <div className="mb-4">
                  <div className="text-sm font-semibold text-ink">{group.title}</div>
                  <div className="text-sm text-text-secondary mt-1">{group.description}</div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((company, index) => {
                    const isExternal = Boolean(company.href);
                    const href = company.href ?? `/companies/${company.slug}`;
                    const statusClass = statusClassMap[company.status ?? "Growing"] ?? statusClassMap.Growing;
                    const cardContent = (
                      <>
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-4">
                            <div className="h-14 w-14 rounded-full bg-white border border-border shadow-card flex items-center justify-center overflow-hidden">
                              <img
                                src={company.logo}
                                alt={company.name}
                                className="h-10 w-10 rounded-full object-cover"
                              />
                            </div>
                            <div>
                              <div className="text-lg font-semibold text-ink group-hover:text-accent transition">
                                {company.name}
                              </div>
                              <div className="text-xs uppercase tracking-[0.22em] text-text-secondary mt-1">
                                {company.slug.replace(/-/g, " ")}
                              </div>
                            </div>
                          </div>
                          <div
                            className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap ${statusClass}`}
                          >
                            {company.status}
                          </div>
                        </div>

                        <p className="mt-4 text-sm text-text-secondary leading-relaxed min-h-[64px]">
                          {company.description}
                        </p>

                        <div className="mt-5 pt-4 border-t border-border/80 flex items-center justify-between">
                          <div className="text-xs uppercase tracking-[0.2em] text-text-secondary">
                            {isExternal ? "Website" : "Profile"}
                          </div>
                          <div className="inline-flex items-center gap-1 text-sm font-semibold text-ink">
                            {isExternal ? "Visit site" : "View profile"}
                            <ArrowUpRight className="h-4 w-4" />
                          </div>
                        </div>
                      </>
                    );

                    if (isExternal) {
                      return (
                        <motion.a
                          key={company.slug}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group rounded-3xl border border-border bg-white p-6 shadow-card hover:shadow-lift hover:-translate-y-1 transition cursor-pointer"
                          initial={{ opacity: 0, y: 70, scale: 0.98 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: false, amount: 0.38 }}
                          transition={{ duration: 0.75, ease: "easeOut", delay: index * 0.12 }}
                        >
                          {cardContent}
                        </motion.a>
                      );
                    }

                    return (
                      <motion.div
                        key={company.slug}
                        initial={{ opacity: 0, y: 70, scale: 0.98 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.38 }}
                        transition={{ duration: 0.75, ease: "easeOut", delay: index * 0.12 }}
                      >
                        <Link
                          href={href}
                          className="group block rounded-3xl border border-border bg-white p-6 shadow-card hover:shadow-lift hover:-translate-y-1 transition cursor-pointer"
                        >
                          {cardContent}
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Companies;
