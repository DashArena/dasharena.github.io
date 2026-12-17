# Optional vote collection · 可选投票统计

GitHub Pages serves the site. One Cloudflare Worker accepts opt-in votes, and D1 stores one counter per pair and choice. Without an endpoint, visitors can still compare designs privately. The local preview uses SQLite and keeps test totals separate.

GitHub Pages 托管静态页面。Cloudflare Worker 接收访客主动分享的选票，D1 按对局及选项累计票数。接口留空时仍可在浏览器内投票。本机预览的 SQLite 测试票数单独保存。

## Current deployment · 当前部署

The Worker at `https://dasharena-votes.xtitx327.workers.dev/vote` is bound to `dasharena-votes`. Only the production origin enables this endpoint in the frontend. For totals, go directly to Results below.

收票服务已绑定到 `dasharena-votes`。仅正式域名启用线上接口，本地预览使用独立的 SQLite 测试库。查看票数请直接跳到下方的查询结果。

## Setup for a new account · 仅在新账户中重新配置

Run the following from `site/backend` with Node 22.14+ after signing into your Cloudflare account. Set `database_id` in `wrangler.toml` to the newly created database ID. Keep the binding named `DB`.

在 `site/backend` 运行以下命令，使用 Node 22.14 或更高版本。登录 Cloudflare，创建数据库后将返回的数据库 ID 填入 `wrangler.toml` 的 `database_id`，绑定名保留 `DB`。

```sh
npx wrangler login
npx wrangler d1 create dasharena-votes --no-update-config
```

Initialize and deploy the Worker. 初始化数据库并部署收票服务。

```sh
npx wrangler d1 execute dasharena-votes --remote --file=./schema.sql
npx wrangler deploy
```

Append `/vote` to the returned HTTPS Worker URL. Set `deployedCollector` in `site/app.js` to that full URL and publish the static site. Only the origin `https://dasharena.github.io` is accepted. Keep access tokens out of site files.

将返回的 Worker HTTPS 地址加上 `/vote`，填入 `site/app.js` 的 `deployedCollector`，再发布静态站点。允许的来源为 `https://dasharena.github.io`。前端无需密钥。

## Results · 查询结果

```sh
npx wrangler d1 execute dasharena-votes --remote --command="SELECT pair,side,total FROM votes ORDER BY pair,side"
```

Match `pair` to `id` in `assets/live/cases.json`. Keep `pairs.mjs` synchronized with that list when the gallery changes. The page limits sharing to once per pair per load. Public requests can be forged or repeated. Use these totals for exploratory feedback only. Consider rate limiting before public promotion.

按 `pair` 关联 `assets/live/cases.json` 中的 `id`。更换案例后同步更新 `pairs.mjs`。每次加载页面，同一对局最多分享一次。公开接口可能收到重复或伪造请求，这些统计适合观察访客偏好。推广前可配置限流。

[Cloudflare D1 guide](https://developers.cloudflare.com/d1/get-started/) · [Wrangler D1 commands](https://developers.cloudflare.com/workers/wrangler/commands/d1/)
