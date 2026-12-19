/*
[INPUT]: 依赖 React 或浏览器标准 API，依赖 src/data 的站点数据
[OUTPUT]: 导出 inline 模块的共享函数与类型
[POS]: 在 src/lib 中提供与页面无关的基础能力
[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
*/
import type { ReactNode } from 'react';

/**
 * 极简行内 Markdown 渲染：**粗体** / *斜体* / `代码`
 * React 会自动转义字符串内容，无需手动处理 HTML。
 */
export function Inline({ text }: { text: string }): ReactNode {
  if (!text) return null;

  const nodes: ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let key = 0;

  while ((m = re.exec(text)) !== null) {
    if (m.index > last) nodes.push(text.slice(last, m.index));
    const tok = m[0];
    if (tok.startsWith('**')) {
      nodes.push(<strong key={key++}>{tok.slice(2, -2)}</strong>);
    } else if (tok.startsWith('`')) {
      nodes.push(<code key={key++}>{tok.slice(1, -1)}</code>);
    } else {
      nodes.push(<em key={key++}>{tok.slice(1, -1)}</em>);
    }
    last = m.index + tok.length;
  }
  if (last < text.length) nodes.push(text.slice(last));

  return <>{nodes}</>;
}
