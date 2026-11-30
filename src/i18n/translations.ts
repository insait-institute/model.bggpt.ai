export type Lang = 'en' | 'bg';

export const nav = {
  en: {
    links: ['Impact', 'In the News', 'About the Models', 'Documentation'],
    cta: 'Contact Us',
  },
  bg: {
    links: ['Ефектът от BgGPT', 'В медиите', 'Повече за моделите', 'Документация'],
    cta: 'Свържете се',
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
      '&copy; <a href="https://insait.ai">INSAIT</a> 2026. All rights reserved.<br />Synergy Tower, 111P Tsarigradsko Shose Blvd, 1784 Sofia, Bulgaria',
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

export const hero = {
  en: {
    title: 'State-of-the-art AI for<br />Bulgarian Language',
    subtitle:
      '<strong>BgGPT</strong> — open multimodal AI models for Bulgarian. Fast, smart, and capable — built by INSAIT for Bulgarian citizens, institutions, and organizations. Read more about the BgGPT 4.0 models in our blog <a href="/research#blog" class="font-medium text-accent underline decoration-accent/40 underline-offset-[3px] hover:decoration-accent">here</a>.',
    cta: 'Get API Access',
    ctaSecondary: 'Download from HuggingFace',
  },
  bg: {
    title: 'Водещ изкуствен интелект за<br />български език',
    subtitle:
      '<strong>BgGPT</strong> — отворени мултимодални AI модели за български. Бързи, интелигентни и способни — създадени от INSAIT за българските граждани и институции. Повече за BgGPT 4.0 моделите прочетете в блога <a href="/research#blog" class="font-medium text-accent underline decoration-accent/40 underline-offset-[3px] hover:decoration-accent">тук</a>.',
    cta: 'Заяви API достъп',
    ctaSecondary: 'Изтегли от HuggingFace',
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

// Home: "model family" section. DRAFT copy — please review.
export const modelFamily = {
  en: {
    eyebrow: 'The BgGPT model family',
    title: 'Open models that run on your terms',
    intro:
      'BgGPT is a family of open language models built for Bulgarian. Every model can run entirely on your own infrastructure, and the new BgGPT 4 series adds stronger tool use and image understanding.',
    features: [
      {
        icon: 'tabler:shield-lock',
        title: 'Data sovereignty',
        text: 'All BgGPT models have open weights and can be deployed locally, on your own servers or in a private cloud. Your data stays inside your organization, with no dependence on foreign providers.',
      },
      {
        icon: 'tabler:tool',
        title: 'Tool use',
        text: 'BgGPT 4 calls functions and connects to external systems, making it a solid foundation for agents and for automating real-world workflows.',
      },
      {
        icon: 'tabler:photo-scan',
        title: 'Image understanding',
        text: 'BgGPT 4 reads and analyzes images, documents and scans, so it can work with the visual material your organization already has.',
      },
    ],
  },
  bg: {
    eyebrow: 'Семейството модели BgGPT',
    title: 'Отворени модели, които работят при вас',
    intro:
      'BgGPT е семейство отворени езикови модели, създадени за български език. Всеки модел може да работи изцяло във вашата инфраструктура, а новата серия BgGPT 4 добавя по-силна работа с инструменти и изображения.',
    features: [
      {
        icon: 'tabler:shield-lock',
        title: 'Суверенитет на данните',
        text: 'Всички модели BgGPT са с отворени тегла и могат да се разположат локално – на ваши сървъри или в частен облак. Данните остават във вашата организация, без зависимост от чужди доставчици.',
      },
      {
        icon: 'tabler:tool',
        title: 'Работа с инструменти',
        text: 'BgGPT 4 извиква функции и се свързва с външни системи, което го прави здрава основа за агенти и автоматизация на реални процеси.',
      },
      {
        icon: 'tabler:photo-scan',
        title: 'Разбиране на изображения',
        text: 'BgGPT 4 чете и анализира изображения, документи и сканирани материали, така че може да работи с визуалната информация, която вашата организация вече има.',
      },
    ],
  },
};
