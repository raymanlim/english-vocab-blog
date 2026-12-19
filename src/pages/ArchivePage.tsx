/*
[INPUT]: 依赖 React、src/lib 路由与数据能力，依赖 src/components 页面级组件
[OUTPUT]: 导出 ArchivePage 组件，渲染 Archive 路由页面
[POS]: 在 src/pages 中承载 Archive 路由的唯一页面视图
[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
*/
import { compactDomainText, formatDate, issuesNewestFirst, manifest } from '../lib/data';
import { linkProps } from '../lib/router';
import { T } from '../lib/i18n';

export function ArchivePage() {
  return (
    <div className="reading">
      <div className="page-head">
        <h1 className="page-title">Archive</h1>
        <p className="page-lede">
          <T
            zh={`共 ${manifest.totals.days} 天 · ${manifest.totals.issues} 期 · ${manifest.totals.words} 词（${manifest.totals.ai} AI · ${manifest.totals.finance} Finance），按日期倒序。`}
            en={`${manifest.totals.days} days · ${manifest.totals.issues} issues · ${manifest.totals.words} words (${manifest.totals.ai} AI · ${manifest.totals.finance} Finance), newest first.`}
          />
        </p>
      </div>

      <div className="archive">
        <div className="archive-head">
          <span className="eyebrow">
            <T zh="日期" en="Date" />
          </span>
          <span className="eyebrow">
            <T zh="期号" en="Issue" />
          </span>
          <span className="eyebrow">
            <T zh="主题" en="Theme" />
          </span>
          <span className="eyebrow">
            <T zh="词数" en="Words" />
          </span>
          <span className="eyebrow archive-split">
            <T zh="领域" en="Domain" />
          </span>
        </div>

        {issuesNewestFirst.map((issue) => (
          <a className="archive-row" key={issue.date} {...linkProps(`/issue/${issue.date}`)}>
            <span className="archive-date">{formatDate(issue.date)}</span>
            <span className="archive-issue">{issue.issueLabel}</span>
            <span className="archive-theme">{issue.theme}</span>
            <span className="archive-count">{issue.wordCount} Words</span>
            <span className="archive-split">{compactDomainText(issue.counts)}</span>
            <span className="archive-words">{issue.words.join(' · ')}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
