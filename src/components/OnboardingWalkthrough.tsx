import React from 'react';

const SETUP_STEPS = [
  {
    index: '01',
    title: 'Launch Desktop Host',
    spec: 'WINDOWS 10/11 · CLOUDFLARE QUICK TUNNEL + 90S QR',
    body: 'Start the SecureLink Desktop Dashboard. Faster-Whisper and TagalogBERT initialize locally, spin up a self-healing Cloudflare Quick Tunnel, and display a 90-second single-use QR and 8-digit pairing code.',
  },
  {
    index: '02',
    title: 'Scan QR & Approve Role',
    spec: 'ANDROID COMPANION · RBAC + FLUTTER_SECURE_STORAGE',
    body: 'Scan the QR code in the SecureLink Mobile Companion App. An administrator approves the device under an assigned RBAC role (Responder, Investigator, Viewer, or Admin) backed by 32-byte tokens.',
  },
  {
    index: '03',
    title: 'Pair Pin via Bluetooth',
    spec: 'SECURELINK-XXXX BLE GATT · BLEKEEPALIVESERVICE',
    body: 'Discover SecureLink-XXXX over BLE GATT with zero USB cables, push 2.4 GHz Wi-Fi credentials, and keep resilient local Wi-Fi to Quick Tunnel failover running via BleKeepAliveService.',
  },
];

export const OnboardingWalkthrough: React.FC = () => {
  return (
    <section id="setup" className="scroll-mt-24 border-t border-[#0B0C0E]/12 pb-20 pt-24 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="label-spec flex items-center gap-2 text-[#5A5D64]">
              <span className="h-[5px] w-[5px] rounded-full bg-[#10B981]" />
              <span>Wireless Onboarding</span>
            </div>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-[#0B0C0E] sm:text-5xl">
              Three steps. Zero cables.
            </h2>
          </div>
          <span className="label-spec text-[#5A5D64]">PHONE-ONLY PROVISIONING</span>
        </div>

        {/* Horizontal 3-step strip separated strictly by thin vertical 1px hairlines */}
        <div className="grid grid-cols-1 border-t border-b border-[#0B0C0E]/12 md:grid-cols-3 md:divide-x md:divide-[#0B0C0E]/12">
          {SETUP_STEPS.map((step) => (
            <div
              key={step.index}
              className="border-b border-[#0B0C0E]/12 py-8 last:border-b-0 md:border-b-0 md:px-8 md:first:pl-0 md:last:pr-0"
            >
              <div className="font-sans text-4xl font-bold tracking-[-0.04em] tabular-nums text-[#0B0C0E]">
                {step.index}
              </div>
              <h3 className="mt-5 text-xl font-semibold tracking-tight text-[#0B0C0E]">
                {step.title}
              </h3>
              <div className="label-spec mt-1.5 text-[#5A5D64]">{step.spec}</div>
              <p className="mt-4 text-sm leading-relaxed text-[#5A5D64]">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
