/*
[INPUT]: 依赖 React、src/lib 路由与数据能力，依赖 src/components 页面级组件
[OUTPUT]: 导出 NotFoundPage 组件，渲染 NotFound 路由页面
[POS]: 在 src/pages 中承载 NotFound 路由的唯一页面视图
[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
*/
import { linkProps } from '../lib/router';
import { NAV_LABELS, documentLang, text, T } from '../lib/i18n';

export function NotFoundPage({ path }: { path: string }) {
  const lang = documentLang();
  const home = text(NAV_LABELS.home.zh, NAV_LABELS.home.en, lang);
  const archive = text(NAV_LABELS.archive.zh, NAV_LABELS.archive.en, lang);
  const search = text(NAV_LABELS.search.zh, NAV_LABELS.search.en, lang);
  return (
    <div className="reading">
      <div className="page-head">
        <h1 className="page-title">404</h1>
        <p className="page-lede">
          <T
            zh={`找不到路径 ${path}。它可能已被移除，或链接输入有误。`}
            en={`Path ${path} was not found. It may have been removed or the link is incorrect.`}
          />
        </p>
      </div>
      <div className="chip-row" style={{ marginTop: 26 }}>
        <a className="chip" {...linkProps('/')} aria-label={home}>
          <T {...NAV_LABELS.home} />
        </a>
        <a className="chip" {...linkProps('/archive')} aria-label={archive}>
          <T {...NAV_LABELS.archive} />
        </a>
        <a className="chip" {...linkProps('/search')} aria-label={search}>
          <T {...NAV_LABELS.search} />
        </a>
      </div>
    </div>
  );
}
