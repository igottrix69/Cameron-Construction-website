export const site = {
  name: 'Cameron Construction Services',
  shortName: 'Cameron Construction',
  tagline: 'Committed to exceed your expectations',
  established: 2002,
  employees: 90,
  yearsExperience: 35,
  location: 'Lae, Morobe Province, Papua New Guinea',
  description:
    'A civil construction company based in Lae, Papua New Guinea, specialising in construction and aggregate services across PNG — including remote and challenging environments.',
  url: 'https://www.cameronpng.com',
  contact: {
    headOffice:
      'Portion 1041, 11 Mile, Erap Okuk Highway, Lae, Morobe Province, Papua New Guinea',
    postal: 'PO Box 3116 Lae, MP, Papua New Guinea',
    phones: ['+675 7411 2404', '+675 7411 2505'],
    email: 'info@cameronpng.com',
  },
  social: [
    { name: 'Facebook', href: '#', icon: 'facebook' },
    { name: 'LinkedIn', href: '#', icon: 'linkedin' },
  ],
} as const;

export type NavChild = { label: string; href: string; description?: string };
export type NavItem = { label: string; href: string; children?: NavChild[] };

export const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'About Us',
    href: '/about',
    children: [
      { label: 'Company Profile', href: '/about/company-profile', description: 'Who we are, since 2002' },
      { label: 'Responsibility', href: '/about/responsibility', description: 'Environment & community' },
      { label: 'Team', href: '/about/team', description: 'The right people for the job' },
      { label: 'Jobs', href: '/about/jobs', description: 'Current vacancies' },
    ],
  },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'Machinery Hire', href: '/services/machinery-hire', description: 'Finding the right equipment' },
      { label: 'Equipment for Sale', href: '/services/equipment-for-sale', description: 'Reliable plant & parts' },
      { label: 'Labour Hire', href: '/services/labour-hire', description: 'A dedicated team' },
      { label: 'Construction Services', href: '/services/construction-services', description: 'Civil & roadworks' },
      { label: 'Aggregate Services', href: '/services/aggregate-services', description: 'NATA-tested materials' },
      { label: 'Concrete Solutions', href: '/services/concrete-solutions', description: 'Ready-mix & more' },
    ],
  },
  {
    label: 'Recruitment',
    href: '/recruitment',
    children: [{ label: 'Culture', href: '/recruitment/culture', description: 'Our values at work' }],
  },
  { label: 'Blogs', href: '/blogs' },
  { label: 'Contact Us', href: '/contact' },
];

export const aboutLinks = navItems.find((n) => n.label === 'About Us')!.children!;
export const serviceLinks = navItems.find((n) => n.label === 'Services')!.children!;
export const recruitmentLinks = navItems.find((n) => n.label === 'Recruitment')!.children!;

export const legalLinks = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms & Conditions', href: '/terms' },
  { label: 'Cookie Policy', href: '/cookie-policy' },
];
