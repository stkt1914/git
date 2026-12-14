# 智览时政

“智览时政”是一个面向海内外新闻的智能聚合与多视角分析平台。项目计划提供新闻自动采集、自动分类、跨媒体同一事件识别、事件聚合、多媒体报道对照和来源追溯能力。

当前仓库已完成**新闻信源接入与采集基础**。后端支持来源配置、真实网络验证、RSS/Atom 采集、去重入库、暂停恢复、定时/手动采集和日志；前端优先读取真实新闻，接口不可用时才回退到明确标记的演示数据。

## 技术栈

- 前端：Next.js、TypeScript、Tailwind CSS
- 后端：Python、FastAPI
- 数据库：SQLite
- 文本处理：Python
- 语义匹配：本地开源多语言向量模型
- 版本管理：Git

## 当前能力

- 移动端优先的液态玻璃新闻情报首页
- 中英双语界面：默认中文，可切换英文，刷新后保持语言偏好
- 深蓝黑背景与高透明度玻璃新闻卡片
- “推荐 / 关注”双视图与全类型新闻下拉筛选
- 关注状态、事件关联详情和来源追溯
- 新闻来源、发布时间、报道数量和语言展示
- API 优先的数据适配层：请求 `/api/v1/news`，失败时才回退到本地演示数据
- 23 个来源的统一配置与验证结果，其中 17 个 RSS 来源已启用
- RSS/Atom 采集、HTTP 重试、失败隔离、暂停恢复和采集日志
- SQLite `news_sources`、`news`、`collection_logs`、`source_validations` 表
- 手机尺寸信源管理页，可查看状态并手动采集/暂停
- Poteto 平台预览部署入口，支持手机浏览器直接访问
- FastAPI OpenAPI 文档入口
- 统一的环境变量、忽略规则、测试与数据目录约定
- Playwright 移动端交互测试与截图输出

事件聚合、AI 摘要、跨媒体事件匹配和完整来源关系仍属于后续阶段。未确认授权的正文和图片不会入库。

## 信源采集状态

当前实际验证结果见 [新闻信源与采集报告](docs/news_sources.md)：

- 候选来源：23
- 当前启用 RSS 来源：17
- 普通网页来源：4，默认关闭自动解析
- 已入库真实新闻：1,306 条
- 已入库媒体：17
- 数据库最新新闻时间：2026-12-12T09:28:23Z

当前启用的来源包括中国新闻网、新加坡亚洲新闻台（CNA）、南华早报、日本时报、
韩国先驱报、海峡时报、印度教徒报、印度快报、Al Jazeera、BBC World、
Deutsche Welle、France 24 English、The Guardian World、NPR News、国家统计局
中文最新发布、联合国新闻（日内瓦 RSS 目录）和 WTO Latest News。普通网页来源、
过期来源和受限来源不会进入自动采集。

所有启用来源当前只保存标题、摘要、发布时间和原文链接。来源正文与图片字段保持为空，待逐源授权核查。

当前写操作接口和 `/sources` 管理页没有登录鉴权，只适合本地或受信网络使用；公网部署前必须增加访问控制。

## 页面与交互

| 区域       | 功能                                             |
| ---------- | ------------------------------------------------ |
| 首页 `/`   | 桌面端显示 393 × 852 手机预览框，四周保持黑色    |
| 手机应用   | `/app` 内嵌手机视图，移动端全屏、桌面端固定尺寸  |
| 信源管理   | `/sources` 桌面手机预览，`/app/sources` 手机页面 |
| 顶部导航   | 左侧语言切换、居中“推荐 / 关注”、右侧搜索入口    |
| 分类下拉   | 点击“推荐”展开全部内置类型并筛选新闻             |
| 搜索入口   | 顶部右侧搜索按钮打开事件、来源和主题检索         |
| 关注视图   | 展示已关注事件，支持在卡片内取消关注             |
| 事件详情层 | 支持手机上下滑动，展示关联链、来源追溯和关联事件 |
| 演示标记   | 标题区和每张新闻卡片明确标注演示数据             |
| 信源管理   | 查看来源类型、最近检测/采集时间和手动操作状态    |

