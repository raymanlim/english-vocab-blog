/*
[INPUT]: 依赖 React 与 src/lib 的共享状态、路由或文案能力
[OUTPUT]: 导出 ReviewBanner 组件，提供可复用 UI 片段
[POS]: 在 src/components 中提供跨页面复用的 React 组件
[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
*/
import { useEffect, useState } from 'react';
import { allWords } from '../lib/data';
import { linkProps } from '../lib/router';
import { loadStore, onStoreChange, srsSummary, todayStr } from '../lib/srs';
import { T } from '../lib/i18n';

/**
 * 首页复习入口 —— 一句话告诉用户「今天该回来复习几个词」。
 * 计数只来自 localStorage，不加载任何期次数据，渲染零成本。
 */
export function ReviewBanner() {
  const [sum, setSum] = useState(() => srsSummary(loadStore(), allWords, todayStr()));

  useEffect(() => {
    const refresh = () => setSum(srsSummary(loadStore(), allWords, todayStr()));
    refresh();
    return onStoreChange(refresh);
  }, []);

  if (sum.total === 0) {
    return (
      <div className="rv-banner rv-banner--clear">
        <span className="rv-banner-dot" aria-hidden="true" />
        <span className="rv-banner-text">
          <T zh="今日复习已清空" en="No cards due today" />
        </span>
        <a className="rv-banner-link" {...linkProps('/review')}>
          <T zh="查看复习本" en="Open review list" />
        </a>
      </div>
    );
  }

  return (
    <div className="rv-banner">
      <span className="rv-banner-dot" aria-hidden="true" />
      <span className="rv-banner-text">
        <strong>{sum.due}</strong> <T zh="个到期词" en="due" />
        {sum.fresh > 0 && (
          <>
            {' · '}
            <strong>{sum.fresh}</strong> <T zh="个新词" en="new" />
          </>
        )}
        <span className="rv-banner-sub">
          <T zh="今日到期 · 复习 5 分钟" en="due today · review 5 min" />
        </span>
      </span>
      <a className="rv-banner-cta" {...linkProps('/review')}>
        <T zh="开始复习 →" en="Start review →" />
      </a>
    </div>
  );
}
