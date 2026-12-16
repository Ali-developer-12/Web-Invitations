import { whatsappLink } from '../data/site.js';

// Simple, honest Privacy and Terms pages.
// TODO (team): have these reviewed before launch and fill in the legal
// business name, contact email and governing details. Do not add claims
// here that the service does not actually follow.
const CONTENT = {
  privacy: {
    eyebrow: 'Privacy',
    title: 'Privacy policy',
    intro:
      'We keep this simple: we only collect what we need to make your invitation, and we never sell your details.',
    sections: [
      {
        heading: 'What we collect',
        body: 'When you order or ask for a preview, we receive the details you send us on WhatsApp — your name, event details, and any photos or music you choose to share. The free preview builder on this website runs entirely in your browser; nothing you type there is sent to us until you tap the WhatsApp order button.',
      },
      {
        heading: 'How we use it',
        body: 'Your details are used to design your invitation, send your preview and final link, and provide support. Guest RSVP replies are shown to you, the host, so you can plan your event.',
      },
      {
        heading: 'What we never do',
        body: 'We do not sell personal data, we do not add your guests to marketing lists, and we do not publish your invitation link anywhere. Your link is private to the people you share it with.',
      },
      {
        heading: 'Removing your data',
        body: 'Message us on WhatsApp at any time and we will delete your invitation and the details you sent us. After deletion the link will stop working, so please only ask once your event is over.',
      },
      {
        heading: 'Cookies',
        body: 'This website does not use advertising or tracking cookies. Your browser may store your builder details locally so you do not lose them if the page reloads.',
      },
    ],
  },
  terms: {
    eyebrow: 'Terms',
    title: 'Terms of service',
    intro:
      'Plain-English terms for ordering an animated invitation from Bytellia Invitations.',
    sections: [
      {
        heading: 'Preview before you pay',
        body: 'We prepare a preview with your details first, marked with a SAMPLE watermark. You check the names, date and design and ask for reasonable tweaks. Payment is only due once you approve the preview and ask us to finalise your link.',
      },
      {
        heading: 'Pricing',
        body: 'Prices are per invitation, not per guest, and are shown on the Pricing page. Optional extras are confirmed with you on WhatsApp before any work starts, so the total is never a surprise.',
      },
      {
        heading: 'Delivery',
        body: 'Essential and Premium invitations are typically ready within 2 days of receiving your complete details; Luxury custom designs within 3 days. If anything delays your invitation, we will tell you on WhatsApp as soon as we know.',
      },
      {
        heading: 'Changes',
        body: 'Small corrections — names, date, time or venue — are fixed on the same link at no extra cost. Larger redesigns after approval may carry a small fee, always confirmed with you first.',
      },
      {
        heading: 'Your content',
        body: 'You are responsible for having the right to use any photos, music and wording you send us. We will not use your content for anything other than your invitation without asking first.',
      },
      {
        heading: 'Refunds',
        body: 'If we cannot deliver your invitation as approved in the preview, we will put it right or refund your payment. Because previews are approved before payment, refunds for change of mind after final delivery are handled case by case on WhatsApp.',
      },
    ],
  },
};

export default function Legal({ kind }) {
  const page = CONTENT[kind] ?? CONTENT.privacy;
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{page.eyebrow}</span>
          <h1>{page.title}</h1>
          <p>{page.intro}</p>
        </div>
      </section>
      <section className="section legal-section">
        <div className="container legal-body">
          {page.sections.map((section) => (
            <article key={section.heading}>
              <h2>{section.heading}</h2>
              <p>{section.body}</p>
            </article>
          ))}
          <p className="legal-note">
            Questions about this page?{' '}
            <a
              href={whatsappLink('Hello Bytellia Invitations! I have a question about your terms or privacy policy.')}
              target="_blank"
              rel="noreferrer"
            >
              Ask us on WhatsApp
            </a>
            .
          </p>
        </div>
      </section>
    </main>
  );
}
