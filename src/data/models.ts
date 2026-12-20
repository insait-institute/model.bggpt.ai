/**
 * Models served by the BgGPT API — the single place to edit model names and per-model settings.
 * Used by /docs: the model list, the code examples (DEFAULT_MODEL), the /v1/models example
 * response and the per-model watermark settings.
 *
 * Names are provisional and will change before the BgGPT 4 release.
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
    id: 'bggpt_4_gemma',
    base: { en: 'Based on Gemma', bg: 'Базиран на Gemma' },
    maxModelLen: 131072, // 128k tokens
    watermark: {
      // From the temperature × thinking study of gemma-4-31B-it-bg-GRPO-langfix-v2.
      everyday: { temperature: 0.6, thinking: 'off' },
      creative: { temperature: 0.6, thinking: 'on' },
      reasoning: { temperature: 1.0, thinking: 'on' },
      since: { en: '21 December 2026', bg: '21 декември 2026 г.' },
    },
  },
  {
    id: 'bggpt_4_qwen',
    base: { en: 'Based on Qwen', bg: 'Базиран на Qwen' },
    maxModelLen: 131072, // 128k tokens
    watermark: {
      // From the temperature × thinking study of Qwen3.8-27B-bg-GRPO-langfix.
      everyday: { temperature: 0.8, thinking: 'off' },
      creative: { temperature: 0.6, thinking: 'off' },
      reasoning: { temperature: 0.8, thinking: 'xhigh' },
      since: { en: '21 December 2026', bg: '21 декември 2026 г.' },
    },
  },
  {
    id: 'bggpt-gemma-3-27b-fp8',
    base: { en: 'BgGPT 3.0, based on Gemma 3 27B', bg: 'BgGPT 3.0, базиран на Gemma 3 27B' },
    maxModelLen: 65536,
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
