import type { ImageMetadata } from 'astro';

import imgDeepMind from '~/assets/images/news/deepmind-gemmaverse.png';
import imgGoogleDevBlog from '~/assets/images/news/google-devblog-gemma.png';
import imgCosmosThrace from '~/assets/images/news/cosmosthrace-bggpt.webp';
import imgEvn from '~/assets/images/news/evn.png';
import imgNao from '~/assets/images/news/nao.jpg';
import imgNraBg from '~/assets/images/news/nra-bg.png';
import imgNraEn from '~/assets/images/news/nra-en.png';
import imgBurgas from '~/assets/images/news/burgas.jpg';

export interface Article {
  title: string;
  description: string;
  href: string;
  /** Optional: cards without an image show the source name instead. */
  image?: ImageMetadata;
  source?: string;
}

export type Localized = { en: Article; bg: Article };

export type OrgId = 'nra' | 'nao' | 'burgas' | 'evn';

export interface NewsItem extends Localized {
  /** Unique id, e.g. 'cosmos-thrace-asr'. */
  id: string;
  /** Technical write-ups are also listed on /research ("Статии и разработки"). */
  technical?: boolean;
  /** Organisations this article is about — it is then also linked from their story on /impact. */
  orgs?: OrgId[];
}

/**
 * All news and mentions of BgGPT, newest first.
 * Every item is shown on /news ("В медиите"); items with `technical: true` also appear on /research.
 */
