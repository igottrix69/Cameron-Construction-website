import type { LucideIcon } from 'lucide-react';
import {
  Truck,
  Tag,
  Users,
  Building2,
  Mountain,
  Layers,
} from 'lucide-react';

export type Service = {
  slug: string;
  title: string;
  icon: LucideIcon;
  headline: string;
  summary: string;
  intro: string[];
  highlights?: { title: string; body: string }[];
  features?: string[];
};

export const services: Service[] = [
  {
    slug: 'machinery-hire',
    title: 'Machinery Hire',
    icon: Truck,
    headline: 'Finding the Right Equipment',
    summary: 'Adaptable, reliable and cost-effective machinery hire with end-to-end service and delivery guarantees.',
    intro: [
      'Choosing the right plant for the job is the difference between a project that runs to schedule and one that stalls. Our team consults with you to match the correct machinery to your site conditions, scope and timeline.',
      'Every machine in our fleet is serviced to industry standards and maintained by our own technicians, so you hire equipment you can depend on. From delivery to demobilisation, we manage the end-to-end service and guarantee the gear arrives when you need it.',
    ],
    highlights: [
      { title: 'Adaptable Solutions', body: 'A broad fleet and flexible hire terms scaled to your project size and duration.' },
      { title: 'Reliable Service', body: 'Industry-standard servicing and in-house maintenance keep uptime high.' },
      { title: 'Cost Effective', body: 'Hire only what you need, when you need it — no idle capital on your books.' },
    ],
  },
  {
    slug: 'equipment-for-sale',
    title: 'Equipment for Sale',
    icon: Tag,
    headline: 'Reliable and Efficient Equipment for Sale',
    summary: 'Quality used plant, rollers, dozers, excavators and parts — priced in Kina and ready to work.',
    intro: [
      'Our Equipment Sales Division offers quality used plant and parts that have been maintained to a high standard. Whether you are expanding your own fleet or sourcing a single machine, we can help you find efficient, reliable equipment.',
      'Browse a selection of our current listings below. Pricing is in Papua New Guinea Kina (K). Contact our team for availability, inspection and delivery options.',
    ],
    highlights: [
      { title: 'Inspected & Maintained', body: 'Every machine is serviced and assessed before listing.' },
      { title: 'Transparent Pricing', body: 'Clear pricing in Kina with no hidden costs.' },
      { title: 'Nationwide Delivery', body: 'We arrange logistics across PNG, including remote sites.' },
    ],
  },
  {
    slug: 'labour-hire',
    title: 'Labour Hire',
    icon: Users,
    headline: 'A Dedicated Team For Your Projects',
    summary: 'Vetted, experienced contractors supplied as a cost-effective, time-saving workforce solution.',
    intro: [
      'Finding skilled, reliable people is one of the hardest parts of delivering a project. We vet and hire experienced contractors so you can scale your workforce up or down without the overhead of recruitment.',
      'Our labour hire is a cost-effective, time-saving solution that puts the right people on your site — ready to work safely and productively from day one.',
    ],
    highlights: [
      { title: 'Adaptable Solutions', body: 'Scale your crew to the exact demands of each project phase.' },
      { title: 'Reliable Service', body: 'Every contractor is vetted for skills, safety and experience.' },
      { title: 'Cost Effective', body: 'Remove the time and cost of recruiting and onboarding.' },
    ],
  },
  {
    slug: 'construction-services',
    title: 'Construction Services',
    icon: Building2,
    headline: 'Cameron Construction Solution',
    summary: 'Full-scope civil construction — roads, drainage, earthworks, mining support and concrete works.',
    intro: [
      'We deliver a comprehensive range of civil construction services across Papua New Guinea. From major arterial roads to mining support infrastructure, our team brings the plant, people and engineering knowledge to execute complex projects on time and on budget.',
    ],
    features: [
      'Road and major arterial route construction',
      'Road rehabilitation and maintenance',
      'Civil works for industrial and airport sites',
      'Drainage infrastructure',
      'Plant earthworks and structural footings',
      'Site drainage',
      'In-ground pipe work',
      'Land remediation',
      'Industrial pavement construction',
      'Residential & industrial subdivision construction',
      'Mining support infrastructure',
      'Environmental projects',
      'Wetland construction',
      'Landfill construction',
      'Electrical & industrial hardstands',
      'Concrete works',
    ],
  },
  {
    slug: 'aggregate-services',
    title: 'Aggregate Services',
    icon: Mountain,
    headline: 'What is Aggregate?',
    summary: 'NATA-tested roadbase, coarse, sealing and fine aggregates, sands and rock to DoW, NAC and AS/NZS standards.',
    intro: [
      'Aggregate is the granular material — crushed rock, gravel, sand — that forms the backbone of roads, concrete and civil works. The right aggregate, correctly graded and tested, is essential to a durable result.',
      'Our products are NATA-tested and comply with DoW, NAC, QLD Main Roads specifications and NZ/AS standards, so you can specify with confidence.',
    ],
    highlights: [
      { title: 'Roadbase & Fill Materials', body: 'Basecourse CBR80, Sub base CBR80, Builders Mix, Select Fill.' },
      { title: 'Coarse Aggregates', body: '10mm and 20mm for concrete, asphalt and sealing.' },
      { title: 'Sealing Aggregates', body: '10mm, 14mm and 20mm for roads and carparks.' },
      { title: 'Fine Aggregates & Sands', body: 'Fine Sand, Washed River Sand, Manufactured Coarse Sand.' },
      { title: 'Rock', body: 'Rock Spalls (gabion), Armour Rock and Gabion.' },
      { title: 'Compliance', body: 'DoW, NAC, QLD Main Roads, NZ/AS standards. NATA-tested.' },
    ],
  },
  {
    slug: 'concrete-solutions',
    title: 'Concrete Solutions',
    icon: Layers,
    headline: 'For All Your Concrete Requirements',
    summary: 'Ready-mix concrete, reliable supply and expert advice at competitive pricing for commercial and industrial builds.',
    intro: [
      'Concrete is at the heart of almost every civil and industrial build. Our ready-mix concrete services deliver consistent, high-quality concrete with reliable supply and expert advice.',
      'As part of a strategic expansion to meet industry needs, our concrete solutions support commercial and industrial developments right across the region.',
    ],
    highlights: [
      { title: 'High-Quality Concrete', body: 'Consistent, specification-compliant mixes.' },
      { title: 'Reliable Supply', body: 'Dependable delivery that keeps your pour on schedule.' },
      { title: 'Expert Advice', body: 'Guidance on the right mix for your application.' },
      { title: 'Competitive Pricing', body: 'Value without compromising quality.' },
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
