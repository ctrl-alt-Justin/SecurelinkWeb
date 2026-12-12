export interface HardwareChapter {
  id: string;
  index: string;
  label: string;
  title: string;
  specLine: string;
  body: string;
  secondarySpec: string;
  align: 'left' | 'right';
}

export const HARDWARE_CHAPTERS: HardwareChapter[] = [
  {
    id: 'form',
    index: '01',
    label: 'Chapter 01 — Form',
    title: 'Precision SLA Micro-Chassis.',
    specLine: '25.20 × 22.98 × 38.81 MM · FORMLABS FORM 4 TOUGH 1500 RESIN',
    body: 'Printed in matte Formlabs Tough 1500 Resin around a Seeed Studio XIAO ESP32S3 Sense (160 MHz). Streams across prioritized 3-way failover — USB CDC > Direct Wi-Fi WebSocket > BLE Companion Relay — with LittleFS offline recording and hardware/remote mute precedence.',
    secondarySpec: 'SEEED STUDIO XIAO ESP32S3 SENSE · 3-WAY FAILOVER + LITTLEFS',
    align: 'left',
  },
  {
    id: 'acoustic',
    index: '02',
    label: 'Chapter 02 — Acoustic & Optical Front-End',
    title: 'Speech-Gated Capture.',
    specLine: '16 KHZ PDM MICROPHONE · ON-DEVICE SPEEXDSP VAD',
    body: 'SpeexDSP Voice Activity Detection guards a ~1 s RAM pre-roll buffer so ambient noise never leaves the badge. The embedded OV3660 camera stays powered down (cameraReady = false), wakes strictly on TRIGGER:DANGER for 1 JPEG snapshot, and calls esp_camera_deinit() immediately to cut the 20 MHz XCLK.',
    secondarySpec: 'OV3660 OPTICS · SINGLE-SHOT TRIGGER + ESP_CAMERA_DEINIT()',
    align: 'right',
  },
  {
    id: 'intelligence',
    index: '03',
    label: 'Chapter 03 — Two-Stage Intelligence',
    title: 'Local First. Tone Verified.',
    specLine: 'FASTER-WHISPER + TAGALOGBERT · GATED GEMINI STAGE 2',
    body: 'Stage 1 runs locally on-host using Faster-Whisper (with Word Selector Trainer hotwords), fine-tuned TagalogBERT, and a 600 s sliding escalation window. Only flagged, slang-matched, or shouting clips pass stage2_gate to Gemini Flash-Lite vocal-tone verification (calm / joking / aggressive) with automatic Stage 1 offline fallback.',
    secondarySpec: '0 EXTERNAL CALLS FOR CALM SPEECH · CLOSED-LOOP WORD SELECTOR TRAINER',
    align: 'left',
  },
];

export interface LedgerRow {
  index: string;
  metric: string;
  title: string;
  detail: string;
}

export const PERFORMANCE_LEDGER: LedgerRow[] = [
  {
    index: '01',
    metric: '95.0%',
    title: 'Binary Harmful Accuracy',
    detail:
      'Verified on the 40-clip controlled USB benchmark (THREAT + DANGER, up from 92.5% Stage 1 only; 92.0% across the 50-clip combined set).',
  },
  {
    index: '02',
    metric: '0.0%',
    title: 'Playful-Banter False Flags',
    detail:
      'Stage 2 Gemini vocal-tone verification suppresses joking peer and gaming banter to 0.0% false positive rate across all normal/banter clips.',
  },
  {
    index: '03',
    metric: '0.0%',
    title: 'Median Word Error Rate',
    detail:
      '95.0% ASR acceptance on the 40-clip benchmark via bounded peak normalization, Faster-Whisper large-v3 with trainer hotwords, and Stage 2 refinement.',
  },
  {
    index: '04',
    metric: '3-Way',
    title: 'Resilient Transport Failover',
    detail:
      'Automatic priority across USB CDC, Direct Wi-Fi WebSocket (WIFI_PS_MAX_MODEM), BLE Companion Relay + Cloudflare Tunnel, and LittleFS offline buffering.',
  },
];