export const news: NewsItem[] = [
  {
    id: 'evn-voice-assistant',
    orgs: ['evn'],
    en: {
      title: 'Bulgarian AI Model BgGPT Powers EVN’s New Voice Assistant',
      description:
        'EVN, serving 1.7 million electricity customers, has integrated BgGPT into Eli, its new AI voice assistant that helps customers 24/7 with information about power outages and reporting disruptions.',
      href: 'https://insait.ai/bulgarian-ai-model-bggpt-powers-evns-new-voice-assistant/',
      image: imgEvn,
      source: 'INSAIT',
    },
    bg: {
      title: 'Българският езиков модел BgGPT захранва новия гласов асистент на EVN',
      description:
        'EVN, която обслужва 1,7 милиона клиенти, интегрира BgGPT в Ели – новия си гласов асистент, който 24/7 информира за прекъсвания на електрозахранването и приема сигнали за аварии.',
      href: 'https://insait.ai/bg/bulgarian-ai-model-bggpt-powers-evns-new-voice-assistant/',
      image: imgEvn,
      source: 'INSAIT',
    },
  },
  {
    id: 'nao-public-procurement',
    orgs: ['nao'],
    en: {
      title:
        'The Bulgarian National Audit Office to Introduce AI Developed by INSAIT in Public Procurement Audits Starting in 2027',
      description:
        'The National Audit Office and INSAIT launch ODIS, a project to integrate AI into the audit process. Its first module checks the legal compliance of public procurement procedures.',
      href: 'https://insait.ai/the-bulgarian-national-audit-office-to-introduce-artificial-intelligence-developed-by-insait-in-public-procurement-audits-starting-in-2027/',
      image: imgNao,
      source: 'INSAIT',
    },
    bg: {
      title: 'Сметната палата въвежда разработен от INSAIT изкуствен интелект при одитите на обществени поръчки',
      description:
        'Сметната палата и INSAIT стартират ОДИС – проект за интеграция на изкуствен интелект в одитния процес. Първият модул проверява законосъобразността на обществени поръчки.',
      href: 'https://insait.ai/bg/the-bulgarian-national-audit-office-to-introduce-artificial-intelligence-developed-by-insait-in-public-procurement-audits-starting-in-2027/',
      image: imgNao,
      source: 'INSAIT',
    },
  },
  {
    id: 'nra-adopts-ai',
    orgs: ['nra'],
    en: {
      title: 'The Bulgarian National Revenue Agency Adopts AI by INSAIT',
      description:
        'The NRA is adopting INSAIT’s AI system across all its organizational structures. After a successful pilot, it has entered expanded use by the Agency’s employees, in a secure environment.',
      href: 'https://insait.ai/the-bulgarian-national-revenue-agency-adopts-ai-by-insait/',
      image: imgNraEn,
      source: 'INSAIT',
    },
    bg: {
      title: 'НАП въвежда българския изкуствен интелект на INSAIT',
      description:
        'НАП внедрява система с изкуствен интелект на INSAIT във всичките си структури. След успешен пилотен период служителите на агенцията я използват в защитена среда.',
      href: 'https://insait.ai/bg/the-bulgarian-national-revenue-agency-adopts-ai-by-insait/',
      image: imgNraBg,
      source: 'INSAIT',
    },
  },
  {
    id: 'burgas-municipality',
    orgs: ['burgas'],
    en: {
      title:
        'INSAIT and Burgas Municipality in Strategic Partnership: Bulgarian AI Implemented in Local Administration for the First Time',
      description:
        'Burgas is the first municipality in the country to introduce BgGPT, which will be used to serve citizens and businesses in the coastal city.',
      href: 'https://insait.ai/insait-and-burgas-municipality/',
      image: imgBurgas,
      source: 'INSAIT',
    },
    bg: {
      title:
        'INSAIT и община Бургас в стратегическо партньорство: Българският изкуствен интелект е внедрен в местната администрация за първи път',
      description:
        'Община Бургас е първата в страната, която въвежда BgGPT – в обслужването на гражданите и бизнеса в крайбрежния град.',
      href: 'https://insait.ai/bg/insait-and-burgas-municipality/',
      image: imgBurgas,
      source: 'INSAIT',
    },
  },
  {
    id: 'cosmos-thrace-asr',
    technical: true,
    en: {
      title: "Robust Automatic Bulgarian Speech Recognition with INSAIT's BgGPT",
      description:
        "Cosmosthrace showcases how INSAIT's BgGPT powers robust automatic Bulgarian speech recognition, addressing limitations of default transcription models for Bulgarian.",
      href: 'https://cosmosthrace.com/resources/company-news/robust-automatic-bulgarian-speech-recognition-with-insaits-bggpt',
      image: imgCosmosThrace,
      source: 'Cosmos Thrace',
    },
    bg: {
      title: 'Надеждно автоматично разпознаване на българска реч с BgGPT на INSAIT',
      description:
        'Cosmosthrace демонстрира как BgGPT на INSAIT задвижва надеждно автоматично разпознаване на българска реч, преодолявайки ограниченията на стандартните модели за транскрипция.',
      href: 'https://cosmosthrace.com/resources/company-news/robust-automatic-bulgarian-speech-recognition-with-insaits-bggpt',
      image: imgCosmosThrace,
      source: 'Cosmos Thrace',
    },
  },
  {
    id: 'google-devblog-gemma',
    technical: true,
    en: {
      title: 'Beyond English: How Gemma Open Models Are Bridging the Language Gap',
      description:
        'Google Developers Blog post featuring BgGPT as an example of how Gemma open models are being used to build more inclusive LLMs that bridge the language gap.',
      href: 'https://developers.googleblog.com/en/building-more-inclusive-llms-using-gemma-open-models/',
      image: imgGoogleDevBlog,
      source: 'Google Developers Blog',
    },
    bg: {
      title: 'Отвъд английския: Как отворените модели Gemma преодоляват езиковата бариера',
      description:
        'Публикация в блога на Google за разработчици, представяща BgGPT като пример за това как отворените модели Gemma се използват за изграждане на по-приобщаващи LLM.',
      href: 'https://developers.googleblog.com/en/building-more-inclusive-llms-using-gemma-open-models/',
      image: imgGoogleDevBlog,
      source: 'Google Developers Blog',
    },
  },
  {
    id: 'deepmind-gemmaverse',
    technical: true,
    en: {
      title: 'INSAIT Creates Leading Bulgarian-First LLM with Gemma 2',
      description:
        'BgGPT featured in the official Google DeepMind GemmaVerse as a leading Bulgarian-first LLM built on Gemma 2, outperforming larger models in Bulgarian tasks.',
      href: 'https://deepmind.google/models/gemma/gemmaverse/insait/',
      image: imgDeepMind,
      source: 'Google DeepMind',
    },
    bg: {
      title: 'INSAIT създава водещ LLM за български с Gemma 2',
      description:
        'BgGPT е представен в официалния GemmaVerse на Google DeepMind като водещ LLM за български, надминаващ по-големи модели в задачи на български.',
      href: 'https://deepmind.google/models/gemma/gemmaverse/insait/',
      image: imgDeepMind,
      source: 'Google DeepMind',
    },
  },
];
