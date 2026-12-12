export interface ReleasePackage {
  id: 'desktop' | 'mobile';
  name: string;
  platform: string;
  packageFormat: string;
  version: string;
  releaseDate: string;
  fileSize: string;
  /**
   * Relative path inside website/public/ (e.g. '/downloads/SecureLink_Desktop_Setup_v2.0.exe')
   * or an external CDN / GitHub Release URL.
   */
  downloadUrl: string;
  filename: string;
  sha256: string;
  summary: string;
  requirements: string[];
  releaseNotes: string[];
}

export const RELEASES: Record<'desktop' | 'mobile', ReleasePackage> = {
  desktop: {
    id: 'desktop',
    name: 'SecureLink Desktop Dashboard',
    platform: 'Windows 10 / 11 (64-bit)',
    packageFormat: '.EXE',
    version: 'v2.0.0',
    releaseDate: '2026-10-21',
    fileSize: '11.2 MB (Setup Installer)',
    downloadUrl: '/downloads/SecureLink_Desktop_Setup_v2.0.exe',
    filename: 'SecureLink_Desktop_Setup_v2.0.exe',
    sha256: '78dcf0c9a8b815421806fd6901170c06167281504e26a0945f6349597f0dc45f',
    summary:
      'Local FastAPI AI host (Faster-Whisper + TagalogBERT + optional NSNet2 & gated Gemini Stage 2 verifier) paired with the Flutter Desktop incident review dashboard, Word Selector Trainer, and 90-second QR/8-digit mobile pairing.',
    requirements: [
      'Windows 10 (21H2+) or Windows 11 64-bit',
      '8 GB RAM minimum (16 GB + NVIDIA CUDA GPU recommended for Faster-Whisper large-v3)',
      '2.4 GHz Wi-Fi LAN or USB CDC link for smart badge telemetry',
      'Optional GEMINI_API_KEY for Stage 2 vocal-tone verification (automatic Stage 1 offline fallback)',
    ],
    releaseNotes: [
      'Stage 1 local Faster-Whisper + TagalogBERT fusion with gated Stage 2 Gemini Flash-Lite vocal-tone verification',
      'Closed-loop Word Selector Trainer feeding custom school slang into ASR hotwords, stage2_gate, and Stage 2 glossary',
      'Fail-closed masked media (silent WAVs & black JPEGs) with loopback-only audited Investigation Access',
      '90-second single-use QR & 8-digit RBAC pairing with self-healing Cloudflare Quick Tunnel',
    ],
  },
  mobile: {
    id: 'mobile',
    name: 'SecureLink Mobile Companion',
    platform: 'Android 10+ (ARM64)',
    packageFormat: '.APK',
    version: 'v2.0-rev1',
    releaseDate: '2026-12-06',
    fileSize: '66.8 MB',
    downloadUrl: '/downloads/SecureLink-Mobile-Latest.apk',
    filename: 'SecureLink-Mobile-Latest.apk',
    sha256: '8a9259b576ad8e8ba113e246ddf25edb1d4dffde646e27ce79e9637eb6f64ba2',
    summary:
      'Android guardian & responder companion featuring QR/8-digit dashboard pairing, BLE 5.0 Wi-Fi provisioning for SecureLink-XXXX badges, BleKeepAliveService, offline remote mute, and auto-switching LAN/Quick Tunnel sync.',
    requirements: [
      'Android 10 (API 29) or newer',
      'Bluetooth Low Energy (BLE 4.2+) for SecureLink-XXXX badge provisioning & relay',
      'Camera permission for 90-second QR dashboard pairing',
      'Allow installation from trusted local APK source',
    ],
    releaseNotes: [
      'Phone-only BLE GATT Wi-Fi provisioning for SecureLink-XXXX badges with zero USB cables',
      'Added BleKeepAliveService foreground service and offline remote mute command sync',
      '15-second background watchdog auto-switching between local campus Wi-Fi and Cloudflare Quick Tunnel',
      'Cryptographic 32-byte authorization tokens stored via flutter_secure_storage with RBAC roles',
    ],
  },
};
