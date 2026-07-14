import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function ReplicatedHomepage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      
      {/* 1. HERO BLOCK - Background Image with Dark Overlay */}
      <section className="relative text-white py-20 sm:py-28 px-4 text-center border-b border-slate-800 overflow-hidden">
        {/* Background Image */}
        <Image
          src="/hero-bg.png"
          alt="Modern household appliances in a clean home interior"
          fill
          sizes="100vw"
          className="object-cover"
          preload={true}
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-[1px]"></div>

        <div className="relative z-10 max-w-4xl mx-auto space-y-4">
          
          <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight uppercase">
            Call Us Today
          </h2>

          <div className="space-y-2">
            <div className="flex items-center justify-center space-x-1.5">
              {/* Pink Phone Icon */}
              <svg className="w-4 h-4 text-pink-500 fill-current" viewBox="0 0 24 24">
                <path d="M6.62 10.79a15.093 15.093 0 006.59 6.59l2.2-2.2c.28-.28.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
              </svg>
              <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-400">Toll-Free</span>
            </div>
            
            <div className="block">
              <span className="text-4xl sm:text-7xl font-black text-amber-400 tracking-tight block">
                1800 202 5080
              </span>
            </div>
          </div>

          <div className="space-y-1 pt-2">
            <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              24x7 Customer Care
            </h1>
            <p className="text-sm sm:text-base text-white font-medium">
              Better Home Appliance Services
            </p>
          </div>
          
          <p className="text-xs sm:text-sm text-white/90 max-w-2xl mx-auto leading-relaxed">
            24x7 Service Centre provides home appliances repair service for Washing Machine Repair, Refrigerator Repair, Microwave Repair, Television Repair, RO Repair Services
          </p>

          <div className="pt-4">
            <Link className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm uppercase tracking-wider px-10 py-3.5 rounded-full transition-all shadow-lg" href="/callnow">
              Call Now
            </Link>
          </div>

        </div>
      </section>

      {/* 2. GET IN TOUCH SECTION */}
      <section className="bg-slate-100 border-b border-slate-200 py-12 px-4 text-center">
        <div className="max-w-2xl mx-auto space-y-3">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">Get in Touch</h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            If you have questions, need guidance about technical support, or simply want to share feedback, our private platform coordinates requests directly with local engineering entities.
          </p>
          <div className="h-0.5 w-10 bg-blue-600 mx-auto rounded-full"></div>
        </div>
      </section>

      {/* 3. OUR SERVICES HEADING */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">Our Services</h2>
        </div>

        <div className="space-y-20">

          {/* Row 1: Washing Machine - IMAGE LEFT, TEXT RIGHT */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-md">
              <Image
                src="/washing-machines.png"
                alt="Multiple washing machines displayed in a clean showroom"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="space-y-4">
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-950">Washing Machine Repair</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Our private repair contractors handle out-of-warranty localized troubleshooting for automated laundry configurations. Independent technicians verify motor parameters, drum bearings, operational belt fatigue, water inlet valve checks, and drain mechanics safely across all major household configurations.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link className="inline-flex items-center text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors" href="/services/washer">
                  Read More <span className="ml-1">&rarr;</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Row 2: Refrigerator - TEXT LEFT, IMAGE RIGHT */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4 order-2 md:order-1">
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-950">Refrigerator Repair</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Our private technicians handle food preservation breakdown checks. Inspection of cooling loops, analysis of faulty compressor coils, thermostat switch testing, and condensation system fault clearing on domestic out-of-warranty configurations are all covered under our independent diagnostic operations.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link className="inline-flex items-center text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors" href="/services/fridge">
                  Read More <span className="ml-1">&rarr;</span>
                </Link>
              </div>
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-md order-1 md:order-2">
              <Image
                src="/refrigerators.png"
                alt="Modern refrigerators displayed in an appliance showroom"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Row 3: Microwave - IMAGE LEFT, TEXT RIGHT */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-md">
              <Image
                src="/microwaves.png"
                alt="Microwave ovens on display in an appliance store"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="space-y-4">
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-950">Microwave Repair Service</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Safe out-of-warranty heating testing configurations. Local technical repair entities execute circuit tracing, replace damaged turntable mechanical layers, inspect internal magnetron performance grids, and verify door safety switch operations across all microwave categories.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link className="inline-flex items-center text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors" href="/services/microwave">
                  Read More <span className="ml-1">&rarr;</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Row 4: AC - TEXT LEFT, IMAGE RIGHT */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4 order-2 md:order-1">
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-950">AC Repair Service</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Seasonal system optimization and cooling diagnosis loop controls. Testing out-of-warranty structural air split assemblies, clearing blocked filtration grids, checking compressor current values, and gas refill operations through independent private technicians.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link className="inline-flex items-center text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors" href="/services/ac">
                  Read More <span className="ml-1">&rarr;</span>
                </Link>
              </div>
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-md order-1 md:order-2">
              <Image
                src="/ac-units.png"
                alt="Split air conditioner units on display"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Row 5: RO - IMAGE LEFT, TEXT RIGHT */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-md">
              <Image
                src="/ro-purifiers.png"
                alt="Water purifier RO systems displayed in a store"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="space-y-4">
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-950">RO Repair Service</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Water filter processing inspections and membrane clear operations. Independent technicians diagnose pump mechanical blockages, execute filter optimization, check UV lamp functionality, and perform TDS calibration for out-of-warranty purification structures.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link className="inline-flex items-center text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors" href="/services/ro">
                  Read More <span className="ml-1">&rarr;</span>
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. ABOUT US SECTION - Image Left, Text Right */}
      <section className="bg-slate-100 border-t border-b border-slate-200 py-20 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-md">
            <Image
              src="/workshop.png"
              alt="Professional appliance repair workshop with tools and equipment"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="space-y-4">
            <span className="text-xs font-black uppercase tracking-widest text-amber-800 block">About Us</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 leading-tight">We Provide Quality Repair Services</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              At 24x7 Repair Experts, we analyze component configurations to restore consumer appliance utility workflows seamlessly. We process mechanical troubleshooting adjustments, electrical tracking loops, and worn out component swaps across air conditioning setups, laundry units, dryers, and water systems outside of original factory coverage scopes. Connect with our private validation portal to route requests directly to local independent technicians in your area.
            </p>
          </div>
        </div>
      </section>

    </main>
  );
}
