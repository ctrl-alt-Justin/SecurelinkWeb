import React from 'react';
import { SecureLinkLogo } from './SecureLinkLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 bg-[#08090A] py-20 text-[#F5F5F7]">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-16 md:grid-cols-12">
          <div className="md:col-span-6">
            <SecureLinkLogo theme="dark" />
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#7A7D85]">
              Discreet wearable anti-bullying smart badge pairing local Faster-Whisper and
              TagalogBERT inference with gated vocal-tone verification. Designed for Philippine
              schools under RA 10173 &amp; RA 10627.
            </p>
            <p className="label-spec mt-6 text-[#F5F5F7]">
              Colegio de Muntinlupa · BS Computer Engineering Capstone Project
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-6">
            <div>
              <div className="label-spec text-[#7A7D85]">Architecture</div>
              <ul className="mt-4 space-y-2.5 text-sm text-[#F5F5F7]/80">
                <li>
                  <a href="#hardware" className="transition-colors hover:text-white">
                    Hardware
                  </a>
                </li>
                <li>
                  <a href="#intelligence" className="transition-colors hover:text-white">
                    Intelligence
                  </a>
                </li>
                <li>
                  <a href="#privacy" className="transition-colors hover:text-white">
                    RA 10173 Privacy
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <div className="label-spec text-[#7A7D85]">Deployment</div>
              <ul className="mt-4 space-y-2.5 text-sm text-[#F5F5F7]/80">
                <li>
                  <a href="#setup" className="transition-colors hover:text-white">
                    3-Step Setup
                  </a>
                </li>
                <li>
                  <a href="#downloads" className="transition-colors hover:text-white">
                    Desktop Dashboard
                  </a>
                </li>
                <li>
                  <a href="#downloads" className="transition-colors hover:text-white">
                    Mobile Companion
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <div className="label-spec text-[#7A7D85]">Governance</div>
              <ul className="mt-4 space-y-2.5 text-sm text-[#7A7D85]">
                <li>RA 10173 &amp; RA 10627</li>
                <li>Fail-Closed Masked Media</li>
                <li>Audited Investigation Access</li>
                <li>Local-First + Gated Stage 2</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-12">
          <div className="display-monumental select-none font-bold tracking-[-0.04em] text-white/[0.06] uppercase">
            SecureLink
          </div>
          <div className="label-spec mt-6 flex flex-col justify-between gap-3 text-[#7A7D85] sm:flex-row">
            <span>© {new Date().getFullYear()} SecureLink · Colegio de Muntinlupa</span>
            <span>DISCREET PROTECTION · LOCAL INTELLIGENCE</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
