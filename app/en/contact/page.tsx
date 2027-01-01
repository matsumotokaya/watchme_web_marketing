import { meta } from '@/lib/site';
import ContactForm from '@/components/ContactForm';

export const metadata = meta('en', 'contact', 'Contact us | WatchMe', 'Ask the WatchMe Team a question or discuss using WatchMe in your work.');

export default function ContactPage() {
  return (
    <main className="policy-page">
      <div className="policy-container">
        <div className="policy-header">
          <h1>Contact us</h1>
        </div>

        <p className="policy-intro">
          Have a question about WatchMe? Send us a message below and we’ll reply to the email address you provide. You can also email support@hey-watch.me.
        </p>

        <ContactForm lang="en" />
      </div>
    </main>
  );
}
