import type { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { site } from '@/lib/data/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How Cameron Construction Services collects, uses and protects your personal information.',
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="How we collect, use, store and protect your personal information."
        crumbs={[{ label: 'Privacy Policy' }]}
      />

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="prose prose-navy mx-auto max-w-3xl text-base leading-relaxed text-gray-mid [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-navy [&_h3]:mt-6 [&_h3]:font-display [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-navy [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5 [&_li]:mt-1">
            <p className="text-sm text-gray-mid">
              Last updated: 14 December 2024
            </p>

            <h2>1. Who we are</h2>
            <p>
              {site.name} (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) is a civil construction
              company based at {site.contact.headOffice}. We are committed to protecting the privacy
              of individuals who visit our website and use our services.
            </p>

            <h2>2. Information we collect</h2>
            <h3>Information you provide</h3>
            <p>When you use our contact or recruitment forms, we may collect:</p>
            <ul>
              <li>Your name</li>
              <li>Email address</li>
              <li>Phone number</li>
              <li>Message content or subject matter</li>
              <li>CV or resume files (recruitment form)</li>
              <li>Position of interest and employment type preference</li>
            </ul>

            <h3>Information collected automatically</h3>
            <p>
              When you visit our website, we may automatically collect certain technical
              information, including:
            </p>
            <ul>
              <li>Your IP address</li>
              <li>Browser type and version</li>
              <li>Pages visited and time spent on those pages</li>
              <li>Referring website address</li>
              <li>Device type and operating system</li>
            </ul>

            <h2>3. How we use your information</h2>
            <p>We use the information we collect to:</p>
            <ul>
              <li>Respond to your enquiries and provide customer service</li>
              <li>Process recruitment applications</li>
              <li>Improve our website and services</li>
              <li>Comply with legal obligations</li>
              <li>Protect our legitimate business interests</li>
            </ul>

            <h2>4. Legal basis for processing</h2>
            <p>
              We process your personal information on the following legal bases:
            </p>
            <ul>
              <li>
                <strong>Consent:</strong> When you submit a form on our website, you consent to us
                processing the information you provide for the stated purpose.
              </li>
              <li>
                <strong>Legitimate interest:</strong> We may process information to improve our
                services and protect our business.
              </li>
              <li>
                <strong>Legal obligation:</strong> We may process information where required by Papua
                New Guinea law.
              </li>
            </ul>

            <h2>5. How we store and protect your information</h2>
            <p>
              We take reasonable steps to protect your personal information from unauthorised access,
              use, modification or disclosure. Personal information is stored securely and retained
              only for as long as necessary to fulfil the purpose for which it was collected, or as
              required by law.
            </p>

            <h2>6. Sharing your information</h2>
            <p>
              We do not sell your personal information to third parties. We may share your
              information with:
            </p>
            <ul>
              <li>
                Service providers who assist us in operating our website and conducting our business,
                subject to confidentiality obligations
              </li>
              <li>
                Government authorities or law enforcement where required by law or to protect our
                legal rights
              </li>
            </ul>

            <h2>7. Third-party services</h2>
            <p>Our website may contain links to third-party websites or use third-party services such as:</p>
            <ul>
              <li>Google Maps (embedded map on our contact page)</li>
              <li>Google Fonts (web fonts)</li>
            </ul>
            <p>
              These services have their own privacy policies. We encourage you to review them. We are
              not responsible for the privacy practices of third-party websites or services.
            </p>

            <h2>8. Your rights</h2>
            <p>You have the right to:</p>
            <ul>
              <li>Request access to the personal information we hold about you</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of your personal information</li>
              <li>Withdraw consent at any time</li>
            </ul>
            <p>
              To exercise any of these rights, please contact us using the details below.
            </p>

            <h2>9. Children&apos;s privacy</h2>
            <p>
              Our website and services are not directed at individuals under the age of 18. We do not
              knowingly collect personal information from children.
            </p>

            <h2>10. Changes to this policy</h2>
            <p>
              We may update this Privacy Policy from time to time. Any changes will be posted on this
              page with an updated revision date. We encourage you to review this page periodically.
            </p>

            <h2>11. Contact us</h2>
            <p>
              If you have any questions about this Privacy Policy or how we handle your personal
              information, please contact us:
            </p>
            <ul>
              <li>
                Email:{' '}
                <a href={`mailto:${site.contact.email}`} className="text-orange hover:underline">
                  {site.contact.email}
                </a>
              </li>
              <li>Phone: {site.contact.phones[0]}</li>
              <li>Address: {site.contact.headOffice}</li>
            </ul>
          </div>
        </Container>
      </section>
    </>
  );
}
