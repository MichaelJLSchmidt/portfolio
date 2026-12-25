/* Case 01: TaxMe (taxme, ember). Server-only page text. */
import type { CaseStudy } from '../../schema'

export const taxme: CaseStudy = {
  slug: 'taxme',
  number: '01',
  identity: 'ember',
  label: 'TaxMe',
  title: 'TaxMe redesign',
  statement: 'Many decisions came too late for the sprint.',
  heroImage: 'team-of-teams-hero',
  summary:
    'UX lead for the new tax return of the Canton of Bern. Responsible for concept, user research, design system and the collaboration with the client.',
  meta: {
    client: 'Tax administration of the Canton of Bern',
    timeframe: 'August 2023 to January 2026',
    role: 'UX lead',
    team: '2 UX designers, around 15 people in development',
    type: 'Web application, project ongoing, not live yet',
  },
  metrics: [
    { value: '3.9', unit: 'out of 5', label: 'Satisfaction in the tests (CSAT, 18 ratings, not representative)' },
    { value: '19', label: 'Participants in three usability tests, April to August 2025' },
    { value: '1–2', label: 'Open decisions per sprint, at first far more (estimate)' },
  ],
  sections: {
    context: {
      label: 'Context',
      title: 'One tax return for everyone',
      image: 'team-of-teams-process',
      illustration: 'AudienceCards',
      caption: 'Placeholder. Project images will follow once approved.',
      body: [
        'TaxMe is the tax return of the Canton of Bern. The current version has aged, both in usability and in technology, and is being rebuilt. It has to work for students who know little about taxes as well as for fiduciaries who mainly want to be fast.',
        'The tax administration wants fewer support requests and less manual rework. That takes better data that can be checked automatically. Simply copying last year is not enough: the law requires some entries to be made deliberately.',
      ],
    },
    problem: {
      label: 'Problem',
      title: 'Many decisions came too late for the sprint',
      body: [
        'UX was new to the tax administration and the project team. Project methods such as Hermes do not include the role. Every solution went through business analysis, UX, communications, the product owner and testing. For two-week sprints, that sometimes took too long.',
      ],
    },
    role: {
      label: 'My role',
      title: 'UX lead in the core team',
      body: [],
      owned: [
        'Collaboration between UX, the project team and the client',
        'Concept, user research and usability tests',
        'Design system in Figma',
        'Developing my team member into the lead',
      ],
      notOwned: [
        'Tax terms and help texts (tax administration)',
        "The canton's style guide (State Chancellery)",
        'Technical implementation (development)',
      ],
    },
    approach: {
      label: 'Collaboration',
      title: 'Shorter paths for decisions',
      illustration: 'SignoffPath',
      body: ['I created a concept for how we work together. We tried it out over several sprints and adjusted it.'],
      steps: [
        {
          title: 'Clear decision paths',
          body: 'It was defined which body decides what.',
        },
        {
          title: 'Business analysis in the sign-offs',
          body: 'One person from business analysis took part directly. The second round was no longer needed.',
        },
        {
          title: 'The right roles in each meeting',
          body: 'For every meeting, it was clear who needed to be there.',
        },
        {
          title: 'Results for everyone',
          body: 'After each program increment (SAFe), we presented results to the whole tax administration, for example from the usability tests.',
        },
      ],
    },
    decisions: {
      label: 'Decisions',
      title: 'Four decisions and their price',
      body: [],
      items: [
        {
          decision: 'The tax administration maintains the help texts itself',
          chose:
            'We kept the existing texts and opted for a tool that lets the tax administration change them without a deployment.',
          tradeOff: 'Less control over the usability of the texts.',
          why: 'The solution also has to work after the project.',
        },
        {
          decision: 'The navigation shows only the current part',
          chose: 'From the third level on, only the subform is visible. One click leads back.',
          tradeOff:
            'In the last test, 5 of 7 people did not spot the navigation right away. After that, 6 of 7 managed well with it.',
          why: 'The tree and the breadcrumb failed because of the long page titles.',
        },
        {
          decision: 'Deviating from the style guide where necessary',
          chose: "We deliberately deviated from the canton's style guide.",
          tradeOff: 'We had to justify every deviation to the client with test results.',
          why: 'The style guide is made for information pages, not for a complex web application.',
        },
        {
          decision: 'Finding test participants without a budget',
          chose: 'We contacted random people from the TaxMe survey who had agreed to it.',
          tradeOff:
            'The list was mostly older, experienced users. We found some of the younger people and women among acquaintances.',
          why: 'The tax administration is not allowed to pay test participants. Recruiting through a provider was therefore not possible.',
        },
      ],
    },
    handover: {
      label: 'Handover',
      title: 'Handing over the lead step by step',
      illustration: 'LeadHandover',
      body: [
        'I gradually handed more tasks to my team member and reviewed his results. He could make his own decisions and mistakes, and we learned from them together. In January 2026, he took over the lead.',
      ],
    },
    artefacts: {
      label: 'Artefacts',
      title: 'Three versions of the navigation',
      illustration: 'NavigationCompare',
      body: ['The form has up to four navigation levels. Most of the sub-items concern only a few people.'],
      items: [
        {
          title: 'Design system and accessibility',
          caption:
            "The design system in Figma is based on the canton's style guide. We supported the development of the components in Storybook. Accessibility was mandatory, and our work revealed gaps in the style guide. We did not run accessibility tests of our own, but recommended an audit by Access for all.",
        },
      ],
    },
    ai: {
      label: 'AI in the project',
      title: 'AI was not allowed',
      body: [
        'No model that complied with data protection was available. With such a model, I would use AI today for data analysis and visualisations.',
      ],
    },
    outcomes: {
      label: 'Outcomes',
      title: 'Status at the handover in January 2026',
      body: [],
      items: [
        'Only 1 to 2 decisions per sprint remained open. At first, only 1 to 2 were made in time (estimate).',
        '12 of 14 participants completed the tasks on navigation and properties.',
        'Most of the tax return was specified.',
        'My team member took over the lead.',
      ],
      note: 'The project is ongoing. Whether support requests go down will show after the launch.',
    },
    differently: {
      label: 'Looking back',
      title: 'What I would do differently',
      body: [
        'I would define more precisely what has to be in place before implementation begins. For some topics, our big picture did not go far enough. If UX and development start at the same time, development waits for specifications and there is no time for user research.',
      ],
    },
    next: { label: 'Next', title: 'Next case', card: 'shared-foundations' },
  },
}
