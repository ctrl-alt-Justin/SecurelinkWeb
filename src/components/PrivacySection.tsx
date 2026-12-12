import React from 'react';

const PRIVACY_COLUMNS = [
  {
    index: '01',
    title: 'Speech-Gated VAD & Ephemeral Normal Audio',
    body: 'On-device SpeexDSP VAD rejects silence; calm unflagged speech stays 100% local (0 external Gemini calls) and is never persisted to SQLite — available only in the opt-in 127.0.0.1:8081 live preview.',
  },
  {
    index: '02',
    title: 'Fail-Closed Masked Evidence',
    body: 'Default dashboard routes serve silent WAVs and black masked JPEGs (Cache-Control: no-store). Unmasking originals requires loopback 127.0.0.1, SECURELINK_EVIDENCE_AUTHORITY_KEY, and a case reference logged to evidence_access_log.',
  },
  {
    index: '03',
    title: 'Human-in-the-Loop & Word Selector Trainer',
    body: 'Authorized counselors review every flagged alert and refine campus slang vocabulary via the Word Selector Trainer. After any DANGER snapshot, esp_camera_deinit() powers down the OV3660 immediately.',
  },
];

export const PrivacySection: React.FC = () => {
  return (
    <section id="privacy" className="scroll-mt-24 pb-24 pt-28 sm:py-36">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        <div className="label-spec flex items-center gap-2 text-[#5A5D64]">
          <span className="h-[5px] w-[5px] rounded-full bg-[#10B981]" />
          <span>RA 10173 (Data Privacy Act) · RA 10627 (Anti-Bullying Act)</span>
        </div>

        <h2 className="mt-6 max-w-5xl text-4xl font-bold leading-[0.95] tracking-[-0.04em] text-[#0B0C0E] sm:text-6xl lg:text-7xl">
          Ordinary conversations are never saved.
        </h2>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#5A5D64] sm:text-lg">
          Calm speech or playful banter downgraded to SAFE stays in RAM only — never written to
          incidents.db, never archived, and never exposed outside the local loopback host.
        </p>

        {/* Clean 3-column borderless typographic grid */}
        <div className="mt-16 grid grid-cols-1 border-t border-[#0B0C0E]/12 pt-10 md:grid-cols-3 md:gap-12">
          {PRIVACY_COLUMNS.map((col) => (
            <div key={col.index} className="py-4 md:py-0">
              <div className="label-spec text-[#5A5D64]">{col.index}</div>
              <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#0B0C0E]">
                {col.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5A5D64]">{col.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
