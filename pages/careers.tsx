import React from "react";

const CareersPage = () => {
  const values = [
    "Execution-focused teams with clear ownership",
    "Merit-based growth and performance development",
    "Cross-vertical exposure and learning",
    "Structured systems that scale",
  ];

  const opportunities = [
    "Manufacturing & Operations",
    "Supply Chain & Procurement",
    "Digital Infrastructure & IT",
    "Finance & Strategy",
    "Sales & Partnerships",
    "Corporate Services",
  ];

  const benefits = [
    "Leadership visibility and real impact",
    "Process-driven teams with modern tooling",
    "Competitive compensation and growth pathways",
    "Long-term enterprise building exposure",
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
            <div className="section-title mb-4">CAREERS</div>
            <h1 className="text-4xl md:text-5xl font-display text-[#1c1f26]">Build With Karat Group</h1>
            <p className="mt-5 text-base md:text-lg text-[#1c1f26]/80 leading-relaxed">
              Join teams that build industrial and digital platforms with disciplined execution, measurable outcomes,
              and long-term value creation.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="section-title mb-4">WHY KARAT GROUP</div>
          <h2 className="text-3xl md:text-4xl font-display text-[#1c1f26]">A Performance-Led Culture</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {values.map((item) => (
              <div key={item} className="rounded-2xl border border-border bg-[#f7f8fa] p-5">
                <div className="text-base font-semibold text-[#1c1f26]">{item}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f8fa]">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="section-title mb-4">OPPORTUNITIES</div>
          <h2 className="text-3xl md:text-4xl font-display text-[#1c1f26]">Teams We Hire For</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {opportunities.map((item) => (
              <div key={item} className="rounded-xl border border-border bg-white px-5 py-4 text-sm font-semibold">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-6 py-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-[#f7f8fa] p-6">
            <div className="section-title mb-3">WHAT TO EXPECT</div>
            <p className="text-sm text-[#1c1f26]/75 leading-relaxed">
              We operate with clear goals, transparent metrics, and a bias toward ownership. Teams are empowered to make
              decisions and drive outcomes.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-[#f7f8fa] p-6">
            <div className="section-title mb-3">BENEFITS</div>
            <ul className="space-y-2 text-sm text-[#1c1f26]/75">
              {benefits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f8fa]">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="rounded-2xl border border-border bg-white p-8 md:p-10 shadow-card">
            <div className="section-title mb-3">APPLY</div>
            <h3 className="text-2xl font-semibold text-[#1c1f26]">Ready to build with us?</h3>
            <p className="mt-3 text-sm text-[#1c1f26]/75 leading-relaxed">
              Send your resume and a short note about the role you are targeting.
            </p>
            <div className="mt-5 text-sm text-[#1c1f26]/80">
              Email: <a className="text-[#1c1f26] underline" href="mailto:karatgroupintl@gmail.com">karatgroupintl@gmail.com</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CareersPage;

