/**
 * Models served by the BgGPT API — the single place to edit model names and per-model settings.
 * Used by /docs: the model list, the code examples (DEFAULT_MODEL), the /v1/models example
 * response and the per-model watermark settings.
 */

type L = { en: string; bg: string };

/** Thinking: off or on, or the effort level for models that have levels. */
export type Thinking = 'off' | 'on' | 'low' | 'medium' | 'xhigh';

export interface SamplingPreset {
  temperature: number;
  min_p?: number;
  /** Leave out for models without thinking. */
  thinking?: Thinking;
}

export interface ApiModel {
  /** The id sent as `model` in API requests and returned by /v1/models. */
  id: string;
  /** What the model is built on, shown in the model list. */
  base: L;
  /** Context length, as `max_model_len` in /v1/models. */
  maxModelLen: number;
  /** A sentence on what the model is good at, shown in the model list. */
  summary: L;
  /** Recommended temperatures for answer quality — separate from the watermark values below. */
  recommended: { temperature: number; use: L }[];
  /** Watermark: recommended sampling values per prompt type and since when answers are watermarked. */
  watermark: {
    everyday: SamplingPreset;
    creative: SamplingPreset;
    /** null = no recommendation for reasoning prompts (shown as a dash). */
    reasoning: SamplingPreset | null;
    /** null = not watermarked yet. */
    since: L | null;
  };
}

export const apiModels: ApiModel[] = [
  {
    id: 'BgGPT-4-Q3.8-27B',
    base: { en: 'BgGPT 4, based on Qwen 3.8 27B', bg: 'BgGPT 4, базиран на Qwen 3.8 27B' },
    maxModelLen: 131072, // 128k tokens
    summary: {
      en: 'A strong agentic model, good at tasks that need knowledge and reasoning, and at writing Bulgarian text.',
      bg: 'Силен агентен модел, добър в задачи, изискващи знания, разсъждения, както и за създаване на текстове на български език.',
    },
    recommended: [
      { temperature: 0.6, use: { en: 'everyday and creative tasks', bg: 'обичайни и творчески задачи' } },
      { temperature: 0.2, use: { en: 'maximum language quality', bg: 'максимално езиково качество' } },
    ],
    watermark: {
      // From the temperature × thinking study of Qwen3.8-27B-bg-GRPO-langfix.
      everyday: { temperature: 0.8, thinking: 'off' },
      creative: { temperature: 0.6, thinking: 'off' },
      reasoning: { temperature: 0.8, thinking: 'xhigh' },
      since: { en: '21 December 2026', bg: '21 декември 2026 г.' },
    },
  },
  {
    id: 'BgGPT-4-G4-31B',
    base: { en: 'BgGPT 4, based on Gemma 4 31B', bg: 'BgGPT 4, базиран на Gemma 4 31B' },
    maxModelLen: 131072, // 128k tokens
    summary: {
      en: 'Also a strong agentic model, close to BgGPT-4-Q3.8-27B, and good at writing Bulgarian text.',
      bg: 'Също силен агентен модел, близък до качествата на BgGPT-4-Q3.8-27B, добър за създаване на текстове на български език.',
    },
    recommended: [{ temperature: 0.6, use: { en: 'all tasks', bg: 'всички задачи' } }],
    watermark: {
      // From the temperature × thinking study of gemma-4-31B-it-bg-GRPO-langfix-v2.
      everyday: { temperature: 0.6, thinking: 'off' },
      creative: { temperature: 0.6, thinking: 'on' },
      reasoning: { temperature: 1.0, thinking: 'on' },
      since: { en: '21 December 2026', bg: '21 декември 2026 г.' },
    },
  },
  {
    id: 'bggpt-gemma-3-27b-fp8',
    base: { en: 'BgGPT 3.0, based on Gemma 3 27B', bg: 'BgGPT 3.0, базиран на Gemma 3 27B' },
    maxModelLen: 65536,
    summary: {
      en: 'The previous generation, still available.',
      bg: 'Предишното поколение, все още достъпно.',
    },
    // 0.2 is the value from the BgGPT 3 model card on HuggingFace and the first version of these docs.
    recommended: [{ temperature: 0.2, use: { en: 'all tasks', bg: 'всички задачи' } }],
    watermark: {
      everyday: { temperature: 0.3 },
      creative: { temperature: 0.5, min_p: 0.05 },
      reasoning: { temperature: 0.3 },
      since: { en: '2 December 2026', bg: '2 декември 2026 г.' },
    },
  },
];

/** The model used in the code examples. */
export const DEFAULT_MODEL = apiModels[0];

/** Formats a preset's sampling values as API parameters, e.g. "temperature=0.5, min_p=0.05" (thinking is shown apart). */
export const formatPreset = (p: SamplingPreset) =>
  Object.entries(p)
    .filter(([k]) => k !== 'thinking')
    .map(([k, v]) => `${k}=${Number.isInteger(v) ? Number(v).toFixed(1) : v}`)
    .join(', ');
