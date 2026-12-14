import type { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { site } from '@/lib/data/site';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description:
    'How the Cameron Construction Services website uses cookies and similar technologies.',
};

export default function CookiePolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Cookie Policy"
        description="How our website uses cookies and similar technologies."
        crumbs={[{ label: 'Cookie Policy' }]}
      />

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="prose prose-navy mx-auto max-w-3xl text-base leading-relaxed text-gray-mid [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-navy [&_h3]:mt-6 [&_h3]:font-display [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-navy [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5 [&_li]:mt-1">
            <p className="text-sm text-gray-mid">
              Last updated: 14 December 2024
            </p>

            <h2>1. What are cookies?</h2>
            <p>
              Cookies are small text files that are placed on your device when you visit a website.
              They are widely used to make websites work more efficiently and to provide information
              to the site operators.
            </p>

            <h2>2. How we use cookies</h2>
            <p>
              The {site.name} website currently uses a minimal set of cookies and similar
              technologies:
            </p>

            <h3>Essential cookies</h3>
            <p>
              These are necessary for the website to function properly. They do not collect personal
              information and cannot be disabled. They include:
            </p>
            <ul>
              <li>Cookie consent preference (to remember your cookie choices)</li>
            </ul>

            <h3>Third-party cookies</h3>
            <p>
              Some third-party services embedded on our website may set their own cookies:
            </p>
            <ul>
              <li>
                <strong>Google Maps:</strong> Our contact page embeds a Google Maps widget, which may
                set cookies to function properly. These are governed by{' '}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange hover:underline"
                >
                  Google&apos;s Privacy Policy
                </a>
                .
              </li>
              <li>
                <strong>Google Fonts:</strong> We load fonts from Google&apos;s servers, which may
                collect limited technical data. This is governed by{' '}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange hover:underline"
                >
                  Google&apos;s Privacy Policy
                </a>
                .
              </li>
            </ul>

            <h2>3. Managing cookies</h2>
            <p>
              You can control and manage cookies through your browser settings. Most browsers allow
              you to:
            </p>
            <ul>
              <li>View what cookies are stored and delete them individually</li>
              <li>Block third-party cookies</li>
              <li>Block cookies from specific websites</li>
              <li>Block all cookies</li>
              <li>Delete all cookies when you close your browser</li>
            </ul>
            <p>
              Please note that blocking or deleting cookies may affect the functionality of this
              website.
            </p>

            <h2>4. Changes to this policy</h2>
            <p>
              We may update this Cookie Policy if we introduce new technologies or change how we use
              cookies. Any changes will be posted on this page with an updated revision date.
            </p>

            <h2>5. Contact us</h2>
            <p>
              If you have any questions about our use of cookies, please contact us:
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
