project: english-vocab-blog - AI × Finance 英语单词知识博客（React + Vite）
stack: React 18 + TypeScript + Vite 5 + Cloudflare Pages
directory:
  src/: 站点前端源码（30 个 ts/tsx 文件：components/、lib/、pages/、data/）
  scripts/: 同步、审计、冒烟与线上校验脚本（5 个 mjs 文件）
  public/: 静态资源目录
  dist/: Vite 构建产物，不入库
  harness/: Agent Harness 门禁引擎（2 个子目录：config/、scripts/）
  .github/: CI 与部署工作流
config:
  package.json: npm 脚本入口与 React/Vite 依赖清单
  vite.config.ts: Vite 构建与 React 插件配置
  harness/config/shackles.config.js: 门禁阈值、扫描范围、固定标记与基线路径的单一常量表
  harness/config/code-smells.baseline.json: 风格门禁行级指纹旧债基线，只允许减少不允许新增
  harness/scripts/check-all.js: 门禁唯一入口，聚合五个 checker 并输出退出码

# 项目规则

@AGENTS.md

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
