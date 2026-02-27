import React from "react";

const TermsOfUsePage = () => {
  const acceptableUse = [
    "Use the website for lawful business and informational purposes",
    "Do not attempt to disrupt, damage, or gain unauthorized access to systems",
    "Do not introduce malware, automated scraping, or abusive traffic",
    "Respect intellectual property and proprietary rights",
  ];

  const intellectualProperty = [
    "All content, trademarks, and branding are owned by Karat Group or licensors",
    "No content may be copied, republished, or modified without written permission",
    "Limited, non-exclusive use is granted for personal or internal business review",
  ];

  const disclosures = [
    "Information is provided for general purposes and may change without notice",
    "We do not warrant accuracy, completeness, or uninterrupted availability",
    "Your use of the site is at your own risk",
  ];

  const limitations = [
    "We are not liable for indirect, incidental, or consequential damages",
    "Liability is limited to the extent permitted by applicable law",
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
            <div className="section-title mb-4">TERMS OF USE</div>
            <h1 className="text-4xl md:text-5xl font-display text-[#1c1f26]">Terms of Use</h1>
            <p className="mt-5 text-base md:text-lg text-[#1c1f26]/80 leading-relaxed">
              These Terms of Use govern access to and use of the Karat Group International Pvt. Ltd. website.
            </p>
            <div className="mt-4 text-sm text-[#1c1f26]/70">Effective Date: February 27, 2026</div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-6 py-12 grid gap-6">
          <div className="rounded-2xl border border-border bg-[#f7f8fa] p-6">
            <div className="section-title mb-3">1. Acceptance of Terms</div>
            <p className="text-sm text-[#1c1f26]/80 leading-relaxed">
              By accessing or using our website, you agree to comply with these Terms of Use and all applicable laws and
              regulations. If you do not agree, you must not use the website.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-white p-6 shadow-card">
            <div className="section-title mb-3">2. Acceptable Use</div>
            <ul className="space-y-2 text-sm text-[#1c1f26]/75">
              {acceptableUse.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-white p-6 shadow-card">
            <div className="section-title mb-3">3. Intellectual Property</div>
            <ul className="space-y-2 text-sm text-[#1c1f26]/75">
              {intellectualProperty.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-[#f7f8fa] p-6">
            <div className="section-title mb-3">4. Disclaimers</div>
            <ul className="space-y-2 text-sm text-[#1c1f26]/75">
              {disclosures.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-[#f7f8fa] p-6">
            <div className="section-title mb-3">5. Limitation of Liability</div>
            <ul className="space-y-2 text-sm text-[#1c1f26]/75">
              {limitations.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-white p-6 shadow-card">
              <div className="section-title mb-3">6. Third-Party Links</div>
              <p className="text-sm text-[#1c1f26]/75 leading-relaxed">
                Our website may contain links to third-party sites. We are not responsible for their content, policies, or
                practices.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-white p-6 shadow-card">
              <div className="section-title mb-3">7. Changes to Terms</div>
              <p className="text-sm text-[#1c1f26]/75 leading-relaxed">
                We may update these Terms of Use periodically. Updates will be posted on this page with a revised
                effective date.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-white p-6 shadow-card">
            <div className="section-title mb-3">8. Governing Law</div>
            <p className="text-sm text-[#1c1f26]/75 leading-relaxed">
              These Terms are governed by applicable laws in the jurisdiction where Karat Group International Pvt. Ltd.
              is incorporated, without regard to conflict of law principles.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-white p-6 shadow-card">
            <div className="section-title mb-3">9. Contact</div>
            <div className="text-sm text-[#1c1f26]/75 leading-relaxed">
              Karat Group International Pvt. Ltd.
              <br />
              Karat Group International Pvt Ltd,
              <br />
              Bypass Road, Koduvally, 673572
              <br />
              India
              <br />
              <br />
              Email: <a className="text-[#1c1f26] underline" href="mailto:karatgroupintl@gmail.com">karatgroupintl@gmail.com</a>
              <br />
              Phone: +91 87144 48040
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsOfUsePage;




