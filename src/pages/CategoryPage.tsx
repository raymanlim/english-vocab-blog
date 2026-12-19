/*
[INPUT]: 依赖 React、src/lib 路由与数据能力，依赖 src/components 页面级组件
[OUTPUT]: 导出 CategoryPage 组件，渲染 Category 路由页面
[POS]: 在 src/pages 中承载 Category 路由的唯一页面视图
[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
*/
import { useEffect, useMemo, useState } from 'react';
import { WordRow } from '../components/WordRow';
import { EmptyState } from '../components/EmptyState';
import { formatDate, issueMeta, loadSearchIndex } from '../lib/data';
import { filterByDomain, groupByDate } from '../lib/search';
import { linkProps } from '../lib/router';
import type { SearchEntry } from '../lib/types';
import { NAV_LABELS, T } from '../lib/i18n';

const META = {
  ai: {
    title: 'AI',
    ledeZh: '模型、推理、训练、智能体与 AI 工程语境下的高频词。',
    ledeEn: 'High-frequency words in models, reasoning, training, agents and AI engineering.',
    other: 'finance' as const,
    otherLabel: 'Finance',
  },
  finance: {
    title: 'Finance',
    ledeZh: '投资、风险、估值、市场结构与资产定价语境下的高频词。',
    ledeEn: 'High-frequency words in investing, risk, valuation, market structure and asset pricing.',
    other: 'ai' as const,
    otherLabel: 'AI',
  },
};

export function CategoryPage({ domain }: { domain: 'ai' | 'finance' }) {
  const [index, setIndex] = useState<SearchEntry[] | null>(null);

  // 搜索索引按需加载（约 160 KB，与搜索页共用同一份缓存）
  useEffect(() => {
    let alive = true;
    loadSearchIndex().then((data) => {
      if (alive) setIndex(data);
    });
    return () => {
      alive = false;
    };
  }, []);

  const entries = useMemo(
    () => (index ? filterByDomain(index, domain) : []),
    [index, domain]
  );
  const groups = useMemo(() => groupByDate(entries), [entries]);
  const meta = META[domain];

  return (
    <div className="reading">
      <div className="cat-head">
        <h1 className="cat-title">{meta.title}</h1>
        <span className="cat-count">
          {entries.length} Words · {groups.length} Issues
        </span>
      </div>

      <p className="page-lede" style={{ paddingTop: 20 }}>
        <T zh={meta.ledeZh} en={meta.ledeEn} />
      </p>

      <div className="chip-row" style={{ marginTop: 22 }}>
        <a className="chip" {...linkProps(`/${meta.other}`)}>
          <T zh={`切换到 ${meta.otherLabel}`} en={`Switch to ${meta.otherLabel}`} />
        </a>
        <a className="chip" {...linkProps('/archive')}>
          <T zh="全部归档" en="All issues" />
        </a>
        <a className="chip" {...linkProps('/search')}>
          <T {...NAV_LABELS.search} />
        </a>
      </div>

      {!index && (
        <EmptyState zh="正在加载词条…" en="Loading entries…" hintZh="" hintEn="" />
      )}

      {index && groups.length === 0 && (
        <div className="empty">
          <T zh="该分类下暂无词条。" en="No entries in this category." />
          <div className="empty-hint">
            <T zh="运行 npm run sync 后重试。" en="Run npm run sync and retry." />
          </div>
        </div>
      )}

      {groups.map((group) => {
        const m = issueMeta(group.date);
        return (
          <section className="cat-group" key={group.date}>
            <div className="cat-group-head">
              <a className="cat-group-date" {...linkProps(`/issue/${group.date}`)}>
                {formatDate(group.date)}
              </a>
              <span className="cat-group-issue">{group.issueLabel}</span>
              <span className="cat-group-theme">{m?.theme}</span>
            </div>
            <div className="result-list" style={{ marginTop: 0 }}>
              {group.items.map((entry) => (
                <WordRow key={entry.id} entry={entry} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
