/*
[INPUT]: 依赖 React DOM、App 组件、全局样式与站点初始化模块
[OUTPUT]: 挂载 React 根节点并启动站点初始化
[POS]: 在 src 根目录作为浏览器入口的唯一启动点
[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
*/
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { initBgm } from './lib/bgm';
import { initSiteControls, bindSiteControls } from './lib/i18n';
import './styles/global.css';

const container = document.getElementById('root');
if (!container) throw new Error('#root not found');

/* 语言 / 外观：Anti-FOUC 脚本已在 head 先行应用，这里只补默认值；
   事件委托统一处理切换按钮，按钮样式由 <html> 属性驱动。 */
initSiteControls();
bindSiteControls();

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>
);

/* 右下角背景音乐播放器（默认收起、不自动播放；逻辑见 lib/bgm.ts） */
initBgm();
