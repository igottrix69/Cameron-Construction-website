import type { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { site } from '@/lib/data/site';

export const metadata: Metadata = {
  title: 'Terms and Conditions',
  description:
    'Terms and conditions governing the use of the Cameron Construction Services website.',
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms and Conditions"
        description="Please read these terms carefully before using our website."
        crumbs={[{ label: 'Terms and Conditions' }]}
      />

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="prose prose-navy mx-auto max-w-3xl text-base leading-relaxed text-gray-mid [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-navy [&_h3]:mt-6 [&_h3]:font-display [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-navy [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5 [&_li]:mt-1">
            <p className="text-sm text-gray-mid">
              Last updated: 14 December 2024
            </p>

            <h2>1. Acceptance of terms</h2>
            <p>
              By accessing and using the {site.name} website (&quot;the Site&quot;), you agree to be
              bound by these Terms and Conditions. If you do not agree with any part of these terms,
              please do not use the Site.
            </p>

            <h2>2. About us</h2>
            <p>
              The Site is operated by {site.name}, a civil construction company based at{' '}
              {site.contact.headOffice}. References to &quot;we&quot;, &quot;us&quot; or
              &quot;our&quot; refer to {site.name}.
            </p>

            <h2>3. Use of the Site</h2>
            <p>You agree to use the Site only for lawful purposes and in a manner that does not:</p>
            <ul>
              <li>Infringe the rights of any third party</li>
              <li>Restrict or inhibit anyone else&apos;s use of the Site</li>
              <li>Violate any applicable law or regulation in Papua New Guinea or elsewhere</li>
              <li>
                Attempt to gain unauthorised access to any part of the Site, its servers, or any
                connected systems
              </li>
            </ul>

            <h2>4. Information accuracy</h2>
            <p>
              We make reasonable efforts to ensure the information on the Site is accurate and up to
              date. However, the content is provided for general information purposes only and does
              not constitute professional advice. We do not warrant the completeness, reliability or
              accuracy of any information on the Site.
            </p>
            <p>
              Equipment listings, prices and availability are indicative only and subject to change
              without notice. Please contact our team for current pricing and availability.
            </p>

            <h2>5. Intellectual property</h2>
            <p>
              All content on the Site — including text, design, logos, graphics and layout — is the
              property of {site.name} or its licensors and is protected by copyright and other
              intellectual property laws. You may not reproduce, distribute or modify any content
              without our prior written consent.
            </p>

            <h2>6. Third-party links and services</h2>
            <p>
              The Site may contain links to third-party websites or embed third-party services (such
              as Google Maps). We are not responsible for the content, privacy practices or
              availability of these external sites or services. Accessing them is at your own risk.
            </p>

            <h2>7. Forms and submissions</h2>
            <p>
              When you submit information through our contact or recruitment forms, you agree that:
            </p>
            <ul>
              <li>The information you provide is accurate and truthful</li>
              <li>
                You consent to us processing the information in accordance with our{' '}
                <a href="/privacy-policy" className="text-orange hover:underline">
                  Privacy Policy
                </a>
              </li>
              <li>
                Submitting an enquiry or application does not create a contractual obligation on
                either party
              </li>
            </ul>

            <h2>8. Limitation of liability</h2>
            <p>
              To the fullest extent permitted by law, {site.name} shall not be liable for any
              direct, indirect, incidental, special or consequential damages arising from:
            </p>
            <ul>
              <li>Your use of or inability to use the Site</li>
              <li>Any errors or omissions in the Site&apos;s content</li>
              <li>
                Any unauthorised access to or use of our servers and/or any personal information
                stored therein
              </li>
              <li>Any interruption or cessation of the Site</li>
            </ul>

            <h2>9. Indemnification</h2>
            <p>
              You agree to indemnify and hold harmless {site.name}, its directors, officers,
              employees and agents from any claims, damages, losses or expenses arising from your use
              of the Site or your breach of these Terms.
            </p>

            <h2>10. Governing law</h2>
            <p>
              These Terms and Conditions are governed by and construed in accordance with the laws of
              the Independent State of Papua New Guinea. Any disputes arising from the use of the
              Site shall be subject to the exclusive jurisdiction of the courts of Papua New Guinea.
            </p>

            <h2>11. Changes to these terms</h2>
            <p>
              We reserve the right to update these Terms and Conditions at any time. Changes will be
              posted on this page with an updated revision date. Your continued use of the Site after
              changes are posted constitutes your acceptance of the revised terms.
            </p>

            <h2>12. Contact us</h2>
            <p>If you have any questions about these Terms and Conditions, please contact us:</p>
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
