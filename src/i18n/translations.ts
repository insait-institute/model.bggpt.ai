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
      text: 'A new family of agentic AI models that, on Bulgarian tasks, outperform open models up to 100× their size – capable and compact, available for free through an API and deployable on consumer hardware.',
      readMore: 'Read more',
      api: 'Get <span class="text-accent">API</span> Access',
      download: 'Download',
    },
    intro: {
      lead: '<strong>BgGPT</strong> is a series of free, open-weight AI models for the Bulgarian language. Built by <strong>INSAIT</strong> for Bulgarian citizens, businesses and institutions.',
      impact:
        'BgGPT is already used by government institutions, municipalities and companies in their everyday work: the models have been downloaded more than 450,000 times from Hugging Face, and the chat assistant has answered more than 12 million requests. BgGPT is an important step towards Bulgaria’s technological independence in AI – with sovereign models that know Bulgarian and stay under the control of those who use them.',
    },
    pillarsEyebrow: 'The advantages of BgGPT',
    pillars: [
      {
        icon: 'lucide:brain',
        title: 'Powerful',
        text: 'State-of-the-art performance on tasks related to Bulgaria, on par with or better than models that are 10–100× larger. Trained to reason directly in Bulgarian, with tool-use and multi-step task execution capabilities, enabling the development of AI agents and the automation of workflows.',
      },
      {
        icon: 'lucide:cpu',
        title: 'Cost-efficient',
        text: 'State-of-the-art results with models that run on a single consumer-grade GPU. Low hardware requirements significantly reduce deployment and operating costs, making advanced AI economically accessible at scale.',
      },
      {
        icon: 'lucide:shield-check',
        title: 'Sovereign',
        text: 'Run on-premises, on your own infrastructure, with full control over your data and independently of external AI service providers. Released under the permissive Apache 2.0 license, the models can be freely used and modified to build your own products and services without licensing fees.',
      },
    ],
    api: {
      title: 'Accessible BgGPT API',
      text: 'INSAIT gives citizens and organizations free API access to the latest BgGPT models for testing, pilot projects and light workloads. This way we support the adoption of AI and help projects start right away, without an upfront investment in hardware.',
      request: 'Get <span class="text-accent">API</span> Access',
      docs: 'API Documentation',
      download: 'Download from HuggingFace',
    },
  },
  bg: {
    title: 'Мощен и икономичен<br />изкуствен интелект за България',
    announcement: {
      text: 'Ново семейство агентни AI модели, които при задачи на български превъзхождат отворени модели, по-големи от тях до 100 пъти – способни и компактни, достъпни безплатно през API и подходящи за внедряване на потребителски хардуер.',
      readMore: 'Прочети повече',
      api: 'Заяви <span class="text-accent">API</span> достъп',
      download: 'Изтегли',
    },
    intro: {
      lead: '<strong>BgGPT</strong> е серия безплатни отворени AI модели за български език. Създадени от <strong>INSAIT</strong> за българските граждани, бизнес и институции.',
      impact:
        'BgGPT вече се използва от държавни институции, общини и компании в ежедневната им работа – моделите са изтеглени над 450 000 пъти от Hugging Face, а чат асистентът е отговорил на над 12 милиона заявки. BgGPT е важна стъпка към технологичната независимост на България в областта на изкуствения интелект – със суверенни модели, които знаят български и остават под контрола на организациите, които ги използват.',
    },
    pillarsEyebrow: 'Предимствата на BgGPT',
    pillars: [
      {
        icon: 'lucide:brain',
        title: 'Мощни',
        text: 'Постигат водещи резултати при задачи, свързани с България, съпоставими с или по-добри от тези на модели, които са 10–100 пъти по-големи. Разсъждават директно на български, използват инструменти и изпълняват многоетапни задачи, позволявайки разработването на AI агенти и автоматизацията на работни процеси.',
      },
      {
        icon: 'lucide:cpu',
        title: 'Икономични',
        text: 'Постигат водещи резултати с модели, които работят на една сравнително евтина потребителска видеокарта. Ниските хардуерни изисквания значително намаляват разходите за внедряване и експлоатация и позволяват широкомащабно използване на AI.',
      },
      {
        icon: 'lucide:shield-check',
        title: 'Суверенни',
        text: 'Работят локално, в собствената Ви инфраструктура, с пълен контрол върху данните и без зависимост от външни доставчици на AI услуги. Свободният лиценз Apache 2.0 позволява използване, модифициране и разработване на собствени продукти и услуги без лицензионни такси.',
      },
    ],
    api: {
      title: 'Достъпен BgGPT API',
      text: 'INSAIT предоставя на граждани и организации безплатен API достъп до най-новите BgGPT модели за тестове, пилотни проекти и работа при неголямо натоварване. Така подпомагаме навлизането на AI технологии и стартирането на проекти моментално, без нужда от начална инвестиция в хардуер.',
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
