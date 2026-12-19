/*
[INPUT]: 依赖 React、src/lib 路由与数据能力，依赖 src/components 页面级组件
[OUTPUT]: 导出 IssuePage 组件，渲染 Issue 路由页面
[POS]: 在 src/pages 中承载 Issue 路由的唯一页面视图
[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
*/
import { IssueView } from '../components/IssueView';
import { latestIssue } from '../lib/data';

export function IssuePage({ date }: { date: string }) {
  return <IssueView date={date} isLatest={latestIssue?.date === date} />;
}
