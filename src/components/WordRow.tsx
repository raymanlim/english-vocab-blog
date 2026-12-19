/*
[INPUT]: 依赖 React 与 src/lib 的共享状态、路由或文案能力
[OUTPUT]: 导出 WordRow 组件，提供可复用 UI 片段
[POS]: 在 src/components 中提供跨页面复用的 React 组件
[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
*/
import type { SearchEntry } from '../lib/types';
import { DOMAIN_SHORT, formatDate } from '../lib/data';
import { linkProps } from '../lib/router';

export function WordRow({ entry }: { entry: SearchEntry }) {
  return (
    <a className="result-item" {...linkProps(`/issue/${entry.date}`)}>
      <div className="result-head">
        <span className="result-word">{entry.word}</span>
        {entry.phonetic && <span className="result-phon">{entry.phonetic}</span>}
      </div>
      <div className="result-brief">{entry.brief}</div>
      <div className="result-side">
        <span className={`result-tag result-tag--${entry.domain}`}>
          {DOMAIN_SHORT[entry.domain] || 'General'}
        </span>
        {formatDate(entry.date)} · {entry.issueLabel}
      </div>
    </a>
  );
}
