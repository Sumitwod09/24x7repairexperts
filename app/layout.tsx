import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Independent Out-of-Warranty Appliance Repair | 24x7 Repair Experts",
  description: "Professional diagnostics, mechanical troubleshooting, and out-of-warranty maintenance for major household systems by private independent contractors.",
  alternates: { canonical: "https://24x7repairexperts.in" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-blue-600 selection:text-white">
        
        <Header />

        {/* Dynamic Inner Layout View Portal */}
        {children}

        {/* Mandated Global Verification Footer Component */}
        <footer className="bg-slate-950 text-slate-400 py-16 px-4 border-t border-slate-900 text-xs tracking-normal">
          <div className="max-w-7xl mx-auto space-y-8">
            
            {/* Identity Signal Verification Rows */}
            {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-slate-300 border-b border-slate-900 pb-8">
              <div className="space-y-2">
                <span className="block font-bold text-white uppercase tracking-wider text-[11px]">Corporate Entity Identity</span>
                <p className="leading-relaxed">Operated By: [Insert Your Registered Corporate Entity Name Here]</p>
                <p className="leading-relaxed">Corporate GSTIN: [Insert Your Valid 15-Digit GSTIN Number Here]</p>
              </div>
              <div className="space-y-2">
                <span className="block font-bold text-white uppercase tracking-wider text-[11px]">Physical Workshop Hub</span>
                <p className="leading-relaxed">[Insert Your Verified Operational Office Base Street Location Address, City, State, Pin Code]</p>
              </div>
              <div className="space-y-2">
                <span className="block font-bold text-white uppercase tracking-wider text-[11px]">Operational Framework</span>
                <p className="leading-relaxed">Platform Type: Fully Private Independent Diagnostic Workshop</p>
                <p className="leading-relaxed">Technical Intake Email: support@24x7repairexperts.in</p>
              </div>
            </div> */}

            {/* Exact Compliant Legal Text Declarations */}
            <div className="leading-relaxed space-y-3 max-w-6xl text-slate-400">
              <p>
                <strong className="text-amber-500 uppercase font-bold tracking-wider mr-1 block sm:inline">Disclaimer:</strong> The content provided on this website is for information purposes only and does not Claim Any Authorised Service Provider. The images displayed on the website are for representation purposes only and may not Claim Any Authorised Logo Of Any Brand. We Are Fully Private Service Center. Please Read Our Privacy Policy And Disclaimer Before Call Us. Please note 24x7 Customer Care is private owned Repair Service Center for home appliances. We are not associated with any brands. We have no Authorization of any brand.
              </p>
              <p>
                We handle tasks out of warranty explicitly as an independent mechanical and breakdown tracking enterprise. All referenced product trade alignments, technical names, manufacturing lines, and device models highlighted across this platform belong entirely to the specific original equipment manufacturer entities. References are strictly descriptive and do not demonstrate, signal, or establish institutional endorsement, operational partnerships, or brand authorizations.
              </p>
            </div>

            {/* Bottom Footer Navigation Bar Layout */}
            <div className="flex flex-col sm:flex-row justify-between items-center pt-6 text-slate-400 border-t border-slate-900 space-y-4 sm:space-y-0">
              <p>Copyright 2026 24x7 Customer Service. All rights reserved.</p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 justify-center text-xs">
                <Link className="hover:text-white underline decoration-slate-700 py-1" href="/privacy-policy">Privacy Policy</Link>
                {/* <Link className="hover:text-white underline decoration-slate-700 py-1" href="/terms">Terms of Service</Link> */}
                {/* <Link className="hover:text-white underline decoration-slate-700 py-1" href="/disclaimer">Full Disclaimer</Link> */}
                {/* <Link className="hover:text-white underline decoration-slate-700 py-1" href="/services">Appliance Directory</Link> */}
              </div>
            </div>

          </div>
        </footer>
        
        {/* Floating Call Button Component in Bottom-Right Corner */}
        <a
          href="tel:18002025080"
          className="fixed bottom-6 right-6 z-50 bg-blue-600 hover:bg-blue-700 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all hover:scale-110 active:scale-95"
          aria-label="Call Now"
        >
          <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
            <path d="M6.62 10.79a15.093 15.093 0 006.59 6.59l2.2-2.2c.28-.28.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
          </svg>
        </a>

      </body>
    </html>
  );
}
