import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import path from 'node:path';
import normalizeHeadings from './plugins/normalize-headings';
import { products, getFeatureListDocId } from './products';

const baseUrl = '/Companial-Docs/';

const config: Config = {
  title: 'Companial Docs',
  tagline: 'Companial Product Documentation',
  favicon: 'img/Companial-Icon-Color-Digital.svg',

  future: {
    v4: true,
  },

  url: 'https://companial-products.github.io',
  baseUrl,

  organizationName: 'companial-products',
  projectName: 'Companial-Docs',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  markdown: {
    format: 'detect',

    preprocessor: ({ filePath, fileContent }) => {
      const repoRoot = path.resolve(__dirname, '..');

      return fileContent.replace(
        /(<img\b[^>]*?\bsrc\s*=\s*)(["'])([^"']+)\2/gi,
        (match, prefix, quote, src) => {
          if (/^(?:[a-z][a-z0-9+.-]*:|\/|#)/i.test(src)) {
            return match;
          }

          const absolutePath = path.resolve(
            path.dirname(filePath),
            src
          );

          const relativePath = path
            .relative(repoRoot, absolutePath)
            .replace(/\\/g, '/');

          const imageUrl = `${baseUrl}doc-images/${relativePath.split('/').map(encodeURIComponent).join('/')
            }`;

          return `${prefix}${quote}${imageUrl}${quote}`;
        }
      );
    },
  },

  presets: [
    [
      'classic',
      {
        docs: {
          path: '..',
          include: products.map(
            product => `${product.folder}/**/*.md`
          ),
          sidebarPath: './sidebars.ts',

          async sidebarItemsGenerator({ defaultSidebarItemsGenerator, ...args }) {
            const sidebarItems = await defaultSidebarItemsGenerator(args);

            return sidebarItems.map(item => {
              if (item.type !== 'category') {
                return item;
              }

              const isReleaseNotesCategory =
                item.items.length > 0 &&
                item.items.every(child =>
                  child.type === 'doc' &&
                  child.id.toLowerCase().includes('/release-notes/')
                );

              if (!isReleaseNotesCategory) {
                return item;
              }

              return {
                ...item,
                items: [...item.items].sort((a, b) => {
                  if (a.type !== 'doc' || b.type !== 'doc') {
                    return 0;
                  }

                  return b.id.localeCompare(a.id, 'en', {
                    numeric: true,
                    sensitivity: 'base',
                  });
                }),
              };
            });
          },

          beforeDefaultRemarkPlugins: [
            normalizeHeadings,
          ],
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',

    colorMode: {
      defaultMode: 'dark',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: 'Docs',
      logo: {
        alt: 'Companial Logo',
        src: 'img/Companial-Logo-Pri-Light-Digital.svg',
      },
      items: [
        ...products.map(product => ({
          type: 'dropdown' as const,
          label: product.label,
          position: 'left' as const,
          activeBaseRegex: `/docs/${product.folder}(/|$)`,
          items: product.languages.map(language => ({
            type: 'doc' as const,
            docId: getFeatureListDocId(product, language.code),
            label: language.label,
          })),
        })),
        {
          href: 'https://companial.com',
          label: 'Companial.com',
          position: 'right',
        },
      ],
    },

    footer: {
      style: 'dark',
      links: [
        {
          label: 'Companial.com',
          href: 'https://companial.com',
        },
        {
          label: 'Privacy Policy',
          href: 'https://companial.com/privacy-policy',
        },
        {
          label: 'EULA',
          href: 'https://companial.com/eula',
        },
        {
          label: 'Terms of Service',
          href: 'https://companial.com/terms-of-service',
        },
      ],
    },

    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;