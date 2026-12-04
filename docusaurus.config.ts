import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import {
  LEARNING_HUBS_EXCLUDE,
  hubsSidebarItemsGenerator,
  learningHubsEditUrl,
  remarkHubsLinks,
} from './learning-hubs.config';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'Richard Borges',
  tagline: 'Fullstack & AI Engineer · Senior Software Engineer II at Jusbrasil',
  favicon: 'img/favicon.ico',

  // SEO and Social Media Metadata
  url: 'https://richardborgesdev.github.io',
  baseUrl: '/portfolio/',

  // Enhanced metadata for social sharing
  onBrokenLinks: 'throw',

  markdown: {
    // Read .md as CommonMark (like GitHub) and only .mdx as MDX
    format: 'detect',
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  // GitHub pages deployment config
  organizationName: 'richardborgesdev',
  projectName: 'portfolio',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
    faster: true, // Rspack + SWC via @docusaurus/faster (default in v4)
  },

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        // The home page is the CV; docs come from the learning-hubs plugin below
        docs: false,
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'learning-hubs',
        path: 'learning-hubs',
        routeBasePath: 'learning-hubs',
        sidebarPath: './learning-hubs-sidebars.ts',
        exclude: LEARNING_HUBS_EXCLUDE,
        sidebarItemsGenerator: hubsSidebarItemsGenerator,
        beforeDefaultRemarkPlugins: [remarkHubsLinks],
        editUrl: learningHubsEditUrl,
      },
    ],
  ],

  themeConfig: {
    // Enhanced social media metadata
    image: 'img/social-card.png',
    metadata: [
      {
        name: 'description',
        content:
          'Richard Borges, Fullstack & AI Engineer with 13+ years building products end to end. Senior Software Engineer II at Jusbrasil (Jus IA). AI agents, multi-agent systems, MCP and context engineering on top of fullstack TypeScript and Node.js. Joinville, Brazil.',
      },
      {
        name: 'keywords',
        content:
          'Richard Borges, AI Engineer, Fullstack Engineer, AI Agents, Multi-agent Systems, MCP, Context Engineering, RAG, TypeScript, Node.js, Brazil',
      },
      {
        name: 'author',
        content: 'Richard Borges',
      },
      // Open Graph metadata
      {
        property: 'og:title',
        content: 'Richard Borges - Fullstack & AI Engineer',
      },
      {
        property: 'og:description',
        content:
          'Richard Borges, Fullstack & AI Engineer with 13+ years building products end to end. Senior Software Engineer II at Jusbrasil (Jus IA). AI agents, multi-agent systems, MCP and context engineering on top of fullstack TypeScript and Node.js. Joinville, Brazil.',
      },
      {
        property: 'og:image',
        content:
          'https://richardborgesdev.github.io/portfolio/img/social-card.png',
      },
      {
        property: 'og:image:alt',
        content: 'Richard Borges - Fullstack & AI Engineer',
      },
      {
        property: 'og:url',
        content: 'https://richardborgesdev.github.io/portfolio/',
      },
      {
        property: 'og:type',
        content: 'website',
      },
      {
        property: 'og:site_name',
        content: 'Richard Borges Portfolio',
      },
      // Twitter Card metadata
      {
        name: 'twitter:card',
        content: 'summary_large_image',
      },
      {
        name: 'twitter:title',
        content: 'Richard Borges - Fullstack & AI Engineer',
      },
      {
        name: 'twitter:description',
        content:
          'Richard Borges, Fullstack & AI Engineer with 13+ years building products end to end. Senior Software Engineer II at Jusbrasil (Jus IA). AI agents, multi-agent systems, MCP and context engineering on top of fullstack TypeScript and Node.js. Joinville, Brazil.',
      },
      {
        name: 'twitter:image',
        content:
          'https://richardborgesdev.github.io/portfolio/img/social-card.png',
      },
      {
        name: 'twitter:image:alt',
        content: 'Richard Borges Portfolio',
      },
      // LinkedIn and professional networks
      {
        property: 'article:author',
        content: 'https://www.linkedin.com/in/richardborgesdev',
      },
    ],
    navbar: {
      title: 'Richard Borges',
      logo: {
        alt: 'Richard Borges Logo',
        src: 'img/avatar2d_logo.png',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'learningHubsSidebar',
          position: 'left',
          label: '📚 Learning Hubs',
          docsPluginId: 'learning-hubs',
        },
        {
          href: 'https://github.com/richardborgesdev/portfolio',
          label: 'GitHub',
          position: 'right',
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
