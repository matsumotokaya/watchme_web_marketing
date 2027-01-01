import { meta } from '@/lib/site';
import Link from 'next/link';

export const metadata = meta('en', 'guide', 'Using WatchMe | WatchMe', 'Learn how to record a conversation, review results, check recording time and manage your data.');

// The page the welcome mail points to (platform docs/release.md, the section on the mails).
export default function GuidePage() {
  return (
    <main className="policy-page">
      <div className="policy-container">
        <div className="policy-header">
          <h1>Using WatchMe</h1>
          <p className="policy-date">Last updated December 6, 2026</p>
        </div>

        <p className="policy-intro">
          WatchMe lets you record everyday conversations on your iPhone, from dinner to homework, and look back on what happened. Here’s how to make your first recording and read the results. The app is currently available in Japanese only.
        </p>

        <p className="policy-intro">
          <Link className="underline" href="/en/use-cases">Read two fictional stories about a father and daughter and a married couple →</Link>
        </p>

        <div className="policy-section">
          <h2>1. Make a recording</h2>
          <ul>
            <li>Tap the record button on the home screen. Place your iPhone somewhere it can pick up everyone’s voices, such as the middle of the table.</li>
            <li>Recording continues with the screen off. The lock screen shows elapsed time and a stop button.</li>
            <li>Each recording stops automatically after 30 minutes.</li>
            <li>Before you start, get permission from everyone present.</li>
          </ul>
        </div>

        <div className="policy-section">
          <h2>2. Review the results</h2>
          <ul>
            <li>Analysis starts when you stop recording. You’ll get a notification a few minutes later when it’s ready.</li>
            <li>You’ll see a timeline, a summary, and both positive moments and moments of concern alongside the words people used.</li>
            <li>The app can mishear words or mix up speakers. Answer its review questions to correct the record.</li>
            <li>WatchMe’s analysis is not intended for diagnosis or treatment.</li>
          </ul>
        </div>

        <div className="policy-section">
          <h2>3. Check your recording time</h2>
          <ul>
            <li>WatchMe is in early access. The free recording time you receive depends on when you sign up. We may pause new allowances. Check the recording screen for your balance.</li>
            <li>You receive free time once, at registration. Changes to the allowance won’t affect the time you already have.</li>
            <li>We deduct the duration of each recording. This also applies to audio and video you import from your iPhone.</li>
            <li>If you run out of time during a recording, it stops. WatchMe analyzes what you recorded up to that point.</li>
            <li>You can see how much time remains on the recording screen.</li>
            <li>We’ll let you know when additional recording time becomes available.</li>
          </ul>
        </div>

        <div className="policy-section">
          <h2>4. Review records with family and professionals</h2>
          <ul>
            <li>Share your child’s profile with other accounts to give them access to recordings and results.</li>
            <li>Print monthly and individual recording reports or save them as PDFs to review together at meetings.</li>
          </ul>
        </div>

        <div className="policy-section">
          <h2>5. Understand how we handle data</h2>
          <ul>
            <li>We delete temporary audio three days after analysis. You can choose to keep a copy to listen again.</li>
            <li>Deleting your account removes your recordings, results and profile. Shared profiles remain accessible to other accounts as described in the Privacy Policy.</li>
            <li>See our <a href="/en/privacy">Privacy Policy</a> and <a href="/en/terms">Terms of Use</a> for details.</li>
          </ul>
        </div>

        <div className="policy-section">
          <h2>Contact us</h2>
          <p>
            If you have questions or need help, <a href="/en/contact">contact us</a> or email <a href="mailto:support@hey-watch.me">support@hey-watch.me</a>.
          </p>
        </div>
      </div>
    </main>
  );
}
