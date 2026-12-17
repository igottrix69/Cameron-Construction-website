'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  FileText,
  Save,
  CheckCircle2,
  RotateCcw,
  ImageIcon,
} from 'lucide-react';
import { getSectionContent, setContent } from '@/lib/admin/store';

type Field = {
  key: string;
  label: string;
  type: 'text' | 'textarea' | 'image';
  placeholder?: string;
  defaultValue: string;
};

type SectionConfig = {
  title: string;
  description: string;
  fields: Field[];
};

const sections: Record<string, SectionConfig> = {
  home: {
    title: 'Home Page',
    description: 'Edit the home page hero section and main content',
    fields: [
      { key: 'heroTagline', label: 'Hero Tagline', type: 'text', defaultValue: 'Committed to exceed your expectations', placeholder: 'Main headline' },
      { key: 'heroSubtitle', label: 'Hero Subtitle', type: 'textarea', defaultValue: 'A civil construction partner specialising in construction and aggregate services across PNG — delivering high-quality work safely, on time and on budget.', placeholder: 'Supporting text below the headline' },
      { key: 'heroImage', label: 'Hero Background Image', type: 'image', defaultValue: '/images/hero-home.webp', placeholder: '/images/hero-home.webp' },
      { key: 'qualityHeading', label: 'Quality Section Heading', type: 'text', defaultValue: 'Our commitment to quality and safety' },
      { key: 'qualityImage', label: 'Quality Section Image', type: 'image', defaultValue: '/images/quality.webp', placeholder: '/images/quality.webp' },
      { key: 'environmentImage', label: 'Environment Section Image', type: 'image', defaultValue: '/images/environment.webp', placeholder: '/images/environment.webp' },
    ],
  },
  about: {
    title: 'About Page',
    description: 'Edit the About Us landing page',
    fields: [
      { key: 'heading', label: 'Page Heading', type: 'text', defaultValue: 'A partner, not just a contractor' },
      { key: 'description', label: 'Page Description', type: 'textarea', defaultValue: 'For almost 20 years we have employed the most experienced and skilled construction team we can find — dedicated to exceeding our clients\' expectations.' },
      { key: 'image', label: 'Hero Image', type: 'image', defaultValue: '', placeholder: '/images/about.webp' },
    ],
  },
  'company-profile': {
    title: 'Company Profile',
    description: 'Edit the company profile page',
    fields: [
      { key: 'heading', label: 'Page Heading', type: 'text', defaultValue: 'Who we are' },
      { key: 'intro', label: 'Introduction', type: 'textarea', defaultValue: 'Cameron Construction Services was incorporated in Papua New Guinea in 2002.' },
      { key: 'image', label: 'Profile Image', type: 'image', defaultValue: '/images/company-profile.webp', placeholder: '/images/company-profile.webp' },
    ],
  },
  team: {
    title: 'Team Page',
    description: 'Edit the team section',
    fields: [
      { key: 'heading', label: 'Page Heading', type: 'text', defaultValue: 'The right people for the right job' },
      { key: 'description', label: 'Description', type: 'textarea', defaultValue: 'Our team is the backbone of everything we deliver.' },
      { key: 'image', label: 'Team Image', type: 'image', defaultValue: '/images/team.webp', placeholder: '/images/team.webp' },
    ],
  },
  responsibility: {
    title: 'Responsibility Page',
    description: 'Edit the environmental & community responsibility page',
    fields: [
      { key: 'heading', label: 'Page Heading', type: 'text', defaultValue: 'Responsibility' },
      { key: 'environmentP1', label: 'Environment Paragraph 1', type: 'textarea', defaultValue: 'As part of our standard operating procedures, we are committed to preventing pollution and environmental damage...' },
      { key: 'environmentP2', label: 'Environment Paragraph 2', type: 'textarea', defaultValue: 'We engage with local communities to understand and be considerate of their needs...' },
      { key: 'environmentP3', label: 'Environment Paragraph 3', type: 'textarea', defaultValue: 'With this in mind, we ensure we undertake thorough and ongoing community liaison...' },
    ],
  },
  contact: {
    title: 'Contact Page',
    description: 'Edit the contact page content',
    fields: [
      { key: 'heading', label: 'Page Heading', type: 'text', defaultValue: 'Let\'s build something together' },
      { key: 'description', label: 'Description', type: 'textarea', defaultValue: 'Whether you need machinery, materials or a full civil works partner, our team in Lae is ready to help.' },
      { key: 'formHeading', label: 'Form Heading', type: 'text', defaultValue: 'Send us a message' },
    ],
  },
  recruitment: {
    title: 'Recruitment Page',
    description: 'Edit the recruitment landing page',
    fields: [
      { key: 'heading', label: 'Page Heading', type: 'text', defaultValue: 'Build your career with us' },
      { key: 'description', label: 'Description', type: 'textarea', defaultValue: 'Join a team that values safety, quality and community.' },
    ],
  },
  culture: {
    title: 'Culture Page',
    description: 'Edit the company culture page',
    fields: [
      { key: 'heading', label: 'Page Heading', type: 'text', defaultValue: 'Our values at work' },
      { key: 'description', label: 'Description', type: 'textarea', defaultValue: 'Five values guide how we operate, treat each other and serve our clients.' },
    ],
  },
  'machinery-hire': {
    title: 'Machinery Hire',
    description: 'Edit the Machinery Hire service page',
    fields: [
      { key: 'headline', label: 'Headline', type: 'text', defaultValue: 'Finding the Right Equipment' },
      { key: 'summary', label: 'Summary', type: 'textarea', defaultValue: 'Adaptable, reliable and cost-effective machinery hire with end-to-end service and delivery guarantees.' },
      { key: 'intro', label: 'Introduction', type: 'textarea', defaultValue: 'Choosing the right plant for the job is the difference between a project that runs to schedule and one that stalls...' },
      { key: 'image', label: 'Hero Image', type: 'image', defaultValue: '', placeholder: '/images/machinery-hire.webp' },
    ],
  },
  'equipment-for-sale': {
    title: 'Equipment for Sale',
    description: 'Edit the Equipment for Sale service page (manage listings in Equipment Store)',
    fields: [
      { key: 'headline', label: 'Headline', type: 'text', defaultValue: 'Reliable and Efficient Equipment for Sale' },
      { key: 'summary', label: 'Summary', type: 'textarea', defaultValue: 'Quality used plant, rollers, dozers, excavators and parts — priced in Kina and ready to work.' },
      { key: 'intro', label: 'Introduction', type: 'textarea', defaultValue: 'Our Equipment Sales Division offers quality used plant and parts...' },
      { key: 'image', label: 'Hero Image', type: 'image', defaultValue: '', placeholder: '/images/equipment.webp' },
    ],
  },
  'labour-hire': {
    title: 'Labour Hire',
    description: 'Edit the Labour Hire service page',
    fields: [
      { key: 'headline', label: 'Headline', type: 'text', defaultValue: 'A Dedicated Team For Your Projects' },
      { key: 'summary', label: 'Summary', type: 'textarea', defaultValue: 'Vetted, experienced contractors supplied as a cost-effective, time-saving workforce solution.' },
      { key: 'intro', label: 'Introduction', type: 'textarea', defaultValue: 'Finding skilled, reliable people is one of the hardest parts of delivering a project...' },
      { key: 'image', label: 'Hero Image', type: 'image', defaultValue: '', placeholder: '/images/labour-hire.webp' },
    ],
  },
  'construction-services': {
    title: 'Construction Services',
    description: 'Edit the Construction Services page',
    fields: [
      { key: 'headline', label: 'Headline', type: 'text', defaultValue: 'Cameron Construction Solution' },
      { key: 'summary', label: 'Summary', type: 'textarea', defaultValue: 'Full-scope civil construction — roads, drainage, earthworks, mining support and concrete works.' },
      { key: 'intro', label: 'Introduction', type: 'textarea', defaultValue: 'We deliver a comprehensive range of civil construction services across Papua New Guinea...' },
      { key: 'image', label: 'Hero Image', type: 'image', defaultValue: '', placeholder: '/images/construction.webp' },
    ],
  },
  'aggregate-services': {
    title: 'Aggregate Services',
    description: 'Edit the Aggregate Services page',
    fields: [
      { key: 'headline', label: 'Headline', type: 'text', defaultValue: 'What is Aggregate?' },
      { key: 'summary', label: 'Summary', type: 'textarea', defaultValue: 'NATA-tested roadbase, coarse, sealing and fine aggregates, sands and rock...' },
      { key: 'intro', label: 'Introduction', type: 'textarea', defaultValue: 'Aggregate is the granular material — crushed rock, gravel, sand — that forms the backbone of roads...' },
      { key: 'image', label: 'Hero Image', type: 'image', defaultValue: '', placeholder: '/images/aggregate.webp' },
    ],
  },
  'concrete-solutions': {
    title: 'Concrete Solutions',
    description: 'Edit the Concrete Solutions page',
    fields: [
      { key: 'headline', label: 'Headline', type: 'text', defaultValue: 'For All Your Concrete Requirements' },
      { key: 'summary', label: 'Summary', type: 'textarea', defaultValue: 'Ready-mix concrete, reliable supply and expert advice...' },
      { key: 'intro', label: 'Introduction', type: 'textarea', defaultValue: 'Concrete is at the heart of almost every civil and industrial build...' },
      { key: 'image', label: 'Hero Image', type: 'image', defaultValue: '', placeholder: '/images/concrete.webp' },
    ],
  },
};

