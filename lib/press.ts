// Press, talks and event notes shown on /press.
// Add a new entry at the top of its list; the page sorts nothing itself.

export interface PressItem {
  date: string; // ISO date of publication
  outlet: string;
  outletUrl: string;
  title: string;
  youtubeId?: string;
  url: string;
  /** One-line context shown under the title. */
  caption: string;
  credit?: { label: string; href: string }[];
}

export interface TalkItem {
  date: string;
  event: string;
  place: string;
  title: string;
  summary: string;
  href: string;
  linkLabel: string;
  /** Optional event photos (4:3 webp in public/images/events/<event>/). With 3, the first is shown large: put the talking shot first. */
  photos?: { src: string; alt: string }[];
  /** Tighter crop of the speaker for the homepage 'On stage' strip. Falls back to photos[0]. */
  stagePhoto?: { src: string; alt: string };
}

// "The year in numbers" row at the top of /press. Source: Notion › Learning › Conferences › Conference notes.
export const yearStats: { year: number; items: { value: string; label: string; key?: boolean }[] } = {
  year: 2026,
  items: [
    { value: '19', label: 'events attended or spoken at' },
    { value: '4', label: 'talks, from Santa Monica to Zurich', key: true },
    { value: '6', label: 'cities in 5 countries' },
    { value: '1', label: 'press interview' }
  ]
};

export const press: PressItem[] = [
  {
    date: '2026-11-23',
    outlet: 'NXTUP NETWORK',
    outletUrl: 'https://www.youtube.com/@nxtupnetwork',
    title: "Building AI Products from Scratch: An Entrepreneur's Journey",
    youtubeId: 'UMFO_o7tCmc',
    url: 'https://www.youtube.com/watch?v=UMFO_o7tCmc',
    caption:
      'My first press interview: going from idea to launch with AI products, from education apps to AskVio. We recorded it before the FIR study, when I was pitching AskVio as the way to make websites ready for AI agents. Since then the work has moved to measuring what websites fail to answer: the Failed Intent Rate, and a study of 20 DACH shops presented at MeasureCamp Zurich.',
    credit: [
      { label: 'YouTube', href: 'https://www.youtube.com/watch?v=UMFO_o7tCmc' },
      { label: 'Instagram', href: 'https://www.instagram.com/nxtup_network/' }
    ]
  }
];

export const talks: TalkItem[] = [
  {
    date: '2026-11-21',
    event: 'MeasureCamp Zurich',
    place: 'Zurich',
    title: 'Half of DACH e-commerce is invisible to AI agents',
    summary:
      'First public results of the 2026 DACH Failed Intent Rate study: 20 large online shops in Switzerland, Germany and Austria, asked ordinary shopper questions by an AI agent.',
    photos: [
      { src: '/images/events/measurecamp-zurich-2026/talk.webp', alt: 'Luigi Russo presenting the Failed Intent Rate study at MeasureCamp Zurich 2026' },
      { src: '/images/events/measurecamp-zurich-2026/talk-own-site.webp', alt: 'Slide: run the same test on your own site, with the fir-audit repository' },
      { src: '/images/events/measurecamp-zurich-2026/welcome.webp', alt: 'Luigi at the MeasureCamp Zurich 2026 welcome screen' }
    ],
    stagePhoto: { src: '/images/events/measurecamp-zurich-2026/strip.webp', alt: 'Luigi Russo speaking at MeasureCamp Zurich 2026' },
    href: '/fir/dach-2026/',
    linkLabel: 'Results and slides'
  },
  {
    date: '2026-09-26',
    event: 'MeasureCamp London',
    place: 'London',
    title: 'WebMCP & Analytics',
    photos: [
      { src: '/images/events/measurecamp-london-2026/talk.webp', alt: 'Luigi Russo presenting WebMCP & Analytics at MeasureCamp London 2026' },
      { src: '/images/events/measurecamp-london-2026/sponsor-wall.webp', alt: 'Luigi in front of the MeasureCamp London 2026 sponsor wall' }
    ],
    stagePhoto: { src: '/images/events/measurecamp-london-2026/strip.webp', alt: 'Luigi Russo presenting at MeasureCamp London 2026' },
    summary:
      'The Munich session, given again in London: AI agents as a traffic channel your analytics can\u2019t see, and what WebMCP changes for measurement.',
    href: 'https://askvio.app/blog/what-is-webmcp/',
    linkLabel: 'What WebMCP is'
  },
  {
    date: '2026-09-17',
    event: 'Analytics Pioneers Summit',
    place: 'Munich',
    title: 'WebMCP & Analytics',
    photos: [
      { src: '/images/events/analytics-pioneers-munich-2026/talk.webp', alt: 'Luigi Russo opening his WebMCP session at Analytics Pioneers Summit 2026' },
      { src: '/images/events/analytics-pioneers-munich-2026/talk-closeup.webp', alt: 'Luigi Russo speaking on stage at Analytics Pioneers Summit, Munich' },
      { src: '/images/events/analytics-pioneers-munich-2026/allianz-arena.webp', alt: 'Luigi at the Allianz Arena, venue of Analytics Pioneers Summit 2026' }
    ],
    stagePhoto: { src: '/images/events/analytics-pioneers-munich-2026/talk-closeup.webp', alt: 'Luigi Russo speaking at Analytics Pioneers Summit, Munich' },
    summary:
      'Most AI-sourced visits land in GA4 as plain Direct traffic, and nobody sees what the agent asked. How WebMCP gives sites a standard interface to agents, and why no-answer rate belongs on the core KPI list.',
    href: 'https://askvio.app/blog/what-is-webmcp/',
    linkLabel: 'What WebMCP is'
  },
  {
    date: '2026-05-30',
    event: 'MeasureCamp Los Angeles',
    place: 'Santa Monica',
    title: 'Failed Intent Rate: one new KPI for the AI era',
    photos: [
      { src: '/images/events/measurecamp-la-2026/talk.webp', alt: 'Luigi Russo presenting the Failed Intent Rate at MeasureCamp Los Angeles 2026' },
      { src: '/images/events/measurecamp-la-2026/title-slide.webp', alt: 'Title slide: Failed Intent Rate, one new KPI for the AI era' },
      { src: '/images/events/measurecamp-la-2026/group.webp', alt: 'MeasureCamp Los Angeles 2026 group photo' }
    ],
    stagePhoto: { src: '/images/events/measurecamp-la-2026/strip.webp', alt: 'Luigi Russo presenting the Failed Intent Rate in Santa Monica' },
    summary:
      'First public presentation of the Failed Intent Rate: the share of visitor questions a website can\u2019t answer, measured on live conversations.',
    href: 'https://askvio.app/blog/failed-intent-rate/',
    linkLabel: 'Read the definition'
  }
];

// Blog posts written as event notes (slugs in content/blog).
export const eventNoteSlugs = [
  'startupgrind-sf-2026',
  'debugemall-zh-2025',
  'measurecamp-zh-2025',
  'digitalvelocity-ldn-2025'
];
