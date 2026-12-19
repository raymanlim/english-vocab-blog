/*
[INPUT]: 依赖 React 与 src/lib 的共享状态、路由或文案能力
[OUTPUT]: 导出 Header 组件，提供可复用 UI 片段
[POS]: 在 src/components 中提供跨页面复用的 React 组件
[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
*/
import { useEffect, useState } from 'react';
import type { Route } from '../lib/router';
import { linkProps } from '../lib/router';
import { NAV_LABELS, T } from '../lib/i18n';
import { SiteControls } from './SiteControls';

const NAV = [
  { zh: NAV_LABELS.home.zh, en: NAV_LABELS.home.en, to: '/', match: 'home' },
  { zh: NAV_LABELS.archive.zh, en: NAV_LABELS.archive.en, to: '/archive', match: 'archive' },
  { zh: 'AI', en: 'AI', to: '/ai', match: 'cat-ai' },
  { zh: '金融', en: 'Finance', to: '/finance', match: 'cat-finance' },
  { zh: '复习', en: 'Review', to: '/review', match: 'review' },
  { zh: NAV_LABELS.about.zh, en: NAV_LABELS.about.en, to: '/about', match: 'about' },
] as const;

function activeKey(route: Route): string {
  switch (route.name) {
    case 'home':
      return 'home';
    case 'archive':
      return 'archive';
    case 'about':
      return 'about';
    case 'category':
      return route.domain === 'ai' ? 'cat-ai' : 'cat-finance';
    case 'review':
      return 'review';
    case 'issue':
    case 'search':
      return '';
    default:
      return '';
  }
}

export function Header({ route }: { route: Route }) {
  const [open, setOpen] = useState(false);
  const active = activeKey(route);

  // 路由变化后自动收起移动端菜单
  useEffect(() => {
    setOpen(false);
  }, [route.name, route.name === 'category' ? route.domain : '']);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" {...linkProps('/')} aria-label="返回首页">
          <span className="brand-main">Daily Vocabulary</span>
          <span className="brand-sub">AI × Finance English</span>
        </a>

        <button
          className="nav-toggle"
          aria-label={open ? '收起导航' : '展开导航'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
        </button>

        <nav className="site-nav" data-open={open ? 'true' : 'false'}>
          {NAV.map((item) => (
            <a
              key={item.to}
              className="nav-link"
              aria-current={active === item.match ? 'page' : undefined}
              {...linkProps(item.to)}
            >
              <T zh={item.zh} en={item.en} />
            </a>
          ))}
        </nav>

        <SiteControls />
      </div>
    </header>
  );
}
