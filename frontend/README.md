# Frontend

Next.js、TypeScript 与 Tailwind CSS 前端工程。当前实现移动端优先的新闻情报展示系统。

## 页面

- `/`：手机预览容器，桌面端固定为 393 × 852，四周为黑色
- `/app`：实际移动端应用，包含推荐/关注、分类和事件详情
- `/sources`：信源管理手机预览容器
- `/app/sources`：信源管理页面，可采集、暂停和恢复来源
- 顶部语言按钮：默认中文，可切换英文，刷新后保持偏好
- 标题区与新闻卡片：明确标记演示数据或后端连接状态
- 事件详情：手机端可上下滑动，真实新闻来源可打开原文 URL
- 演示数据：`src/data/demo-events.ts`

页面默认通过同源 `/api/backend` 代理请求后端新闻接口。后端不可用或无新闻时回退到本地演示数据，不把 mock 内容标记为实时新闻。

中英文文案集中在 `src/i18n/messages.ts`，语言状态由
`src/i18n/language-provider.tsx` 管理。默认语言为 `zh`，切换后同步更新
`<html lang>` 和页面标题，并写入 `localStorage` 的 `zhilan-language-v1`。
新闻标题、摘要和媒体名称保持来源原文，不做机器翻译。

环境变量：

- `NEXT_PUBLIC_API_BASE_URL=/api/backend`
- `BACKEND_INTERNAL_URL=http://127.0.0.1:8000/api/v1`

## 启动

```powershell
Copy-Item .env.example .env.local
pnpm install
pnpm dev
```

默认地址：<http://localhost:3000>

公网手机验收应使用生产构建，避免开发服务器 HMR WebSocket 经隧道转发失败后
页面无法水合、按钮点击无反应：

```powershell
pnpm preview
```

生产预览默认监听 `127.0.0.1:3001`。HTTPS 隧道和二维码应指向该端口；该隧道
只用于临时验收，正式发布需要稳定的公网部署环境。

当前可分享的手机验收地址（最新版 UI 的临时只读静态预览）：

<https://preview-3fca7d57eb60b84b55691bfa.poteto.best>

该地址使用从 `data/zhilan.db` 导出的 24 条真实新闻只读快照，页面明确标记
“预览快照 · 非实时”。它不是实时数据库，也不是用户云服务器上的正式部署；
重新生成静态成品使用：

```powershell
pnpm --dir frontend build:static
```

静态制品通过 `poteto.static.json` 指定 `.next-static` 输出目录。Poteto 发布时
先执行 `poteto build` 打包，再使用 `poteto deploy --prebuilt` 上传；不要提交
`.next-static/` 或 `.poteto/` 运行时制品。

## 检查

```powershell
pnpm lint
pnpm format:check
pnpm build
pnpm test:e2e
```

Playwright 使用本机 Chrome，截图输出到 `test-results/`。
