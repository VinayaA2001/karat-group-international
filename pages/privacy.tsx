import React from "react";

const PrivacyPolicyPage = () => {
  const personalInfo = [
    "Name",
    "Email address",
    "Phone number",
    "Company name",
    "Job title",
    "Resume or career-related documents",
    "Any information voluntarily submitted via forms",
  ];

  const technicalInfo = [
    "IP address",
    "Browser type and version",
    "Device information",
    "Pages visited and time spent",
    "Cookies and tracking data",
  ];

  const usagePurposes = [
    "Respond to inquiries and business requests",
    "Process partnership or service engagements",
    "Evaluate employment applications",
    "Improve website performance and user experience",
    "Comply with legal and regulatory obligations",
    "Protect our organization against fraud or misuse",
  ];

  const legalBases = [
    "User consent",
    "Contractual necessity",
    "Legitimate business interests",
    "Compliance with legal obligations",
  ];

  const sharingPartners = [
    "Authorized employees and affiliates",
    "Professional advisors (legal, audit, compliance)",
    "Service providers supporting website and infrastructure",
    "Government authorities where legally required",
  ];

  const rights = [
    "Access your personal information",
    "Request correction of inaccurate data",
    "Request deletion (where legally permissible)",
    "Withdraw consent",
    "Object to certain processing activities",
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
            <div className="section-title mb-4">PRIVACY POLICY</div>
            <h1 className="text-4xl md:text-5xl font-display text-[#1c1f26]">Privacy Policy</h1>
            <p className="mt-5 text-base md:text-lg text-[#1c1f26]/80 leading-relaxed">
              Karat Group International Pvt. Ltd. is committed to protecting the privacy and confidentiality of personal
              information entrusted to us.
            </p>
            <div className="mt-4 text-sm text-[#1c1f26]/70">Effective Date: February 27, 2026</div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-6 py-12 grid gap-6">
          <div className="rounded-2xl border border-border bg-[#f7f8fa] p-6">
            <div className="section-title mb-3">INTRODUCTION</div>
            <p className="text-sm text-[#1c1f26]/80 leading-relaxed">
              This Privacy Policy explains how we collect, use, disclose, and safeguard information when you visit our
              website, engage with our services, or communicate with us. By accessing our website or interacting with
              our organization, you agree to the practices described in this policy.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-white p-6 shadow-card">
              <div className="section-title mb-3">INFORMATION WE COLLECT</div>
              <h2 className="text-xl font-semibold text-[#1c1f26]">Personal Information</h2>
              <ul className="mt-4 space-y-2 text-sm text-[#1c1f26]/75">
                {personalInfo.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-border bg-white p-6 shadow-card">
              <div className="section-title mb-3">TECHNICAL & USAGE DATA</div>
              <h2 className="text-xl font-semibold text-[#1c1f26]">Technical Data</h2>
              <ul className="mt-4 space-y-2 text-sm text-[#1c1f26]/75">
                {technicalInfo.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-[#f7f8fa] p-6">
            <div className="section-title mb-3">HOW WE USE INFORMATION</div>
            <ul className="space-y-2 text-sm text-[#1c1f26]/75">
              {usagePurposes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-[#1c1f26]/70">We do not sell personal data to third parties.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-white p-6 shadow-card">
              <div className="section-title mb-3">LEGAL BASIS</div>
              <p className="text-sm text-[#1c1f26]/75 leading-relaxed">
                Where applicable, we process personal data based on:
              </p>
              <ul className="mt-4 space-y-2 text-sm text-[#1c1f26]/75">
                {legalBases.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-border bg-white p-6 shadow-card">
              <div className="section-title mb-3">DATA SHARING & DISCLOSURE</div>
              <p className="text-sm text-[#1c1f26]/75 leading-relaxed">We may share information with:</p>
              <ul className="mt-4 space-y-2 text-sm text-[#1c1f26]/75">
                {sharingPartners.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-[#1c1f26]/70">
                All third parties are required to maintain confidentiality and data security standards.
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-[#f7f8fa] p-6">
              <div className="section-title mb-3">DATA SECURITY</div>
              <p className="text-sm text-[#1c1f26]/75 leading-relaxed">
                We implement administrative, technical, and physical safeguards to protect information against
                unauthorized access, alteration, disclosure, or destruction. While we maintain strong security
                practices, no digital system is entirely risk-free.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-[#f7f8fa] p-6">
              <div className="section-title mb-3">DATA RETENTION</div>
              <p className="text-sm text-[#1c1f26]/75 leading-relaxed">
                Personal information is retained only as long as necessary for business or contractual purposes, legal
                compliance, dispute resolution, and legitimate operational requirements.
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-white p-6 shadow-card">
              <div className="section-title mb-3">COOKIES & TRACKING</div>
              <p className="text-sm text-[#1c1f26]/75 leading-relaxed">
                Our website may use cookies to improve user experience, analyze traffic and engagement, and enhance
                performance and security. Users may disable cookies through browser settings.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-white p-6 shadow-card">
              <div className="section-title mb-3">INTERNATIONAL DATA TRANSFERS</div>
              <p className="text-sm text-[#1c1f26]/75 leading-relaxed">
                As a multi-regional enterprise, data may be processed across jurisdictions where Karat Group operates.
                We ensure appropriate safeguards are applied where required.
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-[#f7f8fa] p-6">
              <div className="section-title mb-3">YOUR RIGHTS</div>
              <p className="text-sm text-[#1c1f26]/75 leading-relaxed">
                Subject to applicable laws, you may have the right to:
              </p>
              <ul className="mt-4 space-y-2 text-sm text-[#1c1f26]/75">
                {rights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-[#1c1f26]/70">
                Requests can be made via the contact details below.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-[#f7f8fa] p-6">
              <div className="section-title mb-3">THIRD-PARTY LINKS</div>
              <p className="text-sm text-[#1c1f26]/75 leading-relaxed">
                Our website may contain links to external websites. We are not responsible for the privacy practices of
                third-party platforms.
              </p>
              <div className="section-title mb-3 mt-6">POLICY UPDATES</div>
              <p className="text-sm text-[#1c1f26]/75 leading-relaxed">
                We may update this Privacy Policy periodically. Revisions will be posted on this page with the updated
                effective date.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-white p-6 shadow-card">
            <div className="section-title mb-3">CONTACT INFORMATION</div>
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

export default PrivacyPolicyPage;