function ContentEditorInner() {
  const searchParams = useSearchParams();
  const sectionKey = searchParams.get('section') || 'home';
  const config = sections[sectionKey];
  const [values, setValues] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!config) return;
    const stored = getSectionContent(sectionKey);
    const initial: Record<string, string> = {};
    config.fields.forEach((f) => {
      initial[f.key] = stored[f.key] ?? f.defaultValue;
    });
    setValues(initial);
    setSaved(false);
  }, [sectionKey, config]);

  if (!config) {
    return (
      <div className="p-8 text-center text-slate-500">
        Section not found. Select a section from the sidebar.
      </div>
    );
  }

  const handleSave = () => {
    setContent(sectionKey, values);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleReset = () => {
    const initial: Record<string, string> = {};
    config.fields.forEach((f) => {
      initial[f.key] = f.defaultValue;
    });
    setValues(initial);
    setContent(sectionKey, initial);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-3 text-2xl font-bold text-slate-900">
            <FileText className="h-7 w-7 text-blue-600" />
            {config.title}
          </h1>
          <p className="mt-1 text-sm text-slate-500">{config.description}</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
          >
            <RotateCcw className="h-4 w-4" />
            Reset to Default
          </button>
          <button
            onClick={handleSave}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            {saved ? <CheckCircle2 className="h-4 w-4" /> : <Save className="h-4 w-4" />}
            {saved ? 'Saved!' : 'Save Changes'}
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="space-y-6">
          {config.fields.map((field) => (
            <div key={field.key}>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                {field.type === 'image' && (
                  <ImageIcon className="mb-0.5 mr-1 inline h-4 w-4 text-slate-400" />
                )}
                {field.label}
              </label>
              {field.type === 'textarea' ? (
                <textarea
                  value={values[field.key] || ''}
                  onChange={(e) => setValues({ ...values, [field.key]: e.target.value })}
                  rows={4}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  placeholder={field.placeholder}
                />
              ) : field.type === 'image' ? (
                <div>
                  <input
                    value={values[field.key] || ''}
                    onChange={(e) => setValues({ ...values, [field.key]: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    placeholder={field.placeholder || 'Image path or URL'}
                  />
                  {values[field.key] && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={values[field.key]}
                      alt="Preview"
                      className="mt-2 h-40 rounded-lg object-cover"
                    />
                  )}
                </div>
              ) : (
                <input
                  value={values[field.key] || ''}
                  onChange={(e) => setValues({ ...values, [field.key]: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  placeholder={field.placeholder}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ContentPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[50vh] items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />
        </div>
      }
    >
      <ContentEditorInner />
    </Suspense>
  );
}
