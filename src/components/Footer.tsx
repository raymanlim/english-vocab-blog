import { linkProps } from '../lib/router';
import { manifest } from '../lib/data';
import { NAV_LABELS, T } from '../lib/i18n';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-note">
          Daily Vocabulary · AI × Finance English
          <br />
          <T
            zh={`内容源：Obsidian pinghe/english words · 累计 ${manifest.totals.words} 词 / ${manifest.totals.issues} 期`}
            en={`Source: Obsidian pinghe/english words · ${manifest.totals.words} words / ${manifest.totals.issues} issues`}
          />
        </p>
        <nav className="footer-links">
          <a className="footer-link" {...linkProps('/')}>
            <T {...NAV_LABELS.home} />
          </a>
          <a className="footer-link" {...linkProps('/archive')}>
            <T {...NAV_LABELS.archive} />
          </a>
          <a className="footer-link" {...linkProps('/search')}>
            <T {...NAV_LABELS.search} />
          </a>
          <a className="footer-link" {...linkProps('/about')}>
            <T {...NAV_LABELS.about} />
          </a>
        </nav>
      </div>
    </footer>
  );
}
