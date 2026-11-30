import type { ImageMetadata } from 'astro';
import type { OrgId } from '~/data/news';

/**
 * Content for /impact ("Ефектът от BgGPT").
 *
 * Organisation stories: fill in `summary` (one or two paragraphs; use an array for several)
 * and an optional `image`. Links come from src/data/news.ts: any news item with
 * `orgs: ['nra']` (etc.) is listed under that organisation automatically.
 * If `summary` is empty the card shows only the name and links.
 *
 * Text in [square brackets] is a placeholder — replace before publishing.
 */

type L = { en: string; bg: string };

export interface Org {
  id: OrgId;
  name: L;
  /** Short name shown on the image area when there is no image. */
  short: L;
  summary?: { en: string[]; bg: string[] };
  image?: ImageMetadata;
}

export interface Testimonial {
  quote: L;
  name: string;
  company: string;
  role?: L;
}

export const intro = {
  // DRAFT copy — please review.
  en: {
    eyebrow: 'Impact',
    title: 'BgGPT is working for Bulgaria',
    text: 'From national institutions to small businesses, organizations across the country use BgGPT in their everyday work. Below are some of those whose stories have been made public — many more deployments are under way.',
  },
  bg: {
    eyebrow: 'Ефектът от BgGPT',
    title: 'BgGPT работи за България',
    text: 'Възможно ли е модели, създадени от научен институт, да доведат до реален ефект за обществото и индустрията? BgGPT постига точно това.
    
    От национални институции до малки фирми – организации в цялата страна използват BgGPT в ежедневната си работа. По-долу са някои от тях, чиито истории вече са публични – много други внедрявания са в ход.',
  },
};

/** Usage at a glance, shown under the intro. DRAFT — replace with exact numbers when you want to. */
export const usage: Array<{ value: L; label: L }> = [
  {
    value: { en: 'Millions', bg: 'Милиони' },
    label: { en: 'of conversations in BgGPT Chat', bg: 'разговори в BgGPT Chat' },
  },
  {
    value: { en: 'Hundreds', bg: 'Стотици' },
    label: { en: 'of monthly active API users', bg: 'активни потребители на API всеки месец' },
  },
  {
    value: { en: 'Every day', bg: 'Всеки ден' },
    label: { en: 'several new ideas launch with the BgGPT API', bg: 'няколко нови идеи стартират с BgGPT API' },
  },
];

export const sections = {
  // DRAFT copy — please review.
  public: {
    en: {
      title: 'Public sector',
      text: 'Institutions using BgGPT to serve citizens and work more efficiently.',
      moreTitle: 'And many more',
      moreText: 'More institutions are adopting BgGPT right now. We will share their stories as they go public.',
    },
    bg: {
      title: 'Публичен сектор',
      text: 'Институции, които използват BgGPT, за да обслужват гражданите и да работят по-ефективно.',
      moreTitle: 'И още много',
      moreText: 'Още институции внедряват BgGPT в момента. Ще споделим историите им, когато станат публични.',
    },
  },
  enterprise: {
    en: {
      title: 'Enterprises',
      text: 'Large companies building BgGPT into their operations.',
      moreTitle: 'And many more',
      moreText: 'More companies are building BgGPT into their products and operations. Want to be one of them?',
    },
    bg: {
      title: 'Големи компании',
      text: 'Големи компании, които вграждат BgGPT в работата си.',
      moreTitle: 'И още много',
      moreText: 'Още компании вграждат BgGPT в своите продукти и процеси. Искате ли да сте сред тях?',
    },
  },
  sme: {
    en: {
      title: 'Small and medium businesses',
      text: 'Hundreds of small and medium businesses use BgGPT every day. Here is what some of them say.',
      ctaTitle: 'Using BgGPT?',
      ctaText: 'Tell us how BgGPT helps your business — we would love to share your story.',
      ctaButton: 'Tell us how you use BgGPT',
    },
    bg: {
      title: 'Малки и средни компании',
      text: 'Стотици малки и средни компании използват BgGPT всеки ден. Ето какво казват някои от тях.',
      ctaTitle: 'Използвате BgGPT?',
      ctaText: 'Разкажете ни как BgGPT помага на вашия бизнес – ще се радваме да споделим вашата история.',
      ctaButton: 'Разкажете ни как използвате BgGPT',
    },
  },
};

export const ctaHref = 'https://bggpt.ai/contact';

/** Button on the "And many more" cards. */
export const moreCta = {
  en: 'Get in touch',
  bg: 'Свържете се с нас',
};

