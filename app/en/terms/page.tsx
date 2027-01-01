import { meta } from '@/lib/site';
export const metadata = meta('en', 'terms', 'Terms of Use | WatchMe', 'Read the terms for using WatchMe, including recording permissions, sharing, account access and usage limits.');

export default function TermsPage() {
  return (
    <main className="policy-page">
      <div className="policy-container">
        <div className="policy-header">
          <h1>Terms of Use</h1>
          <p className="policy-date">Effective November 15, 2026 / Last updated December 25, 2026</p>
        </div>

        <p className="policy-intro">English translation for reference. <a href="/terms" hrefLang="ja">Read the Japanese original</a>.</p>

        <p className="policy-intro">
          These Terms of Use (“Terms”) govern your use of WatchMe (the “App”), provided by the WatchMe Team (“we,” “us” or “our”). To use the App, you must agree to these Terms and our <a href="/en/privacy">Privacy Policy</a>.
        </p>

        <div className="policy-section">
          <h2>1. What the App does</h2>
          <p>The App analyzes audio you record and displays transcripts, conversation metrics, event counts (such as scolding, praise and laughter) and written analysis. You can also view and print results on our report website (https://app.hey-watch.me).</p>
          <p>The analysis is not intended for medical diagnosis, treatment or prevention and cannot replace the judgment of a physician or other professional. Please consult a professional about any health or developmental concerns.</p>
        </div>

        <div className="policy-section">
          <h2>2. Accounts</h2>
          <ul>
            <li>You can register with an Apple account, a Google account or an email address.</li>
            <li>Without registering, you can explore analysis results for fictional people in sample mode. Recording and changing settings are unavailable in this mode.</li>
            <li>You are responsible for managing your account information and must not allow anyone else to use your account.</li>
            <li>Children under 13 may not create their own accounts. A parent or guardian with an account should enter the child’s information and record their voice.</li>
          </ul>
        </div>

        <div className="policy-section">
          <h2>3. Recording and importing content</h2>
          <ul>
            <li>Before recording, obtain permission from everyone present, including family members and children whose voices will be recorded.</li>
            <li>To record a child or register their information, you must be their parent or guardian or have that person’s consent.</li>
            <li>You must not record for the purpose of invading someone’s privacy or in violation of the law.</li>
            <li>You may import audio, video, images or other content only if you hold the rights or have the necessary permission.</li>
            <li>Respect the privacy of everyone in the content. Obtain all necessary consent in advance for analysis, storage and transmission to external services by the App.</li>
          </ul>
        </div>

        <div className="policy-section">
          <h2>4. Sharing a person’s profile</h2>
          <p>Multiple accounts can share the profile of a person whose conversations are analyzed. Accounts with access can view that person’s recordings and results. You are responsible for choosing whom to share with.</p>
          <p>Before sharing recordings or results with another user, secure all necessary rights and obtain consent from those involved.</p>
        </div>

        <div className="policy-section">
          <h2>5. Handling data</h2>
          <p>We handle your data in accordance with our Privacy Policy. The policy sets out how long we retain audio, what we send to external services, how to withdraw from earlier research participation and how to delete your account.</p>
          <p>Rights to content you register or import remain with you or the lawful rights holder. You authorize us to store, reproduce, convert and analyze that content and transmit it to the external services listed in our Privacy Policy only to the extent necessary to provide the service.</p>
        </div>

        <div className="policy-section">
          <h2>6. Fees and usage limits</h2>
          <p>The App is currently free. To keep the service running reliably, we limit both individual recording length and total recording time. We grant free recording time once, at registration. Once used, it does not replenish. The App displays the limits and remaining time. Limits may change. We will give advance notice of any paid features.</p>
        </div>

        <div className="policy-section">
          <h2>7. Prohibited conduct</h2>
          <p>You must not engage in any of the following activities.</p>
          <ul>
            <li>Violating laws, public order or public morals</li>
            <li>Infringing the rights or privacy of others</li>
            <li>Placing an excessive load on the App’s servers or networks or accessing them without authorization</li>
            <li>Analyzing or modifying the App or misusing its mechanisms</li>
            <li>Impersonating another person</li>
            <li>Any other conduct we deem inappropriate</li>
          </ul>
        </div>

        <div className="policy-section">
          <h2>8. Suspension</h2>
          <p>If you violate these Terms, we may suspend your use of the App or delete your account without prior notice.</p>
        </div>

        <div className="policy-section">
          <h2>9. Changes, interruptions and discontinuation</h2>
          <p>We may change, interrupt or discontinue the App. If we discontinue it, we will give advance notice where possible.</p>
        </div>

        <div className="policy-section">
          <h2>10. Closing your account</h2>
          <p>You may delete your account at any time in the App’s settings. Our Privacy Policy describes what data we delete.</p>
        </div>

        <div className="policy-section">
          <h2>11. Disclaimer of warranties and limitation of liability</h2>
          <ul>
            <li>We do not guarantee that results will be accurate or suitable for your purposes. Automated AI analysis may contain errors.</li>
            <li>We are not liable for damage arising from your use of the App except in cases of our willful misconduct or gross negligence.</li>
            <li>Even where we are liable under the Consumer Contract Act or other laws, our liability is limited to ordinary damages you actually incur, except in cases of our willful misconduct or gross negligence.</li>
          </ul>
        </div>

        <div className="policy-section">
          <h2>12. Changes to these Terms</h2>
          <p>We may revise these Terms as needed. We will notify you of material changes in the App or by email. Revised Terms take effect when posted in the App or on this website.</p>
        </div>

        <div className="policy-section">
          <h2>13. Governing law and jurisdiction</h2>
          <p>Japanese law governs these Terms. We and you agree that the district court with jurisdiction over our location has exclusive jurisdiction in the first instance over disputes concerning the App.</p>
        </div>

        <div className="policy-section">
          <h2>14. Contact</h2>
          <p>
            WatchMe Team<br />
            Email <a href="mailto:support@hey-watch.me">support@hey-watch.me</a>
          </p>
        </div>

        <div className="policy-footer-text">
          <p>End of Terms</p>
        </div>
      </div>
    </main>
  );
}
