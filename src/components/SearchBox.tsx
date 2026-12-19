/*
[INPUT]: 依赖 React 与 src/lib 的共享状态、路由或文案能力
[OUTPUT]: 导出 SearchBox 组件，提供可复用 UI 片段
[POS]: 在 src/components 中提供跨页面复用的 React 组件
[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
*/
export function SearchBox({
  value,
  onChange,
  autoFocus = false,
  placeholder = 'Search vocabulary...',
}: {
  value: string;
  onChange: (v: string) => void;
  autoFocus?: boolean;
  placeholder?: string;
}) {
  return (
    <div className="search-bar">
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoFocus={autoFocus}
        aria-label="搜索单词"
        autoComplete="off"
        spellCheck={false}
      />
      {value && (
        <button className="search-clear" onClick={() => onChange('')} aria-label="清空搜索">
          ×
        </button>
      )}
    </div>
  );
}
