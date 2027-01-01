import Developer from '@/components/Developer';
import { meta } from '@/lib/site';
export const metadata = meta('en', 'about', 'Company | WatchMe', 'Meet the WatchMe Team and explore our vision for a world that embraces neurodiversity.');

// The company page. Not incorporated yet (2026-12): for now it carries the vision only.
export default function AboutPage() {
  return (
    <main className="vision-page">
      <section className="vision-section">
        <div className="vision-container">
          <p className="vision-lead">Company · Our vision</p>
          <h1 className="vision-title">Embracing neurodiversity</h1>

          <div className="vision-text">
            <p>
              Everyone has a different brain and body. Society still struggles to make room for those differences. We believe the way we divide people into “typical” and “atypical” shapes what we call a developmental disability.
            </p>
            <p>
              If technology could give us a window into each other’s inner lives, we might see how little separates “us” from “them.” We imagine a world where everyone embraces neurological differences so fully that the label “developmental disability” becomes unnecessary. There has never been just one way to be human.
            </p>
            <Developer lang="en" />
            <p>
              Run by the WatchMe Team<br />
              Email support@hey-watch.me
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
