import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  SEVERITY_COLORS,
  SEVERITY_SAMPLES,
  type SeveritySample,
} from '../data/severitySamples';

const WAVE_BARS = [24, 52, 86, 60, 94, 42, 74, 88, 48, 78, 36, 66, 90, 44, 30, 58, 76, 40];

export const SeverityShowcase: React.FC = () => {
  const [selected, setSelected] = useState<SeveritySample>(SEVERITY_SAMPLES[0]);
  const [stage, setStage] = useState<1 | 2 | 3 | 4>(4);

  useEffect(() => {
    setStage(1);
    const t1 = window.setTimeout(() => setStage(2), 240);
    const t2 = window.setTimeout(() => setStage(3), 540);
    const t3 = window.setTimeout(() => setStage(4), 860);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [selected.id]);

  const accentHex = SEVERITY_COLORS[selected.severity];
  const scorePercent = Math.min(Math.max((selected.score / 10) * 100, 0), 100);

  return (
    <section className="border-t border-white/10 bg-[#08090A] py-24 text-[#F5F5F7] sm:py-32">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        <div className="mb-14 max-w-2xl">
          <div className="label-spec flex items-center gap-2 text-[#7A7D85]">
            <span className="h-[5px] w-[5px] rounded-full bg-[#10B981]" />
            <span>Severity Engine</span>
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-[#F5F5F7] sm:text-5xl">
            Context over keywords.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#7A7D85]">
            Select a Taglish or Tagalog utterance to inspect how Stage 1 local scoring, Word
            Selector Trainer slang gating, and Stage 2 Gemini vocal-tone verification separate
            playful banter from genuine threats.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-14 border-t border-white/10 pt-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: 4 Clickable Editorial Quote Lines */}
          <div className="space-y-8 lg:col-span-6">
            {SEVERITY_SAMPLES.map((sample) => {
              const isActive = sample.id === selected.id;
              const dotHex = SEVERITY_COLORS[sample.severity];

              return (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => setSelected(sample)}
                  className={`group block w-full text-left transition-opacity duration-300 ${
                    isActive ? 'opacity-100' : 'opacity-30 hover:opacity-65'
                  }`}
                >
                  <div className="label-spec flex items-center gap-2.5 text-[#7A7D85]">
                    <span
                      className="h-[5px] w-[5px] rounded-full"
                      style={{ backgroundColor: dotHex }}
                    />
                    <span>
                      {sample.language} · {sample.label} · {sample.severity}
                    </span>
                  </div>

                  <p className="mt-2.5 text-xl font-medium leading-snug tracking-tight text-[#F5F5F7] sm:text-2xl">
                    {sample.phrase}
                  </p>

                  <div
                    className="mt-3 h-px transition-all duration-300"
                    style={{
                      width: isActive ? '100%' : '0%',
                      backgroundColor: isActive ? '#10B981' : 'transparent',
                      opacity: isActive ? 0.65 : 0,
                    }}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Column: Live Minimalist Horizontal Severity Rail, Waveform & Plain-Text Readout */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              {/* Minimalist Speech Waveform */}
              <div className="flex items-center justify-between">
                <span className="label-spec text-[#7A7D85]">16 KHZ PDM WAVEFORM</span>
                <span className="label-spec" style={{ color: accentHex }}>
                  {selected.severity}
                </span>
              </div>

              <div className="mt-5 flex h-12 items-end gap-1.5 border-b border-white/10 pb-4">
                {WAVE_BARS.map((height, idx) => (
                  <motion.div
                    key={`${selected.id}-${idx}`}
                    initial={{ scaleY: 0.2 }}
                    animate={{
                      scaleY: stage >= 1 ? [0.25, height / 100, 0.35] : 0.2,
                    }}
                    transition={{
                      duration: 0.85,
                      repeat: stage < 4 ? Infinity : 0,
                      delay: idx * 0.035,
                    }}
                    style={{
                      originY: 1,
                      height: '100%',
                      backgroundColor: stage >= 3 ? accentHex : '#F5F5F7',
                    }}
                    className="flex-1 rounded-full opacity-80"
                  />
                ))}
              </div>

              {/* Horizontal Severity Rail (0.0 to 10.0) */}
              <div className="mt-10">
                <div className="flex items-baseline justify-between">
                  <span className="label-spec text-[#7A7D85]">SEVERITY RAIL (0.0 — 10.0)</span>
                  <span className="font-sans text-4xl font-bold tracking-tight tabular-nums text-[#F5F5F7]">
                    {stage === 4 ? selected.score.toFixed(1) : '--'}
                  </span>
                </div>

                <div className="relative mt-5 h-[2px] w-full bg-white/15">
                  <div
                    className="absolute left-0 top-0 h-[2px] transition-all duration-500 ease-out"
                    style={{
                      width: stage === 4 ? `${scorePercent}%` : '0%',
                      backgroundColor: accentHex,
                    }}
                  />
                  <div
                    className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-500 ease-out"
                    style={{
                      left: stage === 4 ? `${scorePercent}%` : '0%',
                      backgroundColor: accentHex,
                    }}
                  />
                </div>

                <div className="label-spec mt-3 flex justify-between text-[#7A7D85]">
                  <span>0.0 NORMAL</span>
                  <span>4.0 WARNING</span>
                  <span>7.0 THREAT</span>
                  <span>9.0+ DANGER</span>
                </div>
              </div>
            </div>

            {/* Plain-Text Pipeline Readout */}
            <div className="mt-12 divide-y divide-white/10 border-t border-b border-white/10">
              <div className="grid grid-cols-12 gap-3 py-3.5">
                <span className="label-spec col-span-4 text-[#7A7D85]">01 · VAD + ASR</span>
                <span className="col-span-8 text-sm text-[#F5F5F7]">{selected.vadAsrSummary}</span>
              </div>

              <div className="grid grid-cols-12 gap-3 py-3.5">
                <span className="label-spec col-span-4 text-[#7A7D85]">02 · STAGE 1 LOCAL</span>
                <span className="col-span-8 text-sm text-[#F5F5F7]">
                  {stage >= 2
                    ? selected.stage1Summary
                    : 'Running Stage 1 rules & TagalogBERT...'}
                </span>
              </div>

              <div className="grid grid-cols-12 gap-3 py-3.5">
                <span className="label-spec col-span-4 text-[#7A7D85]">03 · STAGE 2 GEMINI</span>
                <span className="col-span-8 text-sm text-[#F5F5F7]">
                  {stage >= 3
                    ? selected.stage2Summary
                    : 'Verifying vocal delivery & intent...'}
                </span>
              </div>

              <div className="grid grid-cols-12 gap-3 py-3.5">
                <span className="label-spec col-span-4 text-[#7A7D85]">04 · ACTION</span>
                <span className="col-span-8 text-sm font-medium" style={{ color: accentHex }}>
                  {stage === 4 ? selected.actionSummary : 'Resolving threshold policy...'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
