import { IssueView } from '../components/IssueView';
import { ReviewBanner } from '../components/ReviewBanner';
import { latestIssue } from '../lib/data';
import { linkProps } from '../lib/router';
import { T } from '../lib/i18n';

export function HomePage() {
  if (!latestIssue) {
    return (
      <div className="reading">
        <div className="page-head">
          <h1 className="page-title">
            <T zh="暂无内容" en="No content yet" />
          </h1>
          <p className="page-lede">
            <T
              zh="数据目录为空。请确认 Obsidian 的 english words 目录下存在词卡文件，然后运行 npm run sync。"
              en="The data directory is empty. Make sure word cards exist in the Obsidian english words folder, then run npm run sync."
            />
          </p>
        </div>
        <div className="empty">
          <a className="chip" {...linkProps('/about')}>
            <T zh="查看说明" en="Learn more" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <>
      <ReviewBanner />
      <IssueView date={latestIssue.date} isLatest />
    </>
  );
}
