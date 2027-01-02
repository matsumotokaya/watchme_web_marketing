import Reference from '@/components/Reference';
import { meta } from '@/lib/site';
export const metadata = meta('en', 'company', 'Our approach | WatchMe', 'How caring for children with developmental disabilities inspired WatchMe and why each person’s own patterns matter.');

export default function CompanyPage() {
  return (
    <main className="vision-page">
      <section className="vision-section">
        <div className="vision-container">
          <h1 className="vision-title">What’s typical for your child?</h1>

          <div className="vision-text">
            <p>
              WatchMe began with a question about caring for children with developmental disabilities. When you’re with your child every day, how do you notice a gradual change? When a doctor asks how things have been, it can be hard to find the words from memory alone.
            </p>
            <p>
              WatchMe creates a visual record of everyday conversations. You can see individual moments and, over time, changes in your child’s own patterns. Just as knowing your usual temperature helps you recognize a fever, knowing what’s typical for your child helps you spot a difference without comparing them with other children.
            </p>
            <p>
              WatchMe makes no diagnosis. It shows the words people used and counts events, such as three instances of scolding, without assuming someone was angry. Families and professionals can explore possible causes together. We want anyone who cares about how they communicate to have a starting point for that conversation.
            </p>
          </div>
          <Reference lang="en">
            Run by the WatchMe Team<br />
            Email <a href="mailto:support@hey-watch.me">support@hey-watch.me</a>
          </Reference>
        </div>
      </section>
    </main>
  );
}
