import React from 'react';
import { PERFORMANCE_LEDGER } from '../data/hardwareSpecs';

export const PerformanceLedger: React.FC = () => {
  return (
    <section
      id="intelligence"
      className="scroll-mt-24 border-t border-white/10 bg-[#08090A] pb-24 pt-28 text-[#F5F5F7] sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="label-spec flex items-center gap-2 text-[#7A7D85]">
              <span className="h-[5px] w-[5px] rounded-full bg-[#10B981]" />
              <span>Performance Ledger</span>
            </div>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-[#F5F5F7] sm:text-5xl">
              Verified on local silicon.
            </h2>
          </div>
          <p className="label-spec text-[#7A7D85]">
            40-CLIP CONTROLLED USB &amp; 50-CLIP COMBINED EVALUATION · STAGE 1 + STAGE 2 GEMINI
          </p>
        </div>

        <div className="border-t border-white/10">
          {PERFORMANCE_LEDGER.map((row) => (
            <div
              key={row.index}
              className="grid grid-cols-1 items-baseline gap-4 border-b border-white/10 py-8 sm:grid-cols-12 sm:py-10"
            >
              <div className="label-spec text-[#7A7D85] sm:col-span-1">{row.index}</div>

              <div className="font-sans text-5xl font-bold tracking-[-0.04em] tabular-nums text-[#F5F5F7] sm:col-span-4 sm:text-6xl lg:text-7xl">
                {row.metric}
              </div>

              <div className="sm:col-span-7">
                <h3 className="text-lg font-semibold tracking-tight text-[#F5F5F7]">
                  {row.title}
                </h3>
                <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-[#7A7D85]">
                  {row.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
