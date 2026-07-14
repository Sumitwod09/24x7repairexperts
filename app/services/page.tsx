import React from "react";
import Link from "next/link";
import Image from "next/image";

const mainApplianceCategories = [
  {
    id: "washer",
    title: "Washing Machine Repair",
    path: "laundry",
    image: "/washing-machines.png",
    desc: "Out-of-warranty mechanical analysis for automatic laundry devices, front-load units, and spin assembly failures."
  },
  {
    id: "fridge",
    title: "Refrigerator Repair",
    path: "cooling",
    image: "/refrigerators.png",
    desc: "Private technical inspections checking compressor operations, frost blockages, and out-of-warranty cooling faults."
  },
  {
    id: "ac",
    title: "AC Repair Service",
    path: "climate",
    image: "/ac-units.png",
    desc: "Independent component debugging solutions for split air systems, airflow blockages, and condenser loop errors."
  },
  {
    id: "microwave",
    title: "Microwave Repair Service",
    path: "cooking",
    image: "/microwaves.png",
    desc: "Independent diagnostics tracking interior cavity heating errors, magnetron failure states, and timer panel wear."
  },
  {
    id: "ro",
    title: "RO Repair Service",
    path: "filtration",
    image: "/ro-purifiers.png",
    desc: "Out-of-warranty membrane processing, booster pump checks, and system scale reduction operations."
  },
];

export default function ServiceDirectoryHub() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      
      {/* 1. HERO HEADER */}
      <section className="relative text-white py-12 sm:py-20 px-4 sm:px-6 text-center overflow-hidden">
        {/* Background Image */}
        <Image
          src="/hero-bg.png"
          alt="Modern household appliances"
          fill
          sizes="100vw"
          className="object-cover"
          preload={true}
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/80 backdrop-blur-[2px]"></div>

        <div className="relative z-10 max-w-4xl mx-auto space-y-3">
          <span className="inline-block bg-blue-600 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
            Service Index
          </span>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
            Appliance Service Directory
          </h1>
          <p className="text-xs sm:text-sm text-white/80 max-w-xl mx-auto leading-relaxed">
            Browse through our long-form technical diagnosis manuals. We focus exclusively on independent out-of-warranty household appliance maintenance setups.
          </p>
        </div>
      </section>

      {/* 2. SERVICES GRID MATRIX */}
      <section className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {mainApplianceCategories.map((item) => (
            <div key={item.id} className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden hover:shadow-md transition-all flex flex-col justify-between">
              
              <div>
                {/* Image Wrapper */}
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>

                <div className="p-5 sm:p-6 space-y-3">
                  <span className="inline-flex text-[9px] font-black uppercase tracking-widest text-blue-800 bg-blue-100 border border-blue-200 px-2.5 py-0.5 rounded">
                    {item.path} operations
                  </span>
                  <h2 className="text-base sm:text-lg font-bold tracking-tight text-slate-950">{item.title}</h2>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>

              <div className="p-5 sm:p-6 pt-0">
                <Link className="inline-flex items-center justify-center w-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider py-3 rounded-lg transition-colors" href={`/services/${item.id}`}>
                  View Details
                </Link>
              </div>

            </div>
          ))}
        </div>
      </section>

    </main>
  );
}
