/*
[INPUT]: 依赖 React 与 src/lib 的共享状态、路由或文案能力
[OUTPUT]: 导出 Footer 组件，提供可复用 UI 片段
[POS]: 在 src/components 中提供跨页面复用的 React 组件
[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
*/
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