// Summaries drafted from the INSAIT press releases linked in src/data/news.ts — please review.
export const publicSector: Org[] = [
  {
    id: 'nra',
    name: { en: 'National Revenue Agency', bg: 'Национална агенция за приходите' },
    short: { en: 'NRA', bg: 'НАП' },
    summary: {
      en: [
        'The NRA is rolling out INSAIT’s AI system across all its structures, from the Central Office to all seven territorial directorates. After a successful pilot, employees now use it in a secure environment to prepare information and answers for citizens and businesses.',
      ],
      bg: [
        'НАП внедрява системата с изкуствен интелект на INSAIT във всичките си структури – от Централното управление до седемте териториални дирекции. След успешен пилотен период служителите я използват в защитена среда за подготовка на информация и отговори към гражданите и бизнеса.',
      ],
    },
  },
  {
    id: 'nao',
    name: { en: 'Bulgarian National Audit Office', bg: 'Сметна палата' },
    short: { en: 'National Audit Office', bg: 'Сметна палата' },
    summary: {
      en: [
        'Together with INSAIT, the National Audit Office is building ODIS, a system that brings AI into the audit process. Its first module checks the legal compliance of public procurement procedures and will be used in the audits of the 2027 annual audit programme, with the potential to halve review times.',
      ],
      bg: [
        'Сметната палата и INSAIT разработват ОДИС – система за интеграция на изкуствен интелект в одитния процес. Първият модул проверява законосъобразността на обществените поръчки и ще се прилага в одитите от Годишната одитна програма за 2027 г., с потенциал да съкрати наполовина времето за проверка.',
      ],
    },
  },
  {
    id: 'burgas',
    name: { en: 'Burgas Municipality', bg: 'Община Бургас' },
    short: { en: 'Burgas', bg: 'Бургас' },
    summary: {
      en: [
        'Burgas is the first municipality in Bulgaria to adopt BgGPT. The model summarises the decisions of the Municipal Council and presents them to citizens indexed by topic and session, so people can easily find what affects them.',
      ],
      bg: [
        'Бургас е първата община в България, която въвежда BgGPT. Моделът обобщава решенията на Общинския съвет и ги представя на гражданите, индексирани по теми и сесии, така че всеки лесно да намери това, което го засяга.',
      ],
    },
  },
];

export const enterprises: Org[] = [
  {
    id: 'evn',
    name: { en: 'EVN Bulgaria', bg: 'EVN България' },
    short: { en: 'EVN', bg: 'EVN' },
    summary: {
      en: [
        'EVN, which serves 1.7 million electricity customers in Bulgaria, has integrated BgGPT into Eli, its new AI voice assistant.',
        'Available 24/7, Eli helps customers get information about power outages and report supply disruptions without waiting for an operator.',
      ],
      bg: [
        'EVN, която обслужва 1,7 милиона клиенти на електроенергия в България, интегрира BgGPT в Ели – новия си гласов асистент с изкуствен интелект.',
        'Ели работи 24/7 и помага на клиентите да получат информация за прекъсвания на електрозахранването и да подадат сигнал за авария, без да чакат оператор.',
      ],
    },
  },
];

// Placeholder testimonials — replace with real quotes.
export const testimonials: Testimonial[] = [
  {
    quote: {
      en: '[Short quote about how the company uses BgGPT.]',
      bg: '[Кратък цитат за това как компанията използва BgGPT.]',
    },
    name: '[Name]',
    company: '[Company]',
  },
  {
    quote: {
      en: '[Short quote about how the company uses BgGPT.]',
      bg: '[Кратък цитат за това как компанията използва BgGPT.]',
    },
    name: '[Name]',
    company: '[Company]',
  },
  {
    quote: {
      en: '[Short quote about how the company uses BgGPT.]',
      bg: '[Кратък цитат за това как компанията използва BgGPT.]',
    },
    name: '[Name]',
    company: '[Company]',
  },
];

export interface Stat {
  value: L;
  label: L;
  /** The survey the number comes from. */
  source: { name: L; href: string };
}

export const education = {
  // DRAFT copy — please review.
  en: {
    title: 'Education',
    text: 'BgGPT is already part of how students learn and teachers teach in Bulgarian schools.',
    sourceLabel: 'Source',
  },
  bg: {
    title: 'Образование',
    text: 'BgGPT вече е част от начина, по който учениците учат и учителите преподават в българските училища.',
    sourceLabel: 'Източник',
  },
  stats: [
    {
      value: { en: '45%', bg: '45%' },
      label: {
        en: 'of surveyed teachers use BgGPT regularly, and over 82% have tried it',
        bg: 'от анкетираните учители използват BgGPT редовно, а над 82% са го изпробвали',
      },
      source: {
        name: { en: 'Education Without Backpacks, 2025', bg: '„Образование без раници“, 2025' },
        href: 'https://obr.education/ai-bulgarian-schools/',
      },
    },
    {
      value: { en: '10.6%', bg: '10,6%' },
      label: {
        en: 'of surveyed students use BgGPT',
        bg: 'от анкетираните ученици използват BgGPT',
      },
      source: {
        name: { en: 'BASSCOM, AI Readiness in Schools, 2026', bg: 'БАСКОМ, „Готовност за ИИ в училище“, 2026' },
        href: 'https://ai-report.basscom.org/basscom-final-report',
      },
    },
  ] as Stat[],
};
