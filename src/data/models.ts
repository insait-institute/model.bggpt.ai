/**
 * Models served by the BgGPT API — the single place to edit model names and per-model settings.
 * Used by /docs: the model list, the code examples (DEFAULT_MODEL), the /v1/models example
 * response and the per-model watermark settings.
 *
 * Names are provisional and will change before the BgGPT 4 release.
 */

type L = { en: string; bg: string };

export interface SamplingPreset {
  temperature: number;
  min_p?: number;
}

export interface ApiModel {
  /** The id sent as `model` in API requests and returned by /v1/models. */
  id: string;
  /** What the model is built on, shown in the model list. */
  base: L;
  /** Context length, as `max_model_len` in /v1/models. */
  maxModelLen: number;
  /** Watermark: recommended sampling values and since when answers are watermarked. */
  watermark: {
    everyday: SamplingPreset;
    creative: SamplingPreset;
    /** null = not watermarked yet. */
    since: L | null;
  };
}

export const apiModels: ApiModel[] = [
  {
    id: 'bggpt_4_gemma',
    base: { en: 'Based on Gemma', bg: 'Базиран на Gemma' },
    maxModelLen: 65536, // TODO: placeholder — confirm
    watermark: {
      // TODO: placeholder values copied from bggpt-gemma-3-27b — confirm per model.
      everyday: { temperature: 0.3 },
      creative: { temperature: 0.5, min_p: 0.05 },
      since: null,
    },
  },
  {
    id: 'bggpt_4_qwen',
    base: { en: 'Based on Qwen', bg: 'Базиран на Qwen' },
    maxModelLen: 65536, // TODO: placeholder — confirm
    watermark: {
      // TODO: placeholder values copied from bggpt-gemma-3-27b — confirm per model.
      everyday: { temperature: 0.3 },
      creative: { temperature: 0.5, min_p: 0.05 },
      since: null,
    },
  },
  {
    id: 'bggpt-gemma-3-27b-fp8',
    base: { en: 'BgGPT 3.0, based on Gemma 3 27B', bg: 'BgGPT 3.0, базиран на Gemma 3 27B' },
    maxModelLen: 65536,
    watermark: {
      everyday: { temperature: 0.3 },
      creative: { temperature: 0.5, min_p: 0.05 },
      since: { en: '2 December 2026', bg: '2 декември 2026 г.' },
    },
  },
];

/** The model used in the code examples. */
export const DEFAULT_MODEL = apiModels[0];

/** Formats a preset as API parameters, e.g. "temperature=0.5, min_p=0.05". */
export const formatPreset = (p: SamplingPreset) =>
  Object.entries(p)
    .map(([k, v]) => `${k}=${v}`)
    .join(', ');
