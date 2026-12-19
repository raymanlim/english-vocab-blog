/*
[INPUT]: 依赖 React、src/lib 路由与数据能力，依赖 src/components 页面级组件
[OUTPUT]: 导出 SearchPage 组件，渲染 Search 路由页面
[POS]: 在 src/pages 中承载 Search 路由的唯一页面视图
[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
*/
import { useEffect, useMemo, useState } from 'react';
import { SearchBox } from '../components/SearchBox';
import { WordRow } from '../components/WordRow';
import { EmptyState } from '../components/EmptyState';
import { loadSearchIndex, totalWords } from '../lib/data';
import { SEARCH_SUGGESTIONS, search } from '../lib/search';
import type { SearchEntry } from '../lib/types';
import { T } from '../lib/i18n';

export function SearchPage({ initialQuery }: { initialQuery: string }) {
  const [q, setQ] = useState(initialQuery);
  const [index, setIndex] = useState<SearchEntry[] | null>(null);

  // 搜索索引按需加载（约 160 KB，Vite 单独分包，不进主 chunk）
  useEffect(() => {
    let alive = true;
    loadSearchIndex().then((data) => {
      if (alive) setIndex(data);
    });
    return () => {
      alive = false;
    };
  }, []);

  // 输入时同步到地址栏（replaceState 不触发 hashchange，不会打断输入）
  useEffect(() => {
    const target = q
      ? `#/search?q=${encodeURIComponent(q)}`
      : '#/search';
    window.history.replaceState(null, '', target);
  }, [q]);

  const results = useMemo(() => (index ? search(index, q) : []), [index, q]);

  return (
    <div className="reading">
      <div className="page-head" style={{ borderBottom: 'none', paddingBottom: 22 }}>
        <h1 className="page-title">Search</h1>
        <p className="page-lede">
          <T
            zh={`检索全部 ${totalWords} 个词条 —— 支持英文单词、中文释义、音标、领域与例句。`}
            en={`Search all ${totalWords} entries — by English word, Chinese meaning, phonetic, domain or example.`}
          />
        </p>
      </div>

      <SearchBox value={q} onChange={setQ} autoFocus />

      {!index && (
        <div className="empty">
          <T zh="正在加载检索索引…" en="Loading search index…" />
        </div>
      )}

      {index && !q && (
        <>
          <div className="chip-row">
            {SEARCH_SUGGESTIONS.map((s) => (
              <button key={s} className="chip" onClick={() => setQ(s)}>
                {s}
              </button>
            ))}
          </div>
          <EmptyState
            zh="输入关键词开始检索"
            en="Type a keyword to start searching"
            hintZh="例如「风险」「cache」「volatility」或「第 12 期」"
            hintEn='Try "risk", "cache", "volatility" or "issue 12"'
          />
        </>
      )}

      {index && q && (
        <>
          <div className="search-meta">
            <span className="search-count">
              <T
                zh={`${results.length} 个结果`}
                en={`${results.length} RESULT${results.length === 1 ? '' : 'S'}`}
              />
            </span>
            {results.length === 0 && (
              <span className="search-count">
                <T zh="未匹配到词条" en="No matches" />
              </span>
            )}
          </div>

          {results.length > 0 && (
            <div className="result-list">
              {results.map((entry) => (
                <WordRow key={entry.id} entry={entry} />
              ))}
            </div>
          )}

          {results.length === 0 && (
            <EmptyState
              zh={`没有找到匹配「${q}」的词条`}
              en={`No entries match "${q}"`}
              hintZh="试试更短的关键词，或只输入单词的前几个字母"
              hintEn="Try a shorter keyword, or just the first few letters of the word"
            />
          )}
        </>
      )}
    </div>
  );
}
