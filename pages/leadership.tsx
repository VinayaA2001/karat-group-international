import React from "react";

const LeadershipPage = () => {
  const principles = [
    "Operational rigor with long-term vision",
    "Capital discipline and measurable performance",
    "Ethical governance and risk stewardship",
    "Cross-vertical collaboration and speed",
  ];

  const executives = [
    {
      name: "Executive Chair",
      role: "Group Strategy & Governance",
      summary:
        "Sets group direction, oversees governance, and ensures disciplined execution across the portfolio.",
    },
    {
      name: "Group Chief Executive Officer",
      role: "Enterprise Leadership",
      summary:
        "Leads enterprise performance, growth initiatives, and cross-vertical alignment.",
    },
    {
      name: "Chief Operating Officer",
      role: "Manufacturing & Supply Chain",
      summary:
        "Drives operational excellence, delivery systems, and integrated supply chain performance.",
    },
    {
      name: "Chief Technology Officer",
      role: "Digital Infrastructure",
      summary:
        "Leads digital platforms, infrastructure resilience, and technology modernization.",
    },
    {
      name: "Chief Financial Officer",
      role: "Capital & Performance",
      summary:
        "Oversees capital allocation, financial governance, and performance reporting.",
    },
    {
      name: "Chief Growth Officer",
      role: "Strategic Partnerships",
      summary:
        "Builds market expansion strategy, customer partnerships, and new business platforms.",
    },
  ];

  const commitments = [
    "Transparent reporting and accountable decision-making",
    "Independent risk controls and compliance oversight",
    "Sustainable growth aligned to long-term value",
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
            <div className="section-title mb-4">LEADERSHIP</div>
            <h1 className="text-4xl md:text-5xl font-display text-[#1c1f26]">Leadership</h1>
            <p className="mt-5 text-base md:text-lg text-[#1c1f26]/80 leading-relaxed">
              Karat Group is led by operators and strategists with a mandate to scale enterprises responsibly and deliver
              measurable performance across every vertical.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="section-title mb-4">LEADERSHIP PRINCIPLES</div>
          <h2 className="text-3xl md:text-4xl font-display text-[#1c1f26]">How We Lead</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {principles.map((item) => (
              <div key={item} className="rounded-2xl border border-border bg-[#f7f8fa] p-5">
                <div className="text-base font-semibold text-[#1c1f26]">{item}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f8fa]">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="section-title mb-4">EXECUTIVE LEADERSHIP</div>
          <h2 className="text-3xl md:text-4xl font-display text-[#1c1f26]">Group Leadership Team</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {executives.map((leader) => (
              <div key={leader.name} className="rounded-2xl border border-border bg-white p-6 shadow-card">
                <div className="text-xs uppercase tracking-[0.3em] text-[#1c1f26]/60">{leader.role}</div>
                <div className="mt-3 text-xl font-semibold text-[#1c1f26]">{leader.name}</div>
                <p className="mt-3 text-sm text-[#1c1f26]/75 leading-relaxed">{leader.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-6 py-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-[#f7f8fa] p-6">
            <div className="section-title mb-3">GOVERNANCE FOCUS</div>
            <p className="text-sm text-[#1c1f26]/75 leading-relaxed">
              Leadership oversight is anchored in performance dashboards, operational reviews, and clear accountability
              structures across each business platform.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-[#f7f8fa] p-6">
            <div className="section-title mb-3">OUR COMMITMENT</div>
            <ul className="space-y-2 text-sm text-[#1c1f26]/75">
              {commitments.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LeadershipPage;