演示数据位于 `frontend/src/data/demo-events.ts`。新闻源名称、时间和事件关系均为虚构设计样本。

界面文案通过 `frontend/src/i18n/messages.ts` 统一维护，默认语言为中文。右上角
`EN` 按钮可切换到英文，英文模式下按钮显示为“中文”。语言偏好保存在浏览器
`localStorage` 的 `zhilan-language-v1` 键中，刷新后继续生效。新闻标题、摘要和
媒体名称保留原始语言，不做机器翻译，避免改变来源语义。

真实新闻来源会显示为可点击的“原文”链接；当前演示来源保持不可点击并明确标记。

桌面端根页面只提供手机尺寸预览，不单独设计桌面布局，确保电脑测试与真实手机断点一致。

## 环境要求

- Node.js 20.9 或更高版本
- pnpm 11 或更高版本
- Python 3.11 或更高版本
- Git 2.40 或更高版本

## 初始化

在仓库根目录执行：

```powershell
git init -b main
Copy-Item .env.example .env
Copy-Item frontend/.env.example frontend/.env.local

python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
python -m pip install -e ".\backend[dev]"

Set-Location frontend
pnpm install
Set-Location ..
```

如果仓库已经初始化，不要重复执行 `git init`。首次提交建议使用：

```powershell
git add .
git commit -m "chore: initialize project foundation"
git branch backend
git branch frontend
```

阶段验收前不创建标签。提交信息和分支规则见 [docs/development.md](docs/development.md)。

## 运行方式

启动后端（在仓库根目录执行）：

```powershell
.\.venv\Scripts\Activate.ps1
python -m uvicorn app.main:app --app-dir backend --reload --host 127.0.0.1 --port 8000 --env-file .env
```

- 健康检查：<http://127.0.0.1:8000/api/v1/health>
- OpenAPI 文档：<http://127.0.0.1:8000/docs>

信源验证和采集命令：

```powershell
$env:PYTHONPATH = "backend"

# 验证全部来源
.\.venv\Scripts\python.exe -m app.cli validate --all

# 采集全部启用来源
.\.venv\Scripts\python.exe -m app.cli collect --all

# 采集单个来源
.\.venv\Scripts\python.exe -m app.cli collect bbc_world
```

启动前端（另开一个终端）：

```powershell
Set-Location frontend
pnpm dev
```

前端默认地址：<http://localhost:3000>

- 新闻首页：<http://localhost:3000>
- 信源管理：<http://localhost:3000/sources>

公网手机预览必须使用生产构建。`next dev` 依赖 HMR WebSocket，经 HTTPS
隧道转发时可能被拒绝，页面会只显示静态 HTML 而无法点击：

```powershell
Set-Location frontend
pnpm preview
```

生产预览地址为 <http://127.0.0.1:3001>。将 HTTPS 隧道指向该端口后再生成
二维码；验收完成后应停止命令行进程。临时隧道地址仅用于开发验收，不等同于
正式长期部署。

## Poteto 预览部署

当前可用于手机验收的 HTTPS 地址为（最新版 UI 的临时只读静态预览）：

<https://preview-3fca7d57eb60b84b55691bfa.poteto.best>

手机可直接扫描：

