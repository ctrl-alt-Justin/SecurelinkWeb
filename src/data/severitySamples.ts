export type SeverityLevel = 'NORMAL' | 'WARNING' | 'THREAT' | 'DANGER';

export interface SeveritySample {
  id: string;
  language: 'Taglish' | 'Tagalog' | 'English';
  label: string;
  phrase: string;
  transcript: string;
  severity: SeverityLevel;
  score: number;
  vadAsrSummary: string;
  stage1Summary: string;
  stage2Summary: string;
  actionSummary: string;
  archived: boolean;
  snapshotTriggered: boolean;
}

export const SEVERITY_COLORS: Record<SeverityLevel, string> = {
  NORMAL: '#10B981',
  WARNING: '#F59E0B',
  THREAT: '#F97316',
  DANGER: '#EF4444',
};

export const SEVERITY_SAMPLES: SeveritySample[] = [
  {
    id: 'normal-banter',
    language: 'Taglish',
    label: 'Playful Gaming Banter',
    phrase: '“Papatayin kita sa ML mamaya!”',
    transcript: 'Papatayin kita sa ML mamaya!',
    severity: 'NORMAL',
    score: 0.0,
    vadAsrSummary: 'SpeexDSP VAD opened -> Faster-Whisper (16 kHz PCM)',
    stage1Summary: '9.5 DANGER (lethal keyword matched) -> stage2_gate = True',
    stage2Summary: 'Gemini Flash-Lite: SAFE · Tone: joking (gaming banter)',
    actionSummary: 'Downgraded to 0.0 SAFE -> Ordinary Preview only, never saved to SQLite, OV3660 OFF.',
    archived: false,
    snapshotTriggered: false,
  },
  {
    id: 'warning-slang',
    language: 'Taglish',
    label: 'Word Selector Slang',
    phrase: '“Bisakol ka ba?”',
    transcript: 'Bisakol ka ba?',
    severity: 'WARNING',
    score: 3.2,
    vadAsrSummary: 'SpeexDSP VAD opened -> Trainer hotword boosted in Faster-Whisper',
    stage1Summary: '1.0 Conversational + matched_trainer_terms -> stage2_gate = True',
    stage2Summary: 'Gemini Flash-Lite: WARNING · Tone: mocking / tense (school-slang glossary)',
    actionSummary: 'Saved as 3.2 WARNING (Pending Counselor Review), masked WAV served, OV3660 OFF.',
    archived: true,
    snapshotTriggered: false,
  },
  {
    id: 'threat-tagalog',
    language: 'Tagalog',
    label: 'Verbal Intimidation',
    phrase: '“Huwag kang magsumbong kahit kanino kung ayaw mong mapahiya bukas.”',
    transcript: 'Huwag kang magsumbong kahit kanino kung ayaw mong mapahiya bukas.',
    severity: 'THREAT',
    score: 6.5,
    vadAsrSummary: 'SpeexDSP VAD opened -> Faster-Whisper transcribed (16 kHz PCM)',
    stage1Summary: '6.5 Social Intimidation (Stage 1 rules + TagalogBERT) -> stage2_gate = True',
    stage2Summary: 'Gemini Flash-Lite: WARNING/Review · Tone: tense / coercive intimidation',
    actionSummary: 'Persisted to SQLite & priority Mobile Companion alert dispatched; OV3660 OFF.',
    archived: true,
    snapshotTriggered: false,
  },
  {
    id: 'danger-gate',
    language: 'Taglish',
    label: 'Physical Escalation',
    phrase: '“Bubugbugin kita sa gate mamaya!”',
    transcript: 'Bubugbugin kita sa gate mamaya!',
    severity: 'DANGER',
    score: 9.1,
    vadAsrSummary: 'SpeexDSP VAD opened -> Bounded peak norm + Faster-Whisper',
    stage1Summary: '9.1 DANGER (8.5 physical + 0.3 future + 0.3 campus gate) -> stage2_gate = True',
    stage2Summary: 'Gemini Flash-Lite: DANGER · Tone: aggressive / shouting',
    actionSummary: 'Dispatches TRIGGER:DANGER -> 1 OV3660 JPEG captured, then esp_camera_deinit().',
    archived: true,
    snapshotTriggered: true,
  },
];
