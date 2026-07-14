import React from "react";

export default function StandardTermsOfService() {
  return (
    <main className="min-h-screen bg-slate-50 py-16 px-4 text-slate-800">
      <div className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 space-y-6 shadow-sm">
        
        <div className="border-b border-slate-200 pb-4">
          <h1 className="text-3xl font-black text-slate-950 tracking-tight">Terms of Service</h1>
          <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mt-1">Timeline: July 15, 2026</p>
        </div>

        <div className="space-y-4 text-sm leading-relaxed text-slate-600">
          <p>
            Welcome to the operational framework managed by 24x7 Repair Experts via https://24x7repairexperts.in. By interacting with this platform or requesting private technical site diagnostics, users agree to balance their usage parameters against these terms.
          </p>
          <h2 className="text-base font-bold text-slate-950 pt-2 uppercase tracking-wide">1. Scope of Private Utility</h2>
          <p>
            Our utility acts strictly as an out-of-warranty mechanical checkup service managed by independent private technical technicians. Users acknowledge that we do not process factory warranty vouchers, maintain factory parts log accounts, or fulfill corporate manufacturer liability claims.
          </p>
          <h2 className="text-base font-bold text-slate-950 pt-2 uppercase tracking-wide">2. Diagnostic Visit Cost Adjustments</h2>
          <p>
            All field diagnostic operations, engineer home visits, and hardware breakdown evaluations are subject to private fee terms communicated transparently during your initial phone routing call. Payments are settled locally directly with independent service operators.
          </p>
        </div>

      </div>
    </main>
  );
}
