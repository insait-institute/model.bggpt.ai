export type Lang = 'en' | 'bg';

export const nav = {
  en: {
    links: ['Blog', 'In the News', 'About the Models', 'Documentation'],
    cta: 'BgGPT Chat',
  },
  bg: {
    links: ['Блог', 'В медиите', 'Повече за моделите', 'Документация'],
    cta: 'Чат с BgGPT',
  },
};

export const footer = {
  en: {
    resources: 'Resources',
    research: 'Research',
    blog: 'Blog',
    news: 'News',
    huggingFaceModels: 'HuggingFace Models',
    apiDocs: 'API Docs',
    apiAccess: 'API Access',
    insait: 'INSAIT',
    aboutInsait: 'About INSAIT',
    contact: 'Contact',
    footNote:
      '&copy; <a href="https://insait.ai">INSAIT</a> 2026. All rights reserved.<br />Synergy Tower, 111P Tsarigradsko Shose Blvd, 1784 Sofia, Bulgaria<br />Contact: <a href="mailto:bggpt@insait.ai">bggpt@insait.ai</a>',
  },
  bg: {
    resources: 'Ресурси',
    research: 'Изследвания',
    blog: 'Блог',
    news: 'Новини',
    huggingFaceModels: 'HuggingFace модели',
    apiDocs: 'API документация',
    apiAccess: 'API достъп',
    insait: 'INSAIT',
    aboutInsait: 'За INSAIT',
    contact: 'Контакт',
    footNote:
      '&copy; <a href="https://insait.ai">INSAIT</a> 2026. Всички права запазени.<br />Synergy Tower, бул. Цариградско шосе 111Р, 1784 София, България',
  },
};

// Home page copy. New copy is DRAFT — please review (esp. the impact sentences and the three pillars).
export const home = {
  en: {
    title: 'State-of-the-art AI for<br />Bulgarian Language',
    announcement: {
      text: 'The best agentic AI models for working in Bulgarian – free to download and integrate, and also available through an API.',
      readMore: 'Read more',
      api: 'Get <span class="text-accent">API</span> Access',
      download: 'Download',
    },
    intro: {
      lead: '<strong>BgGPT</strong> is a series of open AI models for the Bulgarian language. Built by <strong>INSAIT</strong> for Bulgarian citizens, businesses and institutions.',
      impact:
        'Government institutions, municipalities and companies already use BgGPT in their everyday work. It speeds up the AI transformation of Bulgaria’s public and business sector – with models that speak Bulgarian and stay under the control of those who use them.',
    },
    pillarsEyebrow: 'The advantages of BgGPT',
    pillars: [
      {
        icon: 'tabler:box',
        title: 'Compact',
        text: 'Carefully optimized to run fast and efficiently – even on consumer hardware.',
      },
      {
        icon: 'tabler:bulb',
        title: 'Intelligent',
        text: 'Trained on the Bulgarian context – language, literature, history and culture. Leading on every Bulgarian task: ahead of all open models in their class and even of open models up to 100× larger.',
      },
      {
        icon: 'tabler:tool',
        title: 'Capable',
        text: 'We build BgGPT on strong base models and train them without losing their capabilities.',
      },
    ],
    api: {
      title: 'Accessible BgGPT API',
      text: 'INSAIT gives citizens and organizations free access to the latest BgGPT 4 models for testing, pilot projects and light workloads. This way it supports the adoption of AI and helps industry start projects without an upfront investment in expensive hardware.',
      request: 'Get <span class="text-accent">API</span> Access',
      docs: 'API Documentation',
      download: 'Download from HuggingFace',
    },
  },
  bg: {
    title: 'Водещ изкуствен интелект за<br />български език',
    announcement: {
      text: 'Най-добрите агентни AI модели за работа на български език – свободни за изтегляне и интеграция, както и през API.',
      readMore: 'Прочети повече',
      api: 'Заяви <span class="text-accent">API</span> достъп',
      download: 'Изтегли',
    },
    intro: {
      lead: '<strong>BgGPT</strong> е серия отворени AI модели за български език. Създадени от <strong>INSAIT</strong> за българските граждани, бизнес и институции.',
      impact:
        'Държавни институции, общини и компании вече използват BgGPT в ежедневната си работа. Моделите ускоряват AI трансформацията на публичния и бизнес сектора в България – с изкуствен интелект, който говори български и остава под контрола на организациите, които го използват.',
    },
    pillarsEyebrow: 'Предимствата на BgGPT',
    pillars: [
      {
        icon: 'tabler:box',
        title: 'Компактни',
        text: 'Внимателно оптимизирани, за да работят бързо и ефективно – дори на потребителски хардуер.',
      },
      {
        icon: 'tabler:bulb',
        title: 'Интелигентни',
        text: 'Обучени върху българския контекст – език, литература, история и култура. Водещи във всички задачи на български: изпреварват всички отворени модели в своя клас и дори отворени модели до 100 пъти по-големи.',
      },
      {
        icon: 'tabler:tool',
        title: 'Способни',
        text: 'Изграждаме BgGPT върху силни базови модели и ги обучаваме, без да губят своите възможности.',
      },
    ],
    api: {
      title: 'Достъпен BgGPT API',
      text: 'INSAIT предоставя на граждани и организации безплатен достъп до най-новите BgGPT 4 модели за тестове, пилотни проекти и работа при неголямо натоварване. Така подпомага навлизането на AI технологии и стартирането на проекти в индустрията без нужда от начална инвестиция в скъп хардуер.',
      request: 'Заяви <span class="text-accent">API</span> достъп',
      docs: 'Документация на API',
      download: 'Изтегли от HuggingFace',
    },
  },
};

export const apiAccess = {
  en: {
    title: 'Access BgGPT Models',
    subtitle: 'Get started with the latest BgGPT models — available via API or direct download on HuggingFace.',
    ctaApi: 'Get API Access',
    ctaHuggingFace: 'Download on HuggingFace',
  },
  bg: {
    title: 'Достъп до BgGPT модели',
    subtitle: 'Започнете с най-новите BgGPT модели — достъпни чрез API или за директно изтегляне от HuggingFace.',
    ctaApi: 'API достъп',
    ctaHuggingFace: 'Изтегляне от HuggingFace',
  },
};

// Client-side translations map for nav and UI elements with data-i18n attributes
export const clientTranslations: Record<string, Record<string, string>> = {
  en: {
    ...nav.en.links.reduce((acc, text, i) => ({ ...acc, [`nav.${i}`]: text }), {}),
    'nav.cta': nav.en.cta,
  },
  bg: {
    ...nav.bg.links.reduce((acc, text, i) => ({ ...acc, [`nav.${i}`]: text }), {}),
    'nav.cta': nav.bg.cta,
  },
};
