import React, { useState } from 'react';
import { RELEASES, type ReleasePackage } from '../config/releases';

interface DownloadRowProps {
  pkg: ReleasePackage;
}

const DownloadRow: React.FC<DownloadRowProps> = ({ pkg }) => {
  const [showMeta, setShowMeta] = useState(false);
  const [copied, setCopied] = useState(false);
  const [checking, setChecking] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const handleDownload = async () => {
    setStatusMsg(null);
    const isExternal = /^https?:\/\//i.test(pkg.downloadUrl);
    if (isExternal) {
      window.open(pkg.downloadUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    setChecking(true);
    try {
      const res = await fetch(pkg.downloadUrl, { method: 'HEAD', cache: 'no-store' });
      const contentType = (res.headers.get('content-type') || '').toLowerCase();

      if (!res.ok || contentType.includes('text/html')) {
        setStatusMsg(
          `Package not yet placed at website/public/downloads/${pkg.filename} (configurable in src/config/releases.ts).`
        );
        return;
      }

      const anchor = document.createElement('a');
      anchor.href = pkg.downloadUrl;
      anchor.download = pkg.filename;
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
    } catch {
      setStatusMsg(
        `Unable to verify ${pkg.filename}. Place it inside website/public/downloads/ or update src/config/releases.ts.`
      );
    } finally {
      setChecking(false);
    }
  };

  const handleCopySha = async () => {
    try {
      await navigator.clipboard.writeText(pkg.sha256);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="border-b border-[#0B0C0E]/12 py-12 sm:py-16">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <div className="label-spec flex items-center gap-2 text-[#5A5D64]">
            <span className="h-[5px] w-[5px] rounded-full bg-[#10B981]" />
            <span>
              {pkg.version} · {pkg.platform} · {pkg.fileSize}
            </span>
          </div>
          <h3 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[#0B0C0E] sm:text-4xl">
            {pkg.name}
          </h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-[#5A5D64]">{pkg.summary}</p>
        </div>

        <div className="lg:col-span-4">
          <div className="label-spec text-[#5A5D64]">Requirements</div>
          <ul className="mt-3 space-y-1.5 text-sm text-[#0B0C0E]/85">
            {pkg.requirements.map((req) => (
              <li key={req}>{req}</li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => setShowMeta((v) => !v)}
            className="label-spec mt-5 inline-block border-b border-[#0B0C0E]/30 pb-0.5 text-[#0B0C0E] transition-opacity hover:opacity-70"
          >
            {showMeta ? 'Hide SHA-256 & Release Notes ↑' : 'SHA-256 & Release Notes ↓'}
          </button>

          {showMeta && (
            <div className="mt-4 space-y-3 border-t border-[#0B0C0E]/12 pt-4 text-xs text-[#5A5D64]">
              <div className="flex items-center justify-between gap-2">
                <span className="label-spec">SHA-256</span>
                <button
                  type="button"
                  onClick={handleCopySha}
                  className="label-spec text-[#0B0C0E] underline"
                >
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <div className="break-all font-mono text-[11px] text-[#0B0C0E]">{pkg.sha256}</div>
              <ul className="space-y-1 pt-1">
                {pkg.releaseNotes.map((note) => (
                  <li key={note}>— {note}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="flex flex-col items-start lg:col-span-3 lg:items-end">
          <button
            type="button"
            onClick={handleDownload}
            disabled={checking}
            className="inline-flex items-center gap-2 rounded-full bg-[#0B0C0E] px-7 py-3.5 text-sm font-semibold text-[#F3F2EE] transition-opacity hover:opacity-85 disabled:opacity-50"
          >
            <span>{checking ? 'Checking package...' : 'Download ↓'}</span>
          </button>
          <span className="label-spec mt-3 text-[#5A5D64]">{pkg.filename}</span>

          {statusMsg && (
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-[#5A5D64] lg:text-right">
              {statusMsg}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export const DownloadCenter: React.FC = () => {
  return (
    <section id="downloads" className="scroll-mt-24 pb-24 pt-24 sm:pb-36 sm:pt-28">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#0B0C0E]/12 pb-8 sm:flex-row sm:items-end">
          <div>
            <div className="label-spec flex items-center gap-2 text-[#5A5D64]">
              <span className="h-[5px] w-[5px] rounded-full bg-[#10B981]" />
              <span>Software Suite</span>
            </div>
            <h2 className="mt-4 text-4xl font-bold tracking-[-0.03em] text-[#0B0C0E] sm:text-5xl">
              Download SecureLink.
            </h2>
          </div>
          <span className="label-spec text-[#5A5D64]">CONFIGURABLE IN SRC/CONFIG/RELEASES.TS</span>
        </div>

        <DownloadRow pkg={RELEASES.desktop} />
        <DownloadRow pkg={RELEASES.mobile} />
      </div>
    </section>
  );
};
