# Local preview · 本地预览

Run `node preview.mjs` from this directory with Node 22.14+. Open the address printed in the terminal. The default is http://127.0.0.1:4173/. To use a different port in PowerShell, set `$env:PORT = '4174'` first. Add `?lang=zh` to start in Simplified Chinese.

在当前目录用 Node 22.14+ 运行 `node preview.mjs`，按终端显示的地址打开。PowerShell 可先设置 `$env:PORT = '4174'` 切换端口。浏览器需要通过 HTTP 加载案例。

## Cases · 对战

`assets/live/cases.json` links each pairing to the published leaderboard by pair ID and preserves the original A/B order. Every dashboard uses its own sandboxed 1440 × 900 frame. Local copies of ECharts and Papa Parse replace CDN imports. The loader maps data requests to packaged tables. The displayed verdict comes from the research run, independent of the visitor's actions. The six tasks form a curated demo. The full results use 120 held-out tasks.

案例编号和左右顺序与正式排行榜记录一致。每个仪表盘在独立沙盒内以 1440 × 900 运行，由本地脚本提供图表库和数据表。揭晓展示论文实验保存的判断。互动案例选取了 6 个任务，排行榜使用全部 120 个留出任务。

## Vote totals · 投票统计

Sharing starts on. Uncheck the box below the buttons before voting to keep your choice private. This tab remembers the setting across reloads. Reveal without voting sends nothing. Local preview stores test counts in the system temporary directory in dasharena-preview-votes.sqlite. Run `node preview.mjs --report` for the totals. See [Cloudflare setup](backend/SETUP.md) for production collection.

分享选项默认开启。投票前可在按钮下方取消勾选，刷新当前标签页会保留选择。直接揭晓不会计票。本机测试票数存入系统临时目录的 dasharena-preview-votes.sqlite，运行 `node preview.mjs --report` 查看汇总。线上收票可参阅 [Cloudflare 配置说明](backend/SETUP.md)。
