/*
[INPUT]: 依赖 React 与 src/lib 的共享状态、路由或文案能力
[OUTPUT]: 导出 SiteControls 组件，提供可复用 UI 片段
[POS]: 在 src/components 中提供跨页面复用的 React 组件
[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
*/
/**
 * SiteControls — 顶部右侧的「语言 + 外观」切换器。
 *
 * 按钮只带 data-lang-set / data-theme-set 属性，
 * 点击处理由 lib/i18n.tsx 的 document 事件委托统一接管（零 React 重渲染）。
 */

import {
  LANG_OPTIONS,
  THEME_OPTIONS,
  documentLang,
  documentTheme,
} from '../lib/i18n';

export function SiteControls() {
  return (
    <div className="site-controls" role="group" aria-label="语言与外观 / Language & appearance">
      <div className="control-group" role="group" aria-label="界面语言 / Language">
        {LANG_OPTIONS.map((item) => (
          <button
            key={item.key}
            type="button"
            data-lang-set={item.key}
            aria-pressed={item.key === documentLang() ? 'true' : 'false'}
            className="control-btn lang-btn"
            title={item.title}
          >
            {item.label}
          </button>
        ))}
      </div>
      <span className="control-sep" aria-hidden="true" />
      <div className="control-group" role="group" aria-label="外观主题 / Appearance">
        {THEME_OPTIONS.map((item) => (
          <button
            key={item.key}
            type="button"
            data-theme-set={item.key}
            aria-pressed={item.key === documentTheme() ? 'true' : 'false'}
            className="control-btn theme-btn"
            title={item.title}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
