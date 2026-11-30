// "Hackathon builds" strip on /projects: two-day prototypes, kept apart from the products.
// Newest first. image is optional (16:10 webp in public/images/hackathons/).

export interface HackathonBuild {
  name: string;
  repo: string; // github.com/lurus92/<repo>
  event: string;
  dates: string;
  place: string;
  summary: string;
  /** Honest one-liner: result, limit or judges' verdict. */
  note: string;
  stack: string[];
  image?: { src: string; alt: string };
}

export const hackathons: HackathonBuild[] = [
  {
    name: 'AskVio Wiki Memory',
    repo: 'askvio-wiki-memory',
    event: 'Cognee × Redis hackathon',
    dates: '15–16 May 2026',
    place: 'San Francisco',
    summary:
      'Classic vector retrieval against an LLM-built wiki of a shop’s help pages, side by side, with a loop that turns user corrections into new wiki facts.',
    note: 'Vector retrieval won or tied all four test questions. The wiki only caught up after a human correction.',
    stack: ['FastAPI', 'OpenAI', 'Redis', 'Cognee']
  },
  {
    name: 'AskVio Generative UI',
    repo: 'askvio-genui',
    event: 'AI Tinkerers Generative UI Hackathon',
    dates: '8–9 May 2026',
    place: 'San Francisco',
    summary:
      'The assistant answers in interfaces, not paragraphs: a plan picker, a live pricing calculator and a booking calendar, generated for each question.',
    note: 'Prices and plans in the demo are made up for the hackathon.',
    stack: ['Next.js', 'CopilotKit', 'LangGraph', 'Gemini'],
    image: {
      src: '/images/hackathons/askvio-genui.webp',
      alt: 'AskVio generative UI demo: a pricing question answered with an interactive pricing calculator'
    }
  },
  {
    name: 'FunnelScan',
    repo: 'FunnelScan',
    event: 'AI Agent Economy Hackathon',
    dates: '25–27 Apr 2026',
    place: 'San Francisco',
    summary:
      'An agent that walks a site’s funnel as a target persona and returns a CRO audit: scores per step, friction points, fixes and a rewritten hero.',
    note: 'Judges: clean execution and the right output shape, but not new enough. Exit rates are model estimates, not analytics data.',
    stack: ['Node.js', 'OpenAI gpt-4o-mini']
  }
];
