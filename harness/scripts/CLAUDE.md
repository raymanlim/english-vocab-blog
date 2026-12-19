module: scripts/
level: L2
parent: ../../CLAUDE.md
members:
  check-all.js: 唯一校验入口，聚合五个 checker 并汇总退出码，供 npm run check 与 CI 调用
  check-file-length.js: 尺度门禁，按 maxLines 阈值拦截超长源文件
  check-l2-members.js: 同构门禁，双向比对 L2 成员清单与实际文件
  check-protocol-marker.js: 标记门禁，校验 L1/L2/L3 固定 PROTOCOL 标记
  check-l3-headers.js: 契约门禁，校验源文件四行 L3 文件头
  check-code-smells.js: 风格门禁，拦截散落日志、裸请求与魔法数字，并用行级指纹基线限制旧债增量
  report.js: 统一输出通道，替代散落日志，定义退出码
  scan.js: 文件系统适配层，递归遍历目录并按 sourceExtensions 与 ignoredDirs 过滤
  write-baseline.js: 旧债基线生成器，把当前风格违规按行级指纹写入 config/code-smells.baseline.json
[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
