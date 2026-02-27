import React from "react";

const AboutPage = () => {
  const operations = [
    "Consumer Electronics Manufacturing",
    "OEM & Private Label Solutions",
    "IT & Digital Infrastructure",
    "Supply Chain & Procurement Systems",
    "Retail & Distribution Networks",
    "Strategic Business Platforms",
  ];

  const advantages = [
    "Integrated Infrastructure",
    "Disciplined Execution",
    "Performance-Driven Governance",
    "Scalable Multi-Industry Model",
  ];

  const modelSteps = [
    {
      title: "Assess",
      description: "Market, infrastructure, and capability evaluation.",
    },
    {
      title: "Align",
      description: "Systems, supply chain, and governance integration.",
    },
    {
      title: "Execute",
      description: "Structured rollout with milestone control.",
    },
    {
      title: "Scale",
      description: "Performance optimization and expansion.",
    },
  ];

  const metrics = [
    { value: "7+", label: "Industry Verticals" },
    { value: "20+", label: "Projects Executed" },
    { value: "4-8 Weeks", label: "Deployment Cycle" },
  ];

  return (
    <div className="bg-white text-[#1c1f26]">
      <section className="relative overflow-hidden bg-gradient-to-b from-[#f7f8fa] via-white to-white">
        <div
          className="absolute inset-0 opacity-[0.04]"
          aria-hidden="true"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, rgba(0,0,0,0.35) 0px, rgba(0,0,0,0.35) 1px, transparent 1px, transparent 12px)",
          }}
        />
        <div className="relative max-w-6xl mx-auto px-6 pt-20 pb-12">
          <div className="max-w-3xl">
            <div className="section-title mb-4">ABOUT KARAT GROUP</div>
            <h1 className="text-4xl md:text-5xl font-display text-[#1c1f26]">
              Building Enterprises. Scaling Industries.
            </h1>
            <p className="mt-5 text-base md:text-lg text-[#1c1f26]/80 leading-relaxed">
              An integrated industrial and technology group designed for structured growth and measurable performance.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="section-title mb-4">WHAT WE OPERATE</div>
          <h2 className="text-3xl md:text-4xl font-display text-[#1c1f26]">What We Operate</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {operations.map((item) => (
              <div key={item} className="rounded-xl border border-border bg-[#f7f8fa] px-5 py-4 text-sm font-semibold">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f8fa]">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="section-title mb-4">WHY KARAT GROUP</div>
          <h2 className="text-3xl md:text-4xl font-display text-[#1c1f26]">Why Karat Group</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {advantages.map((item) => (
              <div key={item} className="rounded-2xl border border-border bg-white p-5 shadow-card">
                <div className="text-base font-semibold text-[#1c1f26]">{item}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="section-title mb-4">HOW WE SCALE BUSINESSES</div>
          <h2 className="text-3xl md:text-4xl font-display text-[#1c1f26]">How We Scale Businesses</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {modelSteps.map((step, index) => (
              <div key={step.title} className="rounded-2xl border border-border bg-[#f7f8fa] p-5">
                <div className="text-xs uppercase tracking-[0.3em] text-[#1c1f26]/60">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div className="mt-2 text-lg font-semibold text-[#1c1f26]">{step.title}</div>
                <p className="mt-2 text-sm text-[#1c1f26]/70 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f8fa]">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="section-title mb-4">IMPACT METRICS</div>
          <h2 className="text-3xl md:text-4xl font-display text-[#1c1f26]">Impact Metrics</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {metrics.map((metric) => (
              <div key={metric.label} className="rounded-2xl border border-border bg-white p-6 shadow-card">
                <div className="text-3xl font-semibold text-[#1c1f26]">{metric.value}</div>
                <div className="mt-2 text-sm text-[#1c1f26]/70">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-6 py-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-[#f7f8fa] p-6">
            <div className="section-title mb-3">VISION</div>
            <h3 className="text-2xl font-semibold text-[#1c1f26]">Vision</h3>
            <p className="mt-3 text-sm text-[#1c1f26]/75 leading-relaxed">
              Build globally competitive enterprises rooted in operational excellence.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-[#f7f8fa] p-6">
            <div className="section-title mb-3">MISSION</div>
            <h3 className="text-2xl font-semibold text-[#1c1f26]">Mission</h3>
            <p className="mt-3 text-sm text-[#1c1f26]/75 leading-relaxed">
              Develop scalable business ecosystems through infrastructure and disciplined execution.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
