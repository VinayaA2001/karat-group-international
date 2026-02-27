import React from "react";
import Link from "next/link";
import { ServicesList } from "@/data/services";
import { ArrowLeft, ArrowRight } from "lucide-react";

const Services = () => {
  return (
    <section className="services-section bg-gradient-to-b from-white via-background/40 to-white" id="services">
      <div className="max-w-6xl mx-auto px-6 py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="section-title mb-4">OUR CAPABILITIES</div>
            <h2 className="text-4xl md:text-5xl font-display text-ink">
              Integrated Enterprise Capabilities.
            </h2>
            <p className="mt-4 text-text-secondary max-w-xl">
              We operate across manufacturing, technology, supply chain systems, and strategic infrastructure - building
              scalable business ecosystems with disciplined execution and measurable performance.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="hidden lg:inline-flex items-center justify-center h-11 w-11 rounded-full border border-border bg-white text-ink/40 transition shadow-sm cursor-not-allowed"
              aria-label="Scroll services left"
              disabled
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              className="hidden lg:inline-flex items-center justify-center h-11 w-11 rounded-full border border-border bg-white text-ink/40 transition shadow-sm cursor-not-allowed"
              aria-label="Scroll services right"
              disabled
            >
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link href="/services" className="button-ghost">
              View all services
            </Link>
          </div>
        </div>

        <div className="services-grid mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ServicesList.map((service, index) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              data-service-card
              className="group relative overflow-hidden rounded-3xl border border-border bg-white/95 shadow-card transition hover:-translate-y-1 hover:shadow-lift service-card"
              style={{ animationDelay: `${index * 60}ms` }}
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="text-xl font-semibold leading-snug text-ink group-hover:text-accent transition">
                  {service.title}
                </div>
                <p className="mt-3 text-sm text-text-secondary leading-relaxed min-h-[64px]">
                  {service.description.slice(0, 140)}
                  {service.description.length > 140 ? "..." : ""}
                </p>
                <div className="mt-5 text-xs uppercase tracking-[0.2em] text-text-secondary">
                  Learn more
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;


