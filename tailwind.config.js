import plugin from 'tailwindcss/plugin';
import typographyPlugin from '@tailwindcss/typography';

// Design tokens live in src/assets/styles/tailwind.css as RGB triplets so they take alpha.
const c = (v) => `rgb(var(--c-${v}) / <alpha-value>)`;

export default {
  content: ['./src/**/*.{astro,html,js,jsx,json,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        app: c('app'),
        surface: c('surface'),
        field: c('field'),
        line: c('line'),
        'line-strong': c('line-strong'),
        selected: c('selected'),
        ink: c('ink'),
        'ink-2': c('ink-2'),
        muted: c('muted'),
        'on-ink': c('on-ink'),
        brand: c('brand'),
        accent: c('accent'),
        'accent-btn': c('accent-btn'),
        'accent-btn-hover': c('accent-btn-hover'),
      },
      fontFamily: {
        sans: ['FiraGO', 'ui-sans-serif', 'system-ui', '-apple-system', '"Segoe UI"', 'Roboto', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      borderRadius: {
        btn: '10px',
        panel: '16px',
      },
      maxWidth: {
        site: '1240px',
      },

      typography: {
        DEFAULT: {
          css: {
            '--tw-prose-body': 'rgb(var(--c-ink))',
            '--tw-prose-headings': 'rgb(var(--c-ink))',
            '--tw-prose-lead': 'rgb(var(--c-ink-2))',
            '--tw-prose-links': 'rgb(var(--c-ink))',
            '--tw-prose-bold': 'rgb(var(--c-ink))',
            '--tw-prose-counters': 'rgb(var(--c-muted))',
            '--tw-prose-bullets': 'rgb(var(--c-muted))',
            '--tw-prose-hr': 'rgb(var(--c-line))',
            '--tw-prose-quotes': 'rgb(var(--c-ink-2))',
            '--tw-prose-quote-borders': 'rgb(var(--c-line-strong))',
            '--tw-prose-captions': 'rgb(var(--c-muted))',
            '--tw-prose-kbd': 'rgb(var(--c-ink))',
            '--tw-prose-code': 'rgb(var(--c-ink))',
            '--tw-prose-pre-code': 'rgb(var(--c-ink))',
            '--tw-prose-pre-bg': 'rgb(var(--c-app))',
            '--tw-prose-th-borders': 'rgb(var(--c-line-strong))',
            '--tw-prose-td-borders': 'rgb(var(--c-line))',
            a: {
              fontWeight: '400',
              textDecorationLine: 'underline',
              textDecorationColor: 'rgb(var(--c-line-strong))',
              textUnderlineOffset: '3px',
              '&:hover': { textDecorationColor: 'rgb(var(--c-ink))' },
            },
            'h1, h2, h3, h4': { fontWeight: '600', letterSpacing: '-0.01em' },
            img: { borderRadius: '0.75rem', border: '1px solid rgb(var(--c-line))' },
            'code::before': { content: 'none' },
            'code::after': { content: 'none' },
            ':not(pre) > code': {
              fontWeight: '400',
              fontSize: '0.8125rem',
              padding: '1px 6px',
              borderRadius: '0.25rem',
              border: '1px solid rgb(var(--c-line))',
              backgroundColor: 'rgb(var(--c-selected))',
            },
            pre: {
              border: '1px solid rgb(var(--c-line))',
              borderRadius: '0.75rem',
              fontSize: '13px',
              lineHeight: '1.7',
            },
          },
        },
      },

      animation: {
        fade: 'fadeInUp 1s both',
        glow: 'glow 2.4s ease-in-out infinite',
      },

      keyframes: {
        fadeInUp: {
          '0%': { opacity: 0, transform: 'translateY(2rem)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        // Soft 1–2px halo that expands and collapses (the 4 next to the logo).
        glow: {
          '0%, 100%': { textShadow: '0 0 0 rgba(242, 92, 84, 0)' },
          '50%': { textShadow: '0 0 2px rgba(242, 92, 84, 0.55), 0 0 6px rgba(242, 92, 84, 0.25)' },
        },
      },
    },
  },
  plugins: [
    typographyPlugin,
    plugin(({ addVariant }) => {
      addVariant('intersect', '&:not([no-intersect])');
    }),
  ],
  darkMode: 'class',
};
