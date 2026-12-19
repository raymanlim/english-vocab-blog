/*
[INPUT]: 依赖 React 与 src/lib 的共享状态、路由或文案能力
[OUTPUT]: 导出 EmptyState 组件，提供可复用 UI 片段
[POS]: 在 src/components 中提供跨页面复用的 React 组件
[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
*/
import { T } from '../lib/i18n';

/** 统一的两行空状态：主文案 + 可选提示 */
export function EmptyState({
  zh,
  en,
  hintZh,
  hintEn,
}: {
  zh: string;
  en: string;
  hintZh?: string;
  hintEn?: string;
}) {
  return (
    <div className="empty">
      <T zh={zh} en={en} />
      {hintZh && hintEn && (
        <div className="empty-hint">
          <T zh={hintZh} en={hintEn} />
        </div>
      )}
    </div>
  );
}
