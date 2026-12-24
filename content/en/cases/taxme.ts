/* Case 01: TaxMe (taxme, ember). Server-only page text. */
import type { CaseStudy } from '../../schema'

export const taxme: CaseStudy = {
  slug: 'taxme',
  number: '01',
  identity: 'ember',
  label: 'TaxMe',
  title: 'Establishing UX where the role was new',
  statement: 'Decisions had to fit into the sprint.',
  heroImage: 'team-of-teams-hero',
  summary:
    'As UX lead, I defined how UX, the project team and the tax administration work together. At first, many decisions missed the sprint. Later, only a few did (estimate). I then handed the lead over to my team member.',
  meta: {
    client: 'Tax administration of the Canton of Bern',
    timeframe: 'August 2023 to January 2026',
    role: 'UX lead',
    team: '2 UX designers (including me), around 15 people in development including the product owner, business analysis on the client side',
    type: 'Tax return for individuals, in progress, not live yet',
  },
  metrics: [
    { value: '4.7', unit: 'out of 5', label: 'Satisfaction in the tests (CSAT, not representative)' },
    { value: '~20', label: 'Test participants, critical users on purpose' },
    { value: '~15', label: 'People in development, plus 2 in UX' },
  ],
  sections: {
    context: {
      label: 'Context',
      title: 'One tax return for everyone',
      image: 'team-of-teams-process',
      illustration: 'AudienceCards',
      caption: 'Placeholder. Project images will follow once approved.',
      body: [
        'TaxMe is meant for every taxpayer in the Canton of Bern. Students file a small tax return and know little about taxes. Families declare property, and older people are often less practised with digital tools. Fiduciaries know the tool inside out and mainly want to be fast.',
        'The tax administration wanted fewer support requests and less manual rework. That takes better data, so that more of it can be checked automatically. The law set a limit: some entries have to be made deliberately. Simply copying last year is not enough.',
        'The current solution is ours as well. It has aged, both in usability and in technology. I was part of the core team from the tender in August 2023. We won the contract at the end of January 2024 and started the concept phase in July 2024.',
      ],
    },
    problem: {
      label: 'Problem',
      title: 'Decisions had to fit into the sprint',
      body: [
        'Working with UX was new for the tax administration and the project team. Common project methods such as Hermes do not include UX as a role. There was also a problem of pace: we worked in two-week sprints, and sign-offs took longer. Every solution went through business analysis, UX, communications, the product owner and testing before it reached the specification.',
      ],
    },
    role: {
      label: 'My role',
      title: 'What I owned and what I did not',
      body: [],
      owned: [
        'Collaboration between UX, the project team and the client',
        'Concept, user research and usability tests',
        'Design system in Figma',
        'Developing my team member up to the handover',
      ],
      notOwned: [
        'Tax terms and help texts (tax administration)',
        "The canton's style guide (State Chancellery)",
        'Technical implementation (development)',
      ],
    },
    approach: {
      label: 'Collaboration',
      title: 'Collaboration, improved sprint by sprint',
      illustration: 'SignoffPath',
      body: [
        'We tried out the collaboration concept over several sprints, reflected on it and adjusted it. We did not measure the effect. The project team felt it clearly, also in their satisfaction.',
      ],
      steps: [
        {
          title: 'Clear decision paths',
          body: 'It was defined which body decides what. This also gave project management certainty about where the effort goes.',
        },
        {
          title: 'Business analysis in the sign-offs',
          body: 'One person from business analysis took part directly. The second round afterwards was no longer needed.',
        },
        {
          title: 'The right roles in each meeting',
          body: 'Those who needed to know were in the meeting, without creating too much overhead.',
        },
        {
          title: 'Making UX visible',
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
          decision: 'Help texts belong to those who maintain them',
          chose:
            'We kept the existing texts and set up a tool that lets the tax administration revise them on its own, without a deployment.',
          tradeOff: 'This meant giving up some control over usability.',
          why: 'The solution also has to work once the project is over.',
        },
        {
          decision: 'The navigation shows only what matters now',
          chose:
            'From the third level on, you see only the subform and get back with one click. Optional parts are marked.',
          tradeOff:
            'On mobile, the first version was repeatedly overlooked in the tests. We reworked it several times.',
          why: 'A tree over four levels and a breadcrumb on its own both failed because of the long page titles.',
        },
        {
          decision: 'Backing style guide deviations with tests',
          chose: "We deliberately deviated from the canton's style guide where the application needs something else.",
          tradeOff: 'We had to justify every deviation to the client with test results.',
          why: 'The style guide is made for information pages, not for a complex web application.',
        },
        {
          decision: 'Testing with the most critical users',
          chose:
            'For the tests with around 20 people, we invited those who had rated the current tool critically in the TaxMe surveys.',
          tradeOff: 'The selection is not representative. That also applies to the satisfaction score of 4.7 out of 5.',
          why: 'The tax administration was not allowed to pay for participation. Through the surveys we still reached people who knew exactly what bothers them.',
        },
      ],
    },
    handover: {
      label: 'Handover',
      title: 'From lead to supporting role',
      illustration: 'LeadHandover',
      body: [
        'At the beginning, my team member supported me and reviewed my work. I took him along to meetings, gradually handed over more tasks and reviewed his results. Later he presented his topics himself, as their owner.',
        'Step by step, I moved into the supporting role. He could make his own decisions and mistakes, and we learned from them together. It was important to me that his confidence grew steadily.',
      ],
    },
    artefacts: {
      label: 'Artefacts',
      title: 'Three ways through the same form',
      illustration: 'NavigationCompare',
      body: [
        'The form has up to four navigation levels, and most of the sub-items concern only a few people. We used a content inventory to shorten the navigation. The long page titles showed which solution holds up.',
      ],
      items: [
        {
          title: 'Design system and accessibility',
          caption:
            "Based on the style guide, we built a design system in Figma and supported the development of the components in Storybook. Accessibility was mandatory. Our work revealed gaps in the canton's current style guide. We did not run accessibility tests of our own. We recommended an audit by Access for all.",
        },
      ],
    },
    ai: {
      label: 'AI in the project',
      title: 'AI was not allowed',
      body: [
        'At the time, we had no model that was acceptable under data protection law. With a compliant model, I would use AI today for data analysis, visualisations and automated analyses.',
      ],
    },
    outcomes: {
      label: 'Outcomes',
      title: 'Status at the handover in January 2026',
      body: [],
      items: [
        'Collaboration: At first, only 1 to 2 decisions per sprint were made in time. Later, only 1 to 2 remained open (estimate).',
        'Satisfaction in the tests: an average CSAT of 4.7 out of 5 with around 20 people, not representative.',
        'Tax return: most of it was specified.',
        'Team: my team member took over the lead.',
      ],
      note: 'Whether support requests go down will only show after the launch. There is a rough concept for measuring it later.',
    },
    differently: {
      label: 'Looking back',
      title: 'What I would do differently',
      body: [
        'Even an agile project needs a certain clarity before it starts. We tried to get there with a big picture, but for some topics it did not go far enough. Today I would define more precisely what has to be in place before implementation begins.',
        'If UX and development start at the same time, development waits for specifications. Then there is no time for good user research. How much concept work is needed before agile implementation is one of the most interesting questions in my work.',
      ],
    },
    next: { label: 'Next', title: 'Next case', card: 'shared-foundations' },
  },
}
