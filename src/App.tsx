/*
[INPUT]: 依赖 src/lib/router 的路由状态与 src/pages 页面组件
[OUTPUT]: 导出 App 组件，按当前路由选择页面
[POS]: 在 src 根目录作为页面路由的唯一编排器
[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
*/
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { useRoute } from './lib/router';
import type { Route } from './lib/router';
import { HomePage } from './pages/HomePage';
import { IssuePage } from './pages/IssuePage';
import { ArchivePage } from './pages/ArchivePage';
import { CategoryPage } from './pages/CategoryPage';
import { ReviewPage } from './pages/ReviewPage';
import { SearchPage } from './pages/SearchPage';
import { AboutPage } from './pages/AboutPage';
import { NotFoundPage } from './pages/NotFoundPage';

function renderRoute(route: Route) {
  switch (route.name) {
    case 'home':
      return <HomePage />;
    case 'issue':
      return <IssuePage date={route.date} />;
    case 'archive':
      return <ArchivePage />;
    case 'category':
      return <CategoryPage domain={route.domain} />;
    case 'review':
      return <ReviewPage />;
    case 'search':
      return <SearchPage key={route.q} initialQuery={route.q} />;
    case 'about':
      return <AboutPage />;
    default:
      return <NotFoundPage path={route.path} />;
  }
}

export default function App() {
  const route = useRoute();

  return (
    <>
      <Header route={route} />
      <main className="page-main">{renderRoute(route)}</main>
      <Footer />
    </>
  );
}
