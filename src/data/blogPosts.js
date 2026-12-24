export const blogPosts = [
  {
    slug: 'how-llms-work-tokens-to-attention',
    title: 'How Large Language Models Actually Work: From Tokens to Attention',
    excerpt:
      'A practical breakdown of how raw text turns into subword tokens, dense vector embeddings, and contextual predictions through scaled dot-product self-attention.',
    category: 'AI & LLMs',
    publishedAt: '2026-12-18',
    readTime: '6 min read',
    coverImage: '/images/blog/llm-tokens-attention.jpg',
    coverAlt:
      'Abstract neural network attention matrix and glowing token blocks on a dark obsidian grid',
    seoKeywords:
      'How Large Language Models work, LLM tokenization, Self-Attention mechanism, Transformer architecture explained, AI Enthusiast blog, Kavya Dhengare',
    sections: [
      {
        heading: '1. Models Do Not Read Words — They Read Token IDs',
        paragraphs: [
          'When you type a prompt into an LLM, the model never sees raw English characters. First, a tokenizer (typically Byte-Pair Encoding, or BPE) splits your input into frequent subword chunks called tokens. Common words stay whole, while rare or technical words break into predictable pieces.',
          'Understanding tokenization explains several quirks in practice: why models sometimes struggle with character-level arithmetic, why whitespace changes outputs, and why concise prompts reduce both latency and cost.',
        ],
        code: {
          language: 'javascript',
          caption: 'Conceptual token-to-embedding lookup pipeline',
          content: `const tokens = tokenize("Exploring AI and breaking things");
// e.g. [15496, 9552, 290, 12980, 1243]

const embeddings = tokens.map((id) => embeddingMatrix[id]);
// Each token ID maps to a high-dimensional vector (e.g. 4096 floats)`,
        },
      },
      {
        heading: '2. Embeddings & Positional Encoding',
        paragraphs: [
          'Each token ID is mapped to a dense vector in an embedding space where semantic similarity translates into geometric proximity. Because Transformers process all tokens in parallel rather than sequentially like RNNs, they inject positional information (such as Rotary Position Embeddings, RoPE) so the model knows token order.',
        ],
      },
      {
        heading: '3. Why Self-Attention Changes Everything',
        paragraphs: [
          'The core breakthrough of the Transformer is Multi-Head Self-Attention. For every token, the model computes three projections: Query (what am I looking for?), Key (what do I contain?), and Value (what information do I pass forward?).',
          'By taking the dot product of Queries and Keys, scaling, and applying Softmax, each token dynamically weights every other token in the context window. Different attention heads specialize—one head tracks pronoun references, another tracks syntax, and another tracks code brackets.',
        ],
        callout:
          'Key Takeaway: An LLM is essentially an autoregressive next-token predictor stacked across dozens of attention + feed-forward layers. Reasoning emerges from scale, context, and structured prompting.',
      },
      {
        heading: '4. Sampling: Temperature, Top-K, and Top-P',
        paragraphs: [
          'At the final layer, logits are converted into probabilities over the entire vocabulary. Lowering temperature sharpens the distribution for deterministic code generation; raising temperature or tuning Top-P encourages creative exploration when brainstorming.',
        ],
      },
    ],
  },
  {
    slug: 'building-resilient-systems-hackathon-lessons',
    title: 'Building Resilient Systems: Lessons from Breaking Things & Shipping at 600-Person Hackathons',
    excerpt:
      'What organizing HackWhack 3.0 (600+ participants) and LUNARC taught me about technical operations, failure modes, and shipping software under pressure.',
    category: 'Systems & Hackathons',
    publishedAt: '2026-12-10',
    readTime: '5 min read',
    coverImage: '/images/blog/resilient-systems-hackathon.jpg',
    coverAlt:
      'Isometric glowing emerald and amber server nodes connected in a resilient mesh topology',
    seoKeywords:
      'HackWhack 3.0, LUNARC hackathon, resilient systems engineering, hackathon technical operations, SBJITMR Nagpur, Kavya Dhengare',
    sections: [
      {
        heading: '1. Scale Exposes Every Hidden Assumption',
        paragraphs: [
          'When you run a small workshop for 30 people, a manual spreadsheet or a single uncached API endpoint feels fine. When 600+ participants walk into HackWhack 3.0 simultaneously, every bottleneck becomes an immediate operational fire.',
          'Whether you are coordinating check-ins, Wi-Fi load, judging portals, or demo submissions, designing for peak concurrency—not average load—is the difference between a smooth event and chaos.',
        ],
      },
      {
        heading: '2. Graceful Degradation Beats "All-or-Nothing" Code',
        paragraphs: [
          'In both hackathon prototypes and live event tools, external dependencies fail at the worst possible moment. Rate limits hit, third-party APIs time out, and Wi-Fi drops during live demos.',
          'The fastest fix is defensive engineering: wrap external calls with timeouts, cache static reads aggressively, and always ship a fallback state so the UI never crashes into a blank white screen.',
        ],
        code: {
          language: 'javascript',
          caption: 'Timeout + fallback pattern for resilient frontend fetches',
          content: `async function fetchWithFallback(url, fallbackData, timeoutMs = 4000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
    return await res.json();
  } catch {
    return fallbackData;
  } finally {
    clearTimeout(timer);
  }
}`,
        },
      },
      {
        heading: '3. Operations & Communication Are Engineering Problems',
        paragraphs: [
          'Leading technical operations across LUNARC, LUNARC 2.0, and HackWhack 3.0 taught me that human systems mirror distributed software systems: clear interfaces (who owns what), observability (real-time status updates), and fast feedback loops prevent cascading failures.',
        ],
        callout:
          'Break things in staging, instrument everything, and keep a calm runbook for demo day.',
      },
    ],
  },
  {
    slug: 'designing-developer-first-uis-tailwind',
    title: 'Designing Developer-First UIs: Bridging Graphic Design & Frontend Engineering with Tailwind CSS',
    excerpt:
      'How graphic design principles—visual hierarchy, grid rhythm, and restrained color—translate directly into fast, maintainable React + Tailwind CSS interfaces.',
    category: 'UI & Design',
    publishedAt: '2026-12-02',
    readTime: '5 min read',
    coverImage: '/images/blog/developer-first-ui-tailwind.jpg',
    coverAlt:
      'Isometric glassmorphic UI wireframe layers connected by violet and cyan vector bezier curves',
    seoKeywords:
      'Tailwind CSS UI design, developer-first UI, graphic design to React, frontend architecture, Kavya Dhengare design',
    sections: [
      {
        heading: '1. Good UI Is 80% Typography & Spacing Rhythm',
        paragraphs: [
          'Coming from leading Graphics & Animation at SuiGeneris, the biggest mistake I see in developer portfolios is compensating for weak spacing with heavy gradients and excessive animations.',
          'Before picking an accent color, lock in your typographic scale, line-height, and max-width measure (60–75 characters for readable prose). Clean spacing immediately makes an interface feel intentional.',
        ],
      },
      {
        heading: '2. Treat Design Tokens as Code',
        paragraphs: [
          'With Tailwind CSS, your spacing scale, surface contrast, and border opacity act as a shared contract between Figma and React. Stick to a disciplined palette: one deep canvas background, one elevated surface tone, crisp 1px borders, and one or two high-signal accent colors.',
        ],
        code: {
          language: 'jsx',
          caption: 'Accessible, keyboard-friendly card component in React + Tailwind',
          content: `<article className="group rounded-2xl border border-slate-800/80 bg-[#11151E] p-6 transition hover:border-sky-400/50">
  <span className="font-mono text-xs uppercase tracking-wider text-sky-400">
    Case Study
  </span>
  <h3 className="mt-2 text-xl font-semibold text-slate-100 group-hover:text-sky-300">
    Design Systems at Scale
  </h3>
</article>`,
        },
      },
      {
        heading: '3. Performance & SEO Are Part of User Experience',
        paragraphs: [
          'A visually stunning site that takes four seconds to paint or breaks on mobile fails its users. Semantic HTML5 landmarks (<header>, <main>, <article>, <footer>), explicit image aspect ratios to avoid layout shift, and route-level code splitting ensure both users and search crawlers love your app.',
        ],
        callout:
          'Design is not just how it looks—it is how fast it loads, how clearly it communicates, and how effortlessly it works on every screen size.',
      },
    ],
  },
];
