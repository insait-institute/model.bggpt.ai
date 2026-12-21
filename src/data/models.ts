/**
 * Models served by the BgGPT API — the single place to edit model names and per-model settings.
 * Used by /docs: the model list, the code examples (DEFAULT_MODEL), the /v1/models example
 * response, the thinking levels and the per-model watermark settings.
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
  /** For a -long variant: the id of the model it extends; it shares that model's recommendations. */
  longOf?: string;
  /** True if the model takes no image input through the API; noted in the model list. */
  noImageInput?: boolean;
  /**
   * The `reasoning_effort` values the API accepts for this model: "none" turns thinking off, and any
   * other value is rejected with 400. 'on-off' = no levels: "none" turns thinking off; "low", "medium", "high"
   * or leaving it out turn it on.
   * null = the model does not think (left out of the thinking table).
   */
  reasoningEfforts: string[] | 'on-off' | null;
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

const baseModels: ApiModel[] = [
  {
    id: 'BgGPT-4-Q3.8-27B',
    // Checked against the live API on 20 December 2026; the -long variant accepts the same.
    reasoningEfforts: ['none', 'low', 'medium', 'xhigh'],
    maxModelLen: 32768, // 32k tokens; BgGPT-4-Q3.8-27B-long takes 128k
    summary: {
      en: 'A general-purpose agentic model adapted to the Bulgarian context, especially strong at tasks that call for knowledge, logical reasoning, programming, information analysis and planning. Very well suited to writing Bulgarian text.',
      bg: 'Универсален агентен модел, адаптиран към българския контекст, който се отличава с особено силно представяне при задачи, изискващи знания, логически разсъждения, програмиране, анализ на информация и планиране. Много подходящ за създаване на текстове на български език.',
    },
    recommended: [
      { temperature: 0.6, use: { en: 'general and creative tasks', bg: 'общи и творчески задачи' } },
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
    noImageInput: true,
    // Gemma 4 thinks or does not, with no levels: "none" turns thinking off; "low", "medium", "high" or leaving
    // reasoning_effort out all turn it on.
    reasoningEfforts: 'on-off',
    maxModelLen: 32768, // 32k tokens; BgGPT-4-G4-31B-long takes 128k
    summary: {
      en: 'A strong agentic model adapted to the Bulgarian context, very good at information analysis and working with external tools. Very well suited to writing and editing Bulgarian text.',
      bg: 'Силен агентен модел, адаптиран към българския контекст, който се справя много добре със задачи, включващи анализ на информация и работа с външни инструменти. Много подходящ за създаване и редактиране на текстове на български език.',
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
    reasoningEfforts: null,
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

/** The -long variant of a model: the same model with a 128k-token context, and the same recommendations. */
const longVariant = (m: ApiModel): ApiModel => ({
  ...m,
  id: `${m.id}-long`,
  longOf: m.id,
  maxModelLen: 131072, // 128k tokens
  summary: {
    en: `${m.id} with up to 128k tokens of context.`,
    bg: `${m.id} с контекст до 128k токена.`,
  },
});

/** Every model: the BgGPT 4 models, then their -long variants, then BgGPT 3. */
const bggpt4 = baseModels.filter((m) => m.id.startsWith('BgGPT-4-'));
export const apiModels: ApiModel[] = [
  ...bggpt4,
  ...bggpt4.map(longVariant),
  ...baseModels.filter((m) => !bggpt4.includes(m)),
];

/** The BgGPT 4 release post, per language. */
// The Bulgarian post is hidden for now, so Bulgarian pages link to the English one.
export const MODELS_POST_HREF = { en: '/blog/bggpt-4-release-en', bg: '/blog/bggpt-4-release-en' };

/** The model used in the code examples. */
export const DEFAULT_MODEL = apiModels[0];

/** Formats a preset's sampling values as API parameters, e.g. "temperature=0.5, min_p=0.05" (thinking is shown apart). */
export const formatPreset = (p: SamplingPreset) =>
  Object.entries(p)
    .filter(([k]) => k !== 'thinking')
    .map(([k, v]) => `${k}=${Number.isInteger(v) ? Number(v).toFixed(1) : v}`)
    .join(', ');
