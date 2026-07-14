import React from "react";
import Link from "next/link";
import Image from "next/image";

interface RouteProps {
  params: Promise<{ appliance: string }>;
}

const applianceDataMap: Record<string, { title: string; image: string; tag: string; desc: string }> = {
  washer: {
    title: "Washing Machine Repair",
    image: "/washing-machines.png",
    tag: "Laundry Systems",
    desc: "Out-of-warranty mechanical analysis for automatic laundry devices, front-load units, top-load layouts, and spin assembly failures."
  },
  fridge: {
    title: "Refrigerator Repair",
    image: "/refrigerators.png",
    tag: "Cooling Appliances",
    desc: "Private technical inspections checking compressor operations, frost blockages, condenser coils, and out-of-warranty cooling faults."
  },
  ac: {
    title: "AC Repair Service",
    image: "/ac-units.png",
    tag: "Climate Control",
    desc: "Independent component debugging solutions for split air systems, airflow blockages, refrigerant levels, and condenser loop errors."
  },
  microwave: {
    title: "Microwave Repair Service",
    image: "/microwaves.png",
    tag: "Cooking Appliances",
    desc: "Independent diagnostics tracking interior cavity heating errors, magnetron failure states, turntable motors, and timer panel wear."
  },
  ro: {
    title: "RO Repair Service",
    image: "/ro-purifiers.png",
    tag: "Water Purifiers",
    desc: "Out-of-warranty membrane processing, booster pump checks, sediment filter changes, and system scale reduction operations."
  },
};

export default async function DynamicSEODiagnosticGuide({ params }: RouteProps) {
  const resolvedParams = await params;
  const applianceId = resolvedParams.appliance.toLowerCase();
  
  const applianceDetails = applianceDataMap[applianceId] || {
    title: resolvedParams.appliance.toUpperCase() + " Repair",
    image: "/hero-bg.png",
    tag: "Home Appliance",
    desc: "Comprehensive diagnostics and troubleshooting guides for independent out-of-warranty domestic appliances."
  };

  return (
    <main className="min-h-screen bg-white text-slate-900">
      
      {/* 1. HERO HEADER */}
      <section className="relative text-white py-12 sm:py-20 px-4 text-center overflow-hidden">
        {/* Background Image */}
        <Image
          src={applianceDetails.image}
          alt={applianceDetails.title}
          fill
          sizes="100vw"
          className="object-cover"
          preload={true}
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/80 backdrop-blur-[2px]"></div>

        <div className="relative z-10 max-w-4xl mx-auto space-y-4">
          <span className="inline-block bg-blue-600 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
            {applianceDetails.tag}
          </span>
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-white uppercase">
            {applianceDetails.title}
          </h1>
          <p className="text-xs sm:text-sm text-white/80 max-w-xl mx-auto leading-relaxed">
            {applianceDetails.desc}
          </p>
        </div>
      </section>

      {/* 2. DIAGNOSTIC SPECIFICATIONS */}
      <section className="py-12 sm:py-20 px-4 max-w-4xl mx-auto space-y-12">
        <div className="space-y-4 text-center">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-950">Diagnostic Audit Coverage</h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto">
            Independent local technicians execute careful technical sweeps across your out-of-warranty appliance configuration to identify mechanical stress points and electrical breakdowns.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-3">
            <div className="bg-blue-100 text-blue-800 w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg">
              1
            </div>
            <h3 className="font-bold text-sm sm:text-base text-slate-950">Circuit Disruption Analysis</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Tracking voltage flow, electrical relay states, motherboard terminal fatigue, and fuse failures occurring inside older systems.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-3">
            <div className="bg-blue-100 text-blue-800 w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg">
              2
            </div>
            <h3 className="font-bold text-sm sm:text-base text-slate-950">Mechanical Element Wear</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Detecting bearing deterioration, pump blockages, belt elasticity decay, and motor motor coil degradation from long term operational stress.
            </p>
          </div>

        </div>

        {/* 3. CTA GATEWAY BOX */}
        <div className="bg-slate-950 text-white rounded-2xl sm:rounded-3xl p-6 sm:p-12 text-center border border-slate-900 shadow-xl relative overflow-hidden">
          <div className="relative z-10 max-w-xl mx-auto space-y-6">
            <h3 className="text-lg sm:text-2xl font-bold tracking-tight">Need An Out-Of-Warranty Diagnostic Appointment?</h3>
            
            <p className="text-[11px] sm:text-xs text-slate-400 leading-relaxed">
              We operate exclusively as a private, independent field service routing platform. Verify your intent to connect with local available technicians.
            </p>

            <div className="inline-flex flex-col items-center space-y-3 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 w-full max-w-xs mx-auto">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                Toll Free Line
              </span>
              <span className="text-xl sm:text-3xl font-black text-amber-400">
                1800 202 5080
              </span>
              <a className="inline-flex items-center justify-center w-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider py-3 rounded-lg transition-colors shadow-md mt-2 text-center" href="tel:18002025080">
                Call Now
              </a>
            </div>
          </div>
        </div>

      </section>

    </main>
  );
}
