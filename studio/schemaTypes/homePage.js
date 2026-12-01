import { DEFAULT_HERO } from '../../site/src/content/defaults.js';

/* The homepage singleton: one field group per section, top to bottom. The site
   only reads the hero fields so far. The other sections are ready for their
   components, which still have to be built. */

const req = (Rule) => Rule.required();

/* Body text with links only, for slots that carry an internal link. */
const linkedText = (name, title) => ({
  name,
  title,
  type: 'array',
  of: [
    {
      type: 'block',
      styles: [{ title: 'Normal', value: 'normal' }],
      lists: [],
      marks: {
        decorators: [],
        annotations: [
          {
            name: 'link',
            type: 'object',
            fields: [
              {
                name: 'href',
                title: 'URL',
                type: 'string',
                description: 'A page on the site like /about, or a full https:// address.',
                validation: req,
              },
            ],
          },
        ],
      },
    },
  ],
});

const str = (name, title, required = true) => ({
  name,
  title,
  type: 'string',
  ...(required ? { validation: req } : {}),
});
const text = (name, title, rows = 3) => ({ name, title, type: 'text', rows });
const list = (name, title, itemName, fields) => ({
  name,
  title,
  type: 'array',
  of: [{ name: itemName, type: 'object', fields }],
});
const section = (name, title, group, fields) => ({
  name,
  title,
  type: 'object',
  group,
  fields: [str('heading', 'Heading'), ...fields],
});

export const homePage = {
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  groups: [
    { name: 'hero', title: 'Hero', default: true },
    { name: 'reviews', title: 'Reviews' },
    { name: 'owner', title: 'Owner' },
    { name: 'projects', title: 'Projects' },
    { name: 'process', title: 'Process' },
    { name: 'services', title: 'Services' },
    { name: 'why', title: 'Why Us' },
    { name: 'areas', title: 'Service Areas' },
    { name: 'faq', title: 'FAQ' },
    { name: 'finalCta', title: 'Final CTA' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    {
      name: 'heroHeading',
      group: 'hero',
      title: 'Hero heading',
      type: 'text',
      rows: 2,
      description:
        'Each line becomes its own line on desktop. On mobile the text reflows and the break is ignored.',
      initialValue: DEFAULT_HERO.heading,
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'heroSubheading',
      group: 'hero',
      title: 'Hero subheading',
      type: 'text',
      rows: 4,
      initialValue: DEFAULT_HERO.subheading,
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'heroPrimaryCtaLabel',
      group: 'hero',
      title: 'Primary CTA label',
      type: 'string',
      initialValue: DEFAULT_HERO.primaryCta,
      validation: (Rule) => Rule.required().max(40),
    },
    {
      name: 'heroSecondaryCtaLabel',
      group: 'hero',
      title: 'Secondary CTA label',
      type: 'string',
      initialValue: DEFAULT_HERO.secondaryCta,
      validation: (Rule) => Rule.required().max(40),
    },
    {
      name: 'heroPoints',
      title: 'Hero points',
      type: 'array',
      of: [{ type: 'string' }],
      group: 'hero',
      description: 'Three short reasons to trust you, about 5 words each.',
    },
    { ...str('formHeading', 'Form heading', false), group: 'hero' },
    { ...text('formSubheading', 'Form subheading', 2), group: 'hero' },
    section('reviews', 'Reviews', 'reviews', [linkedText('intro', 'Intro')]),
    section('ownerStory', 'Owner story', 'owner', [
      linkedText('body', 'Story'),
      str('ownerName', 'Owner name', false),
      str('ownerRole', 'Owner role', false),
    ]),
    section('projectStories', 'Project stories', 'projects', [
      linkedText('intro', 'Intro'),
      list('cards', 'Cards', 'projectCard', [
        str('title', 'Title'),
        str('href', 'Page'),
        str('investment', 'Investment', false),
        str('timeline', 'Timeline', false),
      ]),
    ]),
    section('process', 'Process', 'process', [
      linkedText('intro', 'Intro'),
      list('steps', 'Steps', 'step', [str('title', 'Title'), text('body', 'Body', 4)]),
    ]),
    section('services', 'Services', 'services', [
      text('intro', 'Intro'),
      list('cards', 'Cards', 'serviceCard', [
        str('title', 'Title'),
        text('body', 'Body'),
        str('linkLabel', 'Link text'),
        str('href', 'Page'),
      ]),
    ]),
    section('whyChooseUs', 'Why choose us', 'why', [
      text('intro', 'Intro'),
      list('points', 'Points', 'point', [str('title', 'Title'), text('body', 'Body')]),
    ]),
    section('serviceAreas', 'Service areas', 'areas', [
      linkedText('intro', 'Intro'),
      list('towns', 'Towns', 'town', [str('name', 'Name'), str('href', 'Page', false)]),
    ]),
    section('faq', 'FAQ', 'faq', [
      text('intro', 'Intro'),
      list('questions', 'Questions', 'faqItem', [str('question', 'Question'), text('answer', 'Answer', 5)]),
    ]),
    section('finalCta', 'Final CTA', 'finalCta', [text('intro', 'Intro')]),
    {
      name: 'seo',
      title: 'SEO',
      type: 'object',
      group: 'seo',
      fields: [str('title', 'Meta title'), text('description', 'Meta description')],
    },
  ],
  preview: {
    select: { title: 'heroHeading' },
    prepare: ({ title }) => ({
      title: 'Home Page',
      subtitle: (title || '').replace(/\n/g, ' '),
    }),
  },
};
