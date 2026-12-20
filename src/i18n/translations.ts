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
    title: 'Powerful and cost-efficient<br />AI for Bulgaria',
    announcement: {
      text: 'A new family of agentic AI models that outperform many larger open models in the Bulgarian context – capable and compact, available through an API and deployable on consumer hardware.',
      readMore: 'Read more',
      api: 'Get <span class="text-accent">API</span> Access',
      download: 'Download',
    },
    intro: {
      lead: '<strong>BgGPT</strong> is a series of free, open AI models for the Bulgarian language. Built by <strong>INSAIT</strong> for Bulgarian citizens, businesses and institutions.',
      impact:
        'With over 450,000 downloads so far, BgGPT is already used by government institutions, municipalities and companies in their everyday work. BgGPT is an important step towards Bulgaria’s technological independence in AI – with sovereign models that know Bulgarian and stay under the control of those who use them.',
    },
    pillarsEyebrow: 'The advantages of BgGPT',
    pillars: [
      {
        icon: 'tabler:box',
        title: 'Compact',
        text: 'Powerful and capable, yet compact: highly optimized versions run locally, on your own infrastructure, with full control of your data. Free under Apache 2.0, commercial use included.',
      },
      {
        icon: 'tabler:bulb',
        title: 'Intelligent',
        text: 'Specialized for the Bulgarian context – from legislation and law to history, culture and school exams – while keeping the intelligence and knowledge of the models they build on. The highest average score among all evaluated open-weight models on Bulgaria-related tasks.',
      },
      {
        icon: 'tabler:tool',
        title: 'Capable',
        text: 'Reason, use tools and carry out multi-step tasks – a foundation for AI agents and workflow automation in business, administration, law and education.',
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
    title: 'Мощен и икономичен<br />изкуствен интелект за България',
    announcement: {
      text: 'Ново семейство агентни AI модели, които превъзхождат много по-големи отворени модели в българския контекст – способни и компактни, достъпни през API и подходящи за внедряване на потребителски хардуер.',
      readMore: 'Прочети повече',
      api: 'Заяви <span class="text-accent">API</span> достъп',
      download: 'Изтегли',
    },
    intro: {
      lead: '<strong>BgGPT</strong> е серия безплатни отворени AI модели за български език. Създадени от <strong>INSAIT</strong> за българските граждани, бизнес и институции.',
      impact:
        'С над 450 000 изтегляния досега BgGPT вече се използва от държавни институции, общини и компании в ежедневната им работа. BgGPT е важна стъпка към технологичната независимост на България в областта на изкуствения интелект – със суверенни модели, които знаят български и остават под контрола на организациите, които ги използват.',
    },
    pillarsEyebrow: 'Предимствата на BgGPT',
    pillars: [
      {
        icon: 'tabler:box',
        title: 'Компактни',
        text: 'Освен мощни и способни, моделите са и компактни – силно оптимизираните им версии работят локално, в собствената Ви инфраструктура, с пълен контрол върху данните. Свободен лиценз Apache 2.0, включително за търговски цели.',
      },
      {
        icon: 'tabler:bulb',
        title: 'Интелигентни',
        text: 'Специализирани за българския контекст – от законодателство и право до история, култура и матури – като запазват интелигентността и знанията на базовите модели. Най-висок среден резултат сред всички оценени модели с отворени тегла при задачи, свързани с България.',
      },
      {
        icon: 'tabler:tool',
        title: 'Способни',
        text: 'Разсъждават логически, използват инструменти и изпълняват многоетапни задачи – основа за AI агенти и автоматизация в бизнеса, администрацията, правото и образованието.',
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
