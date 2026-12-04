import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { StaggerGroup, StaggerItem } from '@/components/ui/ScrollReveal';
import { ServiceCard } from '@/components/cards/ServiceCard';
import { services } from '@/lib/data/services';

export function ServicesGrid({
  eyebrow = 'What we do',
  title = 'End-to-end civil construction services',
  description = 'From plant hire to full civil works, aggregate supply and ready-mix concrete — one trusted partner for your project.',
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
}) {
  return (
    <section className="bg-gray-fog py-20 sm:py-24">
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        <StaggerGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <StaggerItem key={service.slug}>
              <ServiceCard service={service} index={i} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
