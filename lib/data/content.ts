import type { LucideIcon } from 'lucide-react';
import {
  HardHat,
  Handshake,
  Truck,
  Cog,
  ShieldCheck,
  Users,
  Lightbulb,
  MessageSquareQuote,
  HeartHandshake,
  Leaf,
} from 'lucide-react';

export type Strength = {
  title: string;
  icon: LucideIcon;
  body: string;
};

export const strengths: Strength[] = [
  {
    title: 'Advanced Construction Specialists',
    icon: HardHat,
    body: 'Our large team of specialists has 30 years of experience in the construction industry. This is confirmed by the fact that we have done a lot of high-quality work throughout PNG. Our employees are professional and highly qualified, so you can be certain the work we do will be high quality and long-lasting. Our engineering and technical knowledge allows us to implement complicated and major projects in an outstanding way.',
  },
  {
    title: 'A Respected Reputation',
    icon: Handshake,
    body: 'Our company reputation speaks for itself. We challenge ourselves by continually setting higher standards and working to achieve them. We prioritise honesty and open co-operation in everything that we do. We work directly with each of our clients to ensure quality is executed in every step. By using our resources, we control the process end-to-end, guaranteeing quality results.',
  },
  {
    title: 'Specialised Construction & Cargo Equipment',
    icon: Truck,
    body: 'At Cameron Construction, we own our specialised construction and cargo equipment to ensure work is done efficiently and professionally. We regularly update our technical park with new and modern equipment to guarantee that projects are completed on schedule.',
  },
  {
    title: 'Complicated Engineering & Technical Projects',
    icon: Cog,
    body: 'We provide a customised approach by working with each client to understand your needs and desires to determine the most effective construction solution. Our team consists of a wide variety of tenured building specialists who apply their expertise, accompanied with tested building solutions, to deliver your project results.',
  },
];

export type Value = {
  title: string;
  icon: LucideIcon;
  body: string;
};

export const values: Value[] = [
  {
    title: 'Commitment',
    icon: ShieldCheck,
    body: 'We promise to deliver our projects without compromising safety or quality for cost saving.',
  },
  {
    title: 'One Team',
    icon: Users,
    body: 'We pride ourselves on collaborating with all stakeholders to deliver the project within time constraints and cost parameters.',
  },
  {
    title: 'Innovation',
    icon: Lightbulb,
    body: 'We achieve construction solutions through utilising breakthroughs in today’s technology.',
  },
  {
    title: 'Candour',
    icon: MessageSquareQuote,
    body: 'We prioritise authenticity, integrity and respect in all that we do.',
  },
  {
    title: 'Community',
    icon: HeartHandshake,
    body: 'We involve the local community to enhance both the project and the wider flow-on effect.',
  },
];

export const cultureValues: Value[] = [
  values[0],
  values[1],
  {
    title: 'Innovation',
    icon: Lightbulb,
    body: 'Forward-thinking solutions using the newest technology to solve tomorrow’s construction challenges today.',
  },
  {
    title: 'Community',
    icon: Leaf,
    body: 'We involve the local community and minimise our environmental footprint on every project.',
  },
  values[3],
];

export const stats = [
  { value: 2002, label: 'Established', suffix: '', format: 'year' as const },
  { value: 35, label: 'Years of combined experience', suffix: '+' },
  { value: 90, label: 'Skilled employees', suffix: '' },
  { value: 100, label: 'Committed to PNG', suffix: '%' },
];

export const environmentParagraphs = [
  'As part of our standard operating procedures, we are committed to preventing pollution and environmental damage, complying with the highest level of legislation and regulations available, to preserve PNG’s untouched landscape and natural environment.',
  'We engage with local communities to understand and be considerate of their needs while working in remote areas of PNG. We understand their inevitable connection with the project outcomes and deeply respect their right to be considered within each project stage.',
  'With this in mind, we ensure we undertake thorough and ongoing community liaison before and throughout our projects.',
];

export const featuredServices = [
  'Project management',
  'Drill and blast',
  'Long haul solutions',
  'Surveying',
  'Plant hire',
  'Engineering services',
  'Mine access & haul roads',
  'Tailings dam',
  'Airfields',
  'Bulk earthworks',
  'Bridge works',
  'Road works',
  'Pipe works',
  'Concrete works',
  'Drainage',
  'Crushing & material processing',
];