[![智览时政手机预览二维码](./docs/preview-qr.png)](https://preview-3fca7d57eb60b84b55691bfa.poteto.best)

该地址是由 `data/zhilan.db` 中 24 条真实采集新闻导出的**只读预览快照**，
不是实时新闻服务，也不是部署到用户购买的云服务器上的正式环境。页面会明确
显示“预览快照 · 非实时”；快照不会因后端采集自动更新，重新发布静态预览后
才会刷新。推荐、关注、分类、搜索、详情滚动和原文跳转均可在此地址验收。

仓库同时保留 `Dockerfile` 和 `deploy/start.sh` 的单容器部署方案，用于后续
连接 FastAPI、SQLite 和实时采集接口。当前 Poteto 账号的 Docker 预览存储配额
不足，因此本次没有把该容器方案作为交付地址。容器方案也没有持久卷授权，启动
时会把只读种子数据库复制到 `/tmp/zhilan.db`；预览重启会重置数据，不能作为
正式生产数据库。正式部署需要单独申请持久卷并重新执行来源验证。

先执行本地预检，确认返回 `ok: true` 后再发布：

```powershell
$poteto = "$env:LOCALAPPDATA\Programs\Poteto\bin\poteto.cmd"
& $poteto plan "D:\work--contest" --preview --json
pnpm --dir frontend build:static
& $poteto build "D:\work--contest\frontend" --config "D:\work--contest\frontend\poteto.static.json"
& $poteto deploy "D:\work--contest\frontend" --prebuilt --project "899ec613bbba69f84ace9d5e" --preview --url-only
```

部署完成后，Poteto 返回的 HTTPS 地址即为手机验收地址。凭据只通过
`POTETO_TOKEN_FILE` 或 Poteto 登录态提供，不写入仓库。

静态快照验收构建使用以下命令；构建产物 `frontend/.next-static/` 已被
`.gitignore` 排除，不应提交：

```powershell
pnpm --dir frontend build:static
```

## 检查命令

```powershell
# 后端测试（在仓库根目录执行）
.\.venv\Scripts\Activate.ps1
python -m pytest

# 后端静态检查
python -m ruff format --check backend tests
python -m ruff check backend tests

# 前端检查
Set-Location frontend
pnpm lint
pnpm format:check
pnpm build
pnpm test:e2e
```

Playwright 使用本机 Chrome，测试截图输出到 `frontend/test-results/`。

## 目录结构

```text
.
├── frontend/                 # Next.js + TypeScript + Tailwind CSS
│   ├── public/
│   ├── src/app/              # App Router 页面与全局样式
│   ├── src/app/api/backend/  # 同源后端代理，支持手机通过前端域名访问 API
│   ├── src/components/news/  # 新闻首页组件
│   ├── src/components/admin/ # 手机信源管理组件
│   ├── src/data/             # 演示数据与分类视觉配置
│   ├── src/hooks/            # 关注状态与弹层行为
│   ├── src/i18n/             # 中英文文案、语言状态与持久化
│   ├── src/lib/              # API 回退、格式化与样式工具
│   ├── src/types/            # TypeScript 领域类型
│   └── playwright.config.ts
├── backend/                  # FastAPI 服务
│   ├── app/
│   │   ├── api/              # 来源、采集、日志和新闻 API
│   │   ├── config/           # 设置与 news_sources.yaml
│   │   ├── db/               # SQLite 连接与会话
│   │   ├── models/           # 新闻、来源、验证和日志模型
│   │   ├── schemas/          # Pydantic 接口模型
│   │   ├── services/         # 验证、采集、标准化和调度
│   │   └── main.py           # FastAPI 应用入口
│   └── pyproject.toml
├── docs/
│   ├── api.md                # 接口规范与规划
│   ├── architecture.md       # 系统架构与模块职责
│   ├── news_sources.md       # 信源验证与真实采集报告
│   └── development.md        # Git、风格与开发流程
├── tests/                    # 自动化测试
│   ├── backend/
│   └── frontend/             # Playwright 移动端交互测试
├── data/                     # 本地运行数据，默认不进入版本库
├── deploy/                   # 预览容器启动脚本
├── Dockerfile                # Poteto 平台构建与运行入口
├── .env.example
└── README.md
```

`data/` 只保存本地运行数据，例如 SQLite 数据库、导入样本和缓存。除目录说明文件外，其中的内容默认被 Git 忽略。

## 文档导航

- [系统架构](docs/architecture.md)
- [API 规范](docs/api.md)
- [新闻信源与采集报告](docs/news_sources.md)
- [开发规范](docs/development.md)

## 协作分工

- 开发者 A：后端、新闻采集、分类和事件匹配算法。
- 开发者 B：前端页面、交互和展示。

跨端接口、数据字段和验收标准由两人共同确认。详细协作方式见 [docs/development.md](docs/development.md)。

## 版本状态

当前版本为新闻信源接入、采集基础与手机预览部署版本。事件聚合、AI 摘要和
跨媒体事件识别尚未实现，阶段标签需在验收后另行创建。
