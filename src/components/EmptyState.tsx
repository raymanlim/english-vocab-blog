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
