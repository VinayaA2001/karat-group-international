import React from "react";
import Link from "next/link";
import { FaLinkedinIn, FaInstagram, FaFacebookF, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-[#0e0e0f] via-[#0b0b0c] to-black text-white">
      <div className="max-w-7xl mx-auto px-6 pt-24">

        {/* ===== CTA SECTION ===== */}
        <div className="rounded-3xl bg-gradient-to-r from-red-700 via-red-600 to-red-700 p-10 md:p-14 shadow-2xl">
          <div className="grid gap-6 md:grid-cols-[1.5fr,0.5fr] items-center">
            <div>
              <div className="text-xs uppercase tracking-[0.4em] text-white/80">
                READY WHEN YOU ARE
              </div>
              <h2 className="mt-3 text-3xl md:text-4xl font-semibold text-white">
                Drive Structured Growth With Karat Group.
              </h2>
              <p className="mt-4 text-white/90 max-w-xl">
                Partner with an integrated industrial and technology enterprise built for scale,
                operational excellence, and long-term value creation.
              </p>
            </div>
            <div className="flex justify-start md:justify-end">
              <Link
                href="/contact"
                className="rounded-full bg-white text-black px-7 py-3 font-semibold hover:bg-black hover:text-white transition duration-300"
              >
                Start a Strategic Discussion
              </Link>
            </div>
          </div>
        </div>

        {/* ===== MAIN FOOTER GRID ===== */}
        <div className="grid gap-12 lg:grid-cols-3 mt-16 pb-14 border-b border-white/10">

          {/* Company Info */}
          <div>
            <h3 className="text-xl font-semibold">
              Karat Group International Pvt. Ltd.
            </h3>
            <div className="text-xs tracking-[0.3em] text-white/60 mt-1">
              INTEGRATED INDUSTRIAL & TECHNOLOGY ENTERPRISE
            </div>
            <p className="mt-5 text-white/70 text-sm leading-relaxed max-w-md">
              An integrated industrial and technology enterprise operating across
              manufacturing, digital infrastructure, and supply chain platforms â€”
              engineered for scale and disciplined execution.
            </p>

            {/* Social Icons */}
            <div className="flex gap-4 mt-6">
              <a href="https://www.linkedin.com/company/the-k-group-international/posts/?feedView=all" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition">
                <FaLinkedinIn size={14} />
              </a>
              <a href="https://www.instagram.com/karatgroup_?igsh=MTAzM3dhdGRuOWltMA==" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition">
                <FaInstagram size={14} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition">
                <FaFacebookF size={14} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition">
                <FaTwitter size={14} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <div className="text-sm uppercase tracking-[0.3em] text-white/60">
              Explore
            </div>
            <div className="mt-6 flex flex-col gap-4 text-white/80 text-sm">
              <Link href="/" className="hover:text-white">Home</Link>
              <Link href="/about" className="hover:text-white">About</Link>
              <Link href="/services" className="hover:text-white">Capabilities</Link>
              <Link href="/companies" className="hover:text-white">Companies</Link>
              <Link href="/leadership" className="hover:text-white">Leadership</Link>
              <Link href="/careers" className="hover:text-white">Careers</Link>
              <Link href="/contact" className="hover:text-white">Contact</Link>
            </div>
          </div>

          {/* Office + Map */}
          <div>
            <div className="text-sm uppercase tracking-[0.3em] text-white/60">
              Corporate Office
            </div>
            <div className="mt-6 text-white/80 text-sm leading-relaxed">
              Karat Group International Pvt Ltd, <br />
              Bypass Road, Koduvally, 673572 <br />
              India
            </div>

            <div className="mt-4 text-white/70 text-sm">
              +91 87144 48040 <br />
              karatgroupintl@gmail.com
            </div>

            {/* Small Live Map */}
            <div className="mt-6 rounded-xl overflow-hidden border border-white/10">
              <iframe
                src="https://www.google.com/maps?q=Bypass%20Road%2C%20Koduvally%2C%20673572&output=embed"
                width="100%"
                height="160"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 py-6 text-sm text-white/60">
          <div>
            © 2026 Karat Group International Pvt. Ltd. All rights reserved.
          </div>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms of Use</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;











