module: src/
level: L2
parent: CLAUDE.md
members:
  App.tsx: 应用根组件，按路由状态编排页面渲染
  components/EmptyState.tsx: EmptyState 可复用 UI 组件，供多个页面共享渲染
  components/Footer.tsx: Footer 可复用 UI 组件，供多个页面共享渲染
  components/Header.tsx: Header 可复用 UI 组件，供多个页面共享渲染
  components/IssueHero.tsx: IssueHero 可复用 UI 组件，供多个页面共享渲染
  components/IssueView.tsx: IssueView 可复用 UI 组件，供多个页面共享渲染
  components/ReviewBanner.tsx: ReviewBanner 可复用 UI 组件，供多个页面共享渲染
  components/SearchBox.tsx: SearchBox 可复用 UI 组件，供多个页面共享渲染
  components/SiteControls.tsx: SiteControls 可复用 UI 组件，供多个页面共享渲染
  components/WordCard.tsx: WordCard 可复用 UI 组件，供多个页面共享渲染
  components/WordRow.tsx: WordRow 可复用 UI 组件，供多个页面共享渲染
  lib/bgm.ts: bgm 共享能力模块，提供跨页面复用的函数与类型
  lib/data.ts: data 共享能力模块，提供跨页面复用的函数与类型
  lib/i18n.tsx: i18n 共享能力模块，提供跨页面复用的函数与类型
  lib/inline.tsx: inline 共享能力模块，提供跨页面复用的函数与类型
  lib/router.ts: router 共享能力模块，提供跨页面复用的函数与类型
  lib/search.ts: search 共享能力模块，提供跨页面复用的函数与类型
  lib/speak.ts: speak 共享能力模块，提供跨页面复用的函数与类型
  lib/srs.ts: srs 共享能力模块，提供跨页面复用的函数与类型
  lib/types.ts: types 共享能力模块，提供跨页面复用的函数与类型
  main.tsx: 浏览器入口，挂载 React 根节点并启动站点初始化
  pages/AboutPage.tsx: About 路由页面组件，按当前路由状态渲染对应页面
  pages/ArchivePage.tsx: Archive 路由页面组件，按当前路由状态渲染对应页面
  pages/CategoryPage.tsx: Category 路由页面组件，按当前路由状态渲染对应页面
  pages/HomePage.tsx: Home 路由页面组件，按当前路由状态渲染对应页面
  pages/IssuePage.tsx: Issue 路由页面组件，按当前路由状态渲染对应页面
  pages/NotFoundPage.tsx: NotFound 路由页面组件，按当前路由状态渲染对应页面
  pages/ReviewPage.tsx: Review 路由页面组件，按当前路由状态渲染对应页面
  pages/SearchPage.tsx: Search 路由页面组件，按当前路由状态渲染对应页面
  vite-env.d.ts: Vite 客户端类型声明，提供编译期环境变量类型
protocol: 变更时更新此头部，然后检查 CLAUDE.md

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
