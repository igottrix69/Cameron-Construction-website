export type Blog = {
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  date: string; // ISO
  readTime: number; // minutes
  category: string;
  tone: 'navy' | 'sky' | 'orange';
};

export const blogs: Blog[] = [
  {
    slug: 'automated-concrete-batching-plants',
    title: 'Benefits of Using Automated Concrete Batching Plants in Modern Construction',
    excerpt:
      'Automated batching delivers consistent mix quality, faster pours and tighter cost control. Here is why modern civil projects are moving away from manual batching.',
    author: 'Cameron Construction',
    date: '2024-09-18',
    readTime: 6,
    category: 'Concrete',
    tone: 'sky',
  },
  {
    slug: 'strong-new-player-mining-civil',
    title: 'The Emergence of a Strong New Player in Mining and Civil Works Construction',
    excerpt:
      'How a disciplined approach to safety, plant and people is reshaping expectations for civil contractors operating across Papua New Guinea.',
    author: 'Cameron Construction',
    date: '2024-08-02',
    readTime: 5,
    category: 'Company',
    tone: 'navy',
  },
  {
    slug: 'journey-reliability-productivity',
    title: 'Cameron Construction’s Journey to Better Reliability and Productivity',
    excerpt:
      'A look at the investments in maintenance, systems and training that keep our fleet working and our projects on schedule.',
    author: 'Cameron Construction',
    date: '2024-07-11',
    readTime: 5,
    category: 'Operations',
    tone: 'orange',
  },
  {
    slug: 'beyond-ownership-machinery-hire',
    title: 'Beyond Ownership: The Role of Machinery Hire for Better Construction Project Outcomes',
    excerpt:
      'Owning plant is not always the smartest capital decision. We unpack when hire delivers better flexibility, uptime and return.',
    author: 'Cameron Construction',
    date: '2024-06-05',
    readTime: 7,
    category: 'Machinery',
    tone: 'sky',
  },
  {
    slug: 'green-industrial-construction',
    title: 'Green Industrial Construction: A Modern Approach for the Construction Industry',
    excerpt:
      'Environmental responsibility and commercial performance are not opposites. How sustainable practice is becoming standard practice.',
    author: 'Cameron Construction',
    date: '2024-05-14',
    readTime: 6,
    category: 'Environment',
    tone: 'navy',
  },
  {
    slug: 'complexity-of-industrial-construction',
    title: 'Building the Future: Exploring the Complexity of Industrial Construction',
    excerpt:
      'Industrial builds demand engineering depth, logistics and coordination. A field guide to the moving parts behind a successful project.',
    author: 'Cameron Construction',
    date: '2024-04-09',
    readTime: 8,
    category: 'Engineering',
    tone: 'orange',
  },
  {
    slug: 'strength-in-diversity-png',
    title: 'Strength in Diversity: Cameron Construction’s Versatile Solutions for Construction Challenges in PNG',
    excerpt:
      'From remote highland roads to coastal industrial sites, versatility is the edge. How a broad capability base solves hard problems.',
    author: 'Cameron Construction',
    date: '2024-03-21',
    readTime: 5,
    category: 'Company',
    tone: 'sky',
  },
  {
    slug: 'science-of-high-quality-concrete',
    title: 'Behind the Scenes: The Science of High-Quality Concrete with Cameron Construction',
    excerpt:
      'Water-cement ratios, aggregates, curing and testing. The quiet science that separates good concrete from great concrete.',
    author: 'Cameron Construction',
    date: '2024-02-15',
    readTime: 7,
    category: 'Concrete',
    tone: 'navy',
  },
  {
    slug: 'raising-the-bar-png-skyline',
    title: 'Raising the Bar: Cameron Construction’s Contribution to Papua New Guinea’s Skyline',
    excerpt:
      'A reflection on the infrastructure and industrial work shaping PNG’s built environment — and our role in it.',
    author: 'Cameron Construction',
    date: '2024-01-30',
    readTime: 6,
    category: 'Company',
    tone: 'orange',
  },
];

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-AU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
