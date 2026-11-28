import type { Issue } from '../lib/types';
import { domainCountsText, formatDate } from '../lib/data';
import { T } from '../lib/i18n';

export function IssueHero({ issue, isLatest }: { issue: Issue; isLatest: boolean }) {
  const themeLabel = isLatest
    ? { zh: '今日主题', en: 'Latest theme' }
    : { zh: '本期主题', en: 'Theme' };
  return (
    <section className="hero">
      <div className="hero-top">
        <span className="hero-issue">Issue {issue.issueNoLabel}</span>
        <span className="hero-date">{formatDate(issue.date)}</span>
      </div>

      <div className="hero-theme-label eyebrow eyebrow--prussian">
        <T {...themeLabel} />
      </div>
      <h1 className="hero-theme">{issue.theme}</h1>

      {issue.note && <p className="hero-note">{issue.note}</p>}

      <div className="hero-stats">
        <span className="stat-strong">{issue.words.length} Words</span>
        <span className="stat-sep" />
        <span className="stat-soft">{domainCountsText(issue.counts)}</span>
      </div>
    </section>
  );
}
