import type { Localized } from '~/data/news';

import imgRitranslation from '~/assets/images/research/ritranslation.png';
import imgCatastrophicForgetting from '~/assets/images/research/arxiv-catastrophic-forgetting.png';
import imgBggpt from '~/assets/images/research/arxiv-bggpt.png';

/** Scientific papers — shown on /research. */
export const papers: Localized[] = [
  {
    en: {
      title: 'Mitigating Catastrophic Forgetting in Language Transfer via Model Merging',
      description:
        'Proposes Branch-and-Merge (BaM), a technique that iteratively merges multiple models fine-tuned on subsets of training data to prevent catastrophic forgetting when adapting LLMs to new languages.',
      href: 'https://arxiv.org/abs/2407.08699',
      image: imgCatastrophicForgetting,
      source: 'ACL',
    },
    bg: {
      title: 'Mitigating Catastrophic Forgetting in Language Transfer via Model Merging',
      description:
        'Представя Branch-and-Merge (BaM), техника за итеративно сливане на множество модели, фино настроени върху подмножества от тренировъчни данни, за предотвратяване на катастрофално забравяне при адаптиране на LLM към нови езици.',
      href: 'https://arxiv.org/abs/2407.08699',
      image: imgCatastrophicForgetting,
      source: 'ACL',
    },
  },
  {
    en: {
      title: 'Recovered in Translation: Efficient Pipeline for Automated Translation of Benchmarks and Datasets',
      description:
        'A fully automated framework for scalable, high-quality translation of datasets and benchmarks into 8 Eastern/Southern European languages using test-time compute scaling strategies.',
      href: 'https://ritranslation.insait.ai/',
      image: imgRitranslation,
      source: 'ACL',
    },
    bg: {
      title: 'Recovered in Translation: Efficient Pipeline for Automated Translation of Benchmarks and Datasets',
      description:
        'Напълно автоматизирана рамка за мащабируем, висококачествен превод на набори от данни и бенчмаркове на 8 източно/южноевропейски езика чрез стратегии за мащабиране на изчисленията по време на извод.',
      href: 'https://ritranslation.insait.ai/',
      image: imgRitranslation,
      source: 'ACL',
    },
  },
  {
    en: {
      title: 'BgGPT 1.0: Extending English-Centric LLMs to Other Languages',
      description:
        "Bulgarian-optimized versions of Google's Gemma-2 models, continually pretrained on over 100 billion tokens of Bulgarian and English text using Branch-and-Merge techniques.",
      href: 'https://arxiv.org/abs/2412.10893',
      image: imgBggpt,
      source: 'arXiv',
    },
    bg: {
      title: 'BgGPT 1.0: Extending English-Centric LLMs to Other Languages',
      description:
        'Оптимизирани за български версии на моделите Gemma-2 на Google, с продължително предобучение върху над 100 милиарда токена на български и английски текст чрез техниките Branch-and-Merge.',
      href: 'https://arxiv.org/abs/2412.10893',
      image: imgBggpt,
      source: 'arXiv',
    },
  },
];
