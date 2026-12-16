import React from "react";
import Image from "next/image";
import { Flame, Sparkles, PackageCheck, Truck } from "lucide-react";
import { CRAFT_STEPS } from "@/data/products";

const STEP_ICONS = [Flame, Sparkles, PackageCheck, Truck];

export function CraftBento() {
  return (
    <section
      id="craft"
      className="w-full bg-[#FFF6EE] py-20 lg:py-28 px-4 sm:px-8 lg:px-16 border-t border-[#1E1210]/15"
    >
      <div className="max-w-[1312px] mx-auto space-y-10">
        {/* Clean Header (No section number) */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="max-w-2xl">
            <h2 className="font-display font-bold text-[44px] sm:text-[60px] lg:text-[68px] leading-[0.96] tracking-[-0.04em] text-[#1E1210]">
              From grain to great crunch.
            </h2>
          </div>
          <p className="font-body text-base text-[#5C4B44] max-w-md leading-relaxed">
            Small-batch hot-air roasting in Delhi—turning whole Indian jowar and oats into light, honest puffs without a drop of deep-frying oil.
          </p>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left Hero Craft Photo Tile (Spans 5 cols, 2 rows) */}
          <div className="lg:col-span-5 lg:row-span-2 relative min-h-[360px] lg:min-h-[520px] rounded-[24px] overflow-hidden border border-[#1E1210] group">
            <Image
              src="/images/editorial/craft-roast.jpg"
              alt="Golden whole jowar grains and roasted puffs tumbling in a small-batch roaster"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(30,18,16,0.05) 35%, rgba(30,18,16,0.82) 100%)",
              }}
            />
            <div className="absolute bottom-6 left-6 right-6 text-[#FFF6EE] space-y-2">
              <span className="inline-block px-3 py-1 rounded-full bg-[#82D943] text-[#1E1210] font-body font-semibold text-[11px] uppercase tracking-wider">
                Delhi Roasting Kitchen
              </span>
              <h3 className="font-display font-bold text-2xl sm:text-3xl leading-tight">
                Air-roasted crunch, never deep-fried.
              </h3>
              <p className="font-body text-xs sm:text-sm text-[#FFF6EE]/85 leading-relaxed">
                Every batch is roasted to a light crisp, seasoned warm, and nitrogen-sealed for freshness.
              </p>
            </div>
          </div>

          {/* Right 4 Process Bento Tiles (2x2 Grid spanning 7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {CRAFT_STEPS.map((step, i) => {
              const Icon = STEP_ICONS[i];
              return (
                <article
                  key={step.num}
                  className="rounded-[24px] bg-white border border-[#1E1210] p-6 flex flex-col justify-between min-h-[245px] hover:-translate-y-1 transition-transform duration-300"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="w-12 h-12 rounded-xl border border-[#1E1210] flex items-center justify-center"
                      style={{ backgroundColor: step.accent }}
                    >
                      <Icon className="w-5 h-5 text-[#1E1210]" strokeWidth={1.8} />
                    </span>
                    <span className="font-body font-semibold text-[11px] uppercase tracking-wider text-[#5C4B44]">
                      {step.tag}
                    </span>
                  </div>

                  <div className="mt-8 space-y-2">
                    <h3 className="font-display font-bold text-2xl text-[#1E1210]">{step.title}</h3>
                    <p className="font-body text-sm text-[#5C4B44] leading-relaxed">{step.desc}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
