import { meta } from '@/lib/site';
export const metadata = meta('en', 'privacy', 'Privacy Policy | WatchMe', 'Learn how WatchMe collects, processes, shares and deletes data, including recordings and transcripts.');

// Keep in sync with the in-app policy (ios-watchme PrivacyPolicyView.swift).
export default function PrivacyPage() {
  return (
    <main className="policy-page">
      <div className="policy-container">
        <div className="policy-header">
          <h1>Privacy Policy</h1>
          <p className="policy-date">Last updated December 25, 2026</p>
        </div>

        <p className="policy-intro">English translation for reference. <a href="/privacy" hrefLang="ja">Read the Japanese original</a>.</p>

        <p className="policy-intro">
          This Privacy Policy explains how the WatchMe Team (“we,” “us” or “our”) handles personal information in our application, including the report website at https://app.hey-watch.me (together, the “App”), and on this website (https://hey-watch.me).
        </p>

        <div className="policy-section">
          <h2>1. Personal information we collect</h2>
          <p>We collect the following information to provide the App and this website.</p>

          <p><strong>Account information</strong></p>
          <ul>
            <li>Your email address. If you sign in with Apple or Google, we receive it from that provider. If you choose Apple’s Hide My Email, we receive a relay address issued by Apple.</li>
            <li>Your password if you register by email, stored in encrypted form</li>
            <li>Your username and profile image (optional)</li>
          </ul>

          <p><strong>Information about the person whose conversations are analyzed, such as your child</strong></p>
          <ul>
            <li>Optional information you enter, including name, date of birth, age, gender, concerns, names used for family members and others, relationships and places the person often spends time</li>
          </ul>

          <p><strong>Recordings and analysis</strong></p>
          <ul>
            <li>Audio recorded on your iPhone and audio from video and sound files you import</li>
            <li>Recording date, time and time zone</li>
            <li>Transcripts, conversation metrics (such as amount of speech, pace and pauses), vocal characteristics, ambient sounds, accounts of individual moments (who spoke to whom and in what tone), counts of events such as scolding, praise and laughter, and written analysis</li>
            <li>Your answers to review questions in the App and comments you write</li>
            <li>Recording duration to manage your allowance</li>
            <li>Device identifiers, push notification tokens, recording retention status, notification read status, inquiries, bug reports, and app and device version information</li>
          </ul>
          <p>Recordings may include the voices of everyone present, including you, your family and children.</p>

          <p><strong>Contact form on this website</strong></p>
          <ul>
            <li>Your name, email address and message, used to respond to your inquiry</li>
          </ul>

          <p><strong>Early access applications on this website</strong></p>
          <ul>
            <li>Name and email address</li>
            <li>Gender, age and comments (optional)</li>
          </ul>
        </div>

        <div className="policy-section">
          <h2>2. How we use personal information</h2>
          <p>We use the information we collect for the following purposes.</p>
          <ul>
            <li>Analyzing recordings and displaying results such as daily changes and event counts</li>
            <li>Playing back the moments where events were counted, as described in Section 9</li>
            <li>Sending push and in-app notifications, including when analysis is complete</li>
            <li>Emailing important service updates, including registration and account deletion notices</li>
            <li>Managing recording allowances</li>
            <li>Providing support</li>
            <li>Compiling statistics on recordings, days of use and notification read status to improve the App</li>
            <li>Responding to violations of the Terms of Use</li>
            <li>Contacting early access applicants and providing information</li>
          </ul>
          <p>The App’s analysis does not provide a medical diagnosis.</p>
        </div>

        <div className="policy-section">
          <h2>3. How we manage personal information</h2>
          <p>We take the following measures to manage personal information.</p>

          <p><strong>Security</strong></p>
          <ul>
            <li>We encrypt data in transit using TLS and encrypt stored data.</li>
            <li>You can view data only for people you register or whose profiles others share with you.</li>
          </ul>

          <p><strong>Storage locations</strong></p>
          <ul>
            <li>We store data on servers in Tokyo, Japan. The external providers below process parts of the analysis. ElevenLabs, our transcription provider, stores audio and transcripts on servers in the United States.</li>
          </ul>

          <p><strong>Retention</strong></p>
          <ul>
            <li>We normally delete temporary audio from our servers three days after storage. Playback copies saved under the recording retention setting are stored separately as described in Section 9.</li>
            <li>We retain transcripts, results and information about the people whose conversations you analyze while your account exists and delete them when you delete your account, subject to the sharing exception below.</li>
            <li>Deleting an account removes its profile image and the recordings, results and personal details for profiles accessible only to that account. For profiles shared with other accounts, we remove the account’s access and retain the shared data.</li>
            <li>We keep early access application information until we finish providing information to applicants. To request deletion, contact us below.</li>
          </ul>
        </div>

        <div className="policy-section">
          <h2>4. Disclosure to third parties</h2>
          <p>We do not disclose personal information to third parties except in the following circumstances.</p>
          <ul>
            <li>With your consent</li>
            <li>As provided by law</li>
            <li>When necessary to protect a person’s life, physical safety or property</li>
            <li>When necessary to improve public health or promote children’s healthy development</li>
            <li>When necessary to cooperate with government bodies or similar authorities in carrying out duties prescribed by law</li>
          </ul>
        </div>

        <div className="policy-section">
          <h2>5. External services</h2>
          <p>The App uses the following services to analyze and store recordings. Our contracts and settings limit use of the data we send to processing for the App and exclude its use for training providers’ AI models.</p>

          <p><strong>ElevenLabs (Speech to Text API)</strong></p>
          <ul>
            <li>Transcription. We send audio to ElevenLabs. It processes and stores audio and transcripts on US servers.</li>
            <li>Privacy policy <a href="https://elevenlabs.io/privacy-policy" target="_blank" rel="noopener noreferrer">https://elevenlabs.io/privacy-policy</a></li>
          </ul>

          <p><strong>Google (Gemini API)</strong></p>
          <ul>
            <li>Backup transcription. We send audio to Google if ElevenLabs cannot transcribe it.</li>
            <li>Privacy policy <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">https://policies.google.com/privacy</a></li>
          </ul>

          <p><strong>OpenAI (API)</strong></p>
          <ul>
            <li>OpenAI listens to audio to document scenes, speakers, interactions, voices and sounds, and generates written analysis and review questions. We send audio, transcripts, voice measurements and registered information about the person being analyzed.</li>
            <li>Privacy policy <a href="https://openai.com/policies/privacy-policy" target="_blank" rel="noopener noreferrer">https://openai.com/policies/privacy-policy</a></li>
          </ul>

          <p><strong>Amazon Web Services (Tokyo Region)</strong></p>
          <ul>
            <li>Audio storage and analysis processing</li>
            <li>Privacy policy <a href="https://aws.amazon.com/privacy" target="_blank" rel="noopener noreferrer">https://aws.amazon.com/privacy</a></li>
          </ul>

          <p><strong>Supabase (Tokyo Region)</strong></p>
          <ul>
            <li>Sign-in, database services and storage of early access applications</li>
            <li>Privacy policy <a href="https://supabase.com/privacy" target="_blank" rel="noopener noreferrer">https://supabase.com/privacy</a></li>
          </ul>

          <p><strong>Resend</strong></p>
          <ul>
            <li>Sending registration, account deletion and similar notices by email. We send your email address.</li>
            <li>Privacy policy <a href="https://resend.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">https://resend.com/legal/privacy-policy</a></li>
          </ul>

          <p><strong>Apple and Google</strong></p>
          <ul>
            <li>Sign in with Apple, Sign in with Google and push notification delivery through Apple</li>
            <li>Privacy policy <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener noreferrer">https://www.apple.com/legal/privacy/</a></li>
          </ul>

          <p>This website uses the following external services.</p>

          <p><strong>Vercel</strong></p>
          <ul>
            <li>Website hosting and delivery</li>
            <li>Privacy policy <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">https://vercel.com/legal/privacy-policy</a></li>
          </ul>

          <p><strong>Resend</strong></p>
          <ul>
            <li>Email notifications to our team about early access applications and contact form submissions</li>
            <li>Privacy policy <a href="https://resend.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">https://resend.com/legal/privacy-policy</a></li>
          </ul>
        </div>

        <div className="policy-section">
          <h2 id="cookies">6. Cookies and similar technologies</h2>
          <p>We remember your language and choices for 180 days. With your permission we use Google Analytics cookies to understand site visits. Google receives page views, referral and device information. We do not use this for advertising. Decline or clear your choice anytime in Cookie settings in the footer. Cloudflare measures visits and performance without cookies.</p>
          <p>The iPhone app does not use cookies. The report site (https://app.hey-watch.me) uses browser storage similar to cookies to keep you signed in.</p>
        </div>

        <div className="policy-section">
          <h2>7. Children’s privacy</h2>
          <p>The App is designed for parents or guardians to register their children’s profiles. Children under 13 are not expected to create their own accounts.</p>
          <p>A parent or guardian must decide whether to record a child’s voice or enter their information and consent to doing so. You can delete a child’s information by deleting their profile or your account.</p>
        </div>

        <div className="policy-section">
          <h2>8. Previous research participation</h2>
          <p>We have paused new research enrollment and stopped saving additional audio for research. Previous participants can withdraw from their account page.</p>
          <ul>
            <li>We use audio previously saved with consent for research only to improve the App’s analysis, including checking accuracy and evaluating and training analysis models. We do not share it externally or publish it.</li>
            <li>If you withdraw, we delete audio saved for research. Audio for a shared profile remains if another account sharing that profile participates.</li>
            <li>We also delete stored research audio when you delete your account or the relevant profile.</li>
            <li>We record when you consented and what you agreed to.</li>
          </ul>
        </div>

        <div className="policy-section">
          <h2>9. Keeping audio for playback (optional)</h2>
          <p>At first sign-in, you can choose whether to keep recorded audio. Change this choice at any time on your account page. Only profile owners (people who can record and edit) control whether a playback copy is saved. We save one if any owner opts in. View-only users’ settings have no effect.</p>
          <ul>
            <li>If you opt in, we save compressed audio so you can replay events such as scolding or praise. Only users with access to that profile can play it. We do not use these copies for research or to improve analysis.</li>
            <li>If you opt out, we save no playback copy unless another owner opts in. Temporary audio on our servers is normally deleted three days after storage and remains playable until then.</li>
            <li>If you turn this setting off, we delete previous playback copies except for profiles where another owner has opted in. Where temporary audio remains, you can play it until it expires.</li>
            <li>Deleting a profile deletes its playback copies. The same applies when you delete your account, except that copies remain for profiles where another owner has opted in.</li>
            <li>Recordings include family members’ and children’s voices. As a parent or guardian, obtain permission from everyone recorded before making this choice.</li>
          </ul>
        </div>

        <div className="policy-section">
          <h2>10. Your rights</h2>
          <p>You have the following rights regarding your personal information.</p>
          <ul>
            <li>Access to personal information we hold about you</li>
            <li>Correction of your personal information</li>
            <li>Deletion of your personal information</li>
            <li>Suspension of use of your personal information</li>
            <li>Data portability, including the right to receive your personal information in a machine-readable format</li>
          </ul>
          <p>You may submit requests through the App’s settings or by contacting support.</p>
        </div>

        <div className="policy-section">
          <h2>11. Changes to this policy</h2>
          <p>We may change this policy as needed.</p>
          <p>We will notify you of material changes in the App or by email. The revised policy takes effect when posted in the App or on this website.</p>
        </div>

        <div className="policy-section">
          <h2>12. Contact</h2>
          <p>For questions about this policy, please contact us.</p>
          <p>
            WatchMe Team<br />
            Email <a href="mailto:support@hey-watch.me">support@hey-watch.me</a><br />
            You can also contact us from the support option in the App’s settings.
          </p>
        </div>

        <div className="policy-footer-text">
          <p>End of Privacy Policy</p>
        </div>
      </div>
    </main>
  );
}
