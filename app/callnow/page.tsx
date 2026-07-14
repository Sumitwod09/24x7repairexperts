"use client";
import React from "react";

export default function IntentCallValidationPortal() {
  return (
    <main className="min-h-screen bg-slate-50 py-12 sm:py-24 px-4 flex flex-col items-center justify-center">
      <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-sm">
        
        <div className="text-center space-y-2">
          <div className="w-10 h-10 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-center mx-auto text-blue-600">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-7.34 7.348M2.25 6.75V4.5A2.25 2.25 0 014.5 2.25h1.372c.516 0 .966.351 1.091.852l1.106 4.423c.11.44-.055.902-.417 1.173l-1.474 1.474" />
            </svg>
          </div>
          <h1 className="text-lg sm:text-xl font-bold tracking-tight text-slate-950">Call for a Visit</h1>
          {/* <p className="text-slate-500 text-[11px] sm:text-xs leading-relaxed">
            Verify your out-of-warranty diagnostic appointment. Connect directly with available private contractors.
          </p> */}
        </div>

        {/* Pricing Module - Service Price Discounted */}
        {/* <div className="bg-blue-50/50 border border-blue-100/80 rounded-xl p-4 sm:p-5 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest block">
              Diagnostic Service Fee
            </span>
            <span className="text-xs text-slate-500 block">
              Standard onsite mechanical inspection
            </span>
          </div>
          <div className="text-right">
            <span className="text-xs text-slate-400 line-through mr-1.5 font-medium">
              ₹500
            </span>
            <span className="text-lg sm:text-xl font-black text-green-600">
              ₹300
            </span>
            <span className="text-[9px] font-bold text-green-700 bg-green-100 px-1.5 py-0.5 rounded-full block mt-1 uppercase tracking-wide">
              Save 40%
            </span>
          </div>
        </div> */}

        {/* Masked Output Reveal Interface Block */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6 text-center space-y-4">
          <span className="text-[9px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
            Every work done with perfection!
          </span>
          <a href="tel:18002025080" className="inline-block text-2xl sm:text-3xl font-black text-blue-600 hover:text-blue-700 transition-colors focus:outline-none focus:underline">
            1800 202 5080
          </a>
          <div className="pt-1">
            <a href="tel:18002025080" className="inline-flex items-center justify-center w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm uppercase tracking-wider py-3 rounded-xl transition-all shadow-md">
              Call Now
            </a>
          </div>
          {/* <p className="text-[10px] text-slate-400 leading-relaxed max-w-xs mx-auto">
            You are routing your inquiry directly to an independent, privately managed out-of-warranty diagnostic workshop. Standard engineering callout parameters apply.
          </p> */}
        </div>

      </div>
    </main>
  );
}
