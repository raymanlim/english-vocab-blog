/*
[INPUT]: 依赖 React 或浏览器标准 API，依赖 src/data 的站点数据
[OUTPUT]: 导出 i18n 模块的共享函数与类型
[POS]: 在 src/lib 中提供与页面无关的基础能力
[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
*/
/**
 * i18n.tsx — 界面文案双语 + 外观控制
 *
 * 设计原则（对齐 Cognition 思想文库站）：
 * - 语言（zh/en/bi）与外观（paper/dark/crisp）状态都存在 localStorage，
 *   并写到 <html> 的 data-lang / data-theme 属性上；
 * - 真正的显隐由 CSS 根据 html[data-lang] 完成，切换不触发 React 重渲染；
 * - <T zh en /> 渲染一段「中文 / English」双标签，由 CSS 决定显示哪一个；
 * - 词卡正文（词义 / 例句 / 记忆提示）本身中英对照，是学习内容，不在此翻译。
 */

import { memo } from 'react';
import type { ReactNode } from 'react';

export type Lang = 'zh' | 'en' | 'bi';
export type Theme = 'paper' | 'dark' | 'crisp';

export const LANG_OPTIONS = [
  { key: 'zh', label: '中', title: '中文' },
  { key: 'en', label: 'EN', title: 'English' },
  { key: 'bi', label: '双', title: '中英对照 / Bilingual' },
] as const satisfies ReadonlyArray<{ key: Lang; label: string; title: string }>;

export const THEME_OPTIONS = [
  { key: 'paper', label: '宣', title: '宣纸 · Paper（默认）' },
  { key: 'dark', label: '夜', title: '夜读 · Dark' },
  { key: 'crisp', label: '白', title: '纯白 · Crisp' },
] as const satisfies ReadonlyArray<{ key: Theme; label: string; title: string }>;

/** 与 index.html 中的 Anti-FOUC 脚本一致（唯一需要同步的是这几个字面量） */
const LANG_KEY = 'dv_lang';
const THEME_KEY = 'dv_theme';

/** 导航栏与页脚共用的链接文案 */
export const NAV_LABELS = {
  home: { zh: '首页', en: 'Home' },
  archive: { zh: '归档', en: 'Archive' },
  allIssues: { zh: '全部归档', en: 'All issues' },
  search: { zh: '搜索', en: 'Search' },
  about: { zh: '关于', en: 'About' },
} as const;

function getStored(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function store(key: string, value: string): void {
  try {
    if (getStored(key) !== value) localStorage.setItem(key, value);
  } catch {
    /* 隐私模式下忽略 */
  }
}

export function isLang(value: string | undefined): value is Lang {
  return LANG_OPTIONS.some((option) => option.key === value);
}

export function isTheme(value: string | undefined): value is Theme {
  return THEME_OPTIONS.some((option) => option.key === value);
}

/** 从 <html> 读取当前语言/主题（用于需要字符串而非 JSX 的场景） */
export function documentLang(): Lang {
  const lang = document.documentElement.dataset.lang;
  return isLang(lang) ? lang : 'zh';
}

export function documentTheme(): Theme {
  const theme = document.documentElement.dataset.theme;
  return isTheme(theme) ? theme : 'paper';
}

/** 读取初始状态（index.html 的 Anti-FOUC 已先行应用，这里只补默认值） */
export function initSiteControls(): void {
  const root = document.documentElement;
  const storedLang = getStored(LANG_KEY);
  const storedTheme = getStored(THEME_KEY);

  if (!isLang(root.dataset.lang)) {
    root.dataset.lang = isLang(storedLang ?? undefined) ? storedLang! : 'zh';
  }
  if (!isTheme(root.dataset.theme)) {
    root.dataset.theme = isTheme(storedTheme ?? undefined) ? storedTheme! : 'paper';
  }
  root.lang = root.dataset.lang === 'en' ? 'en' : 'zh';
}

/** 语言切换：事件委托只调用这里，值已由 isLang 校验 */
export function applyLang(lang: Lang): void {
  const root = document.documentElement;
  if (root.dataset.lang !== lang) root.dataset.lang = lang;
  root.lang = lang === 'en' ? 'en' : 'zh';
  store(LANG_KEY, lang);
  syncPressed();
}

/** 外观切换：事件委托只调用这里，值已由 isTheme 校验 */
export function applyTheme(theme: Theme): void {
  const root = document.documentElement;
  if (root.dataset.theme !== theme) root.dataset.theme = theme;
  store(THEME_KEY, theme);
  syncPressed();
}

/** 同步按钮的 aria-pressed 状态（切换时由 applyLang/applyTheme 调用） */
export function syncPressed(): void {
  const lang = document.documentElement.dataset.lang as Lang;
  const theme = document.documentElement.dataset.theme as Theme;

  function sync(selector: string, dataKey: 'langSet' | 'themeSet', current: string) {
    document.querySelectorAll<HTMLElement>(selector).forEach((btn) => {
      const pressed = btn.dataset[dataKey] === current;
      if (btn.getAttribute('aria-pressed') !== String(pressed)) {
        btn.setAttribute('aria-pressed', String(pressed));
      }
    });
  }

  sync('[data-lang-set]', 'langSet', lang);
  sync('[data-theme-set]', 'themeSet', theme);
}

/**
 * 事件委托：在 document 上监听一次，覆盖所有切换按钮。
 * main.tsx 调用一次即可。
 */
export function bindSiteControls(): () => void {
  const onClick = (event: MouseEvent) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const langBtn = target.closest<HTMLElement>('[data-lang-set]');
    if (langBtn) {
      const lang = langBtn.dataset.langSet;
      if (isLang(lang)) {
        applyLang(lang);
        return;
      }
    }

    const themeBtn = target.closest<HTMLElement>('[data-theme-set]');
    if (themeBtn) {
      const theme = themeBtn.dataset.themeSet;
      if (isTheme(theme)) applyTheme(theme);
    }
  };

  document.addEventListener('click', onClick);
  return () => document.removeEventListener('click', onClick);
}

/**
 * 双语文本片段。
 * - zh 模式：只显示中文
 * - en 模式：只显示 English
 * - bi 模式：中文 + 斜体小字 English（行内）
 */
function TImpl({ zh, en }: { zh: string; en: string }): ReactNode {
  return (
    <span className="i18n">
      <span className="t-zh">{zh}</span>
      <span className="t-sep" aria-hidden="true">
        {' '}
        /{' '}
      </span>
      <span className="t-en">{en}</span>
    </span>
  );
}

export const T = memo(TImpl);

/** 供 aria-label 等纯字符串场景使用（语言切换不触发重渲染，这里按当前语言取值） */
export function text(zh: string, en: string, lang: Lang = documentLang()): string {
  return lang === 'en' ? en : zh;
}
