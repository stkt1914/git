# 新闻信源与采集报告

## 1. 验证环境

- 最近复验：2026-12-12 17:32 CST（2026-12-12 09:32 UTC）
- 网络环境：当前开发主机，DNS、HTTP 与 QUIC 均由本机实际发起
- 中国大陆部署说明：当前主机存在系统级网络接口，不能等同于干净的国内直连网络；正式部署后必须在目标机房重新执行验证
- 用户代理：`Zhilan-Shizheng/0.1 (+local-development)`
- 请求超时：20 秒
- 重试次数：最多 2 次，仅针对网络错误和 5xx
- 任意来源失败不会中断其他来源
- 不把 HTTP 200 当作成功条件；RSS/Atom 还必须通过 XML、条目和字段完整性检查

## 2. 汇总

| 指标 | 数量 |
| --- | ---: |
| 候选来源总数 | 23 |
| RSS 类型来源 | 19 |
| 普通网页来源 | 4 |
| RSS/Atom feed 端点 | 26 |
| RSS/Atom 可用数量 | 17 |
| 当前启用来源 | 17 |
| 采集成功来源 | 17 |
| 采集失败来源 | 0 |
| 因质量、条款或网络暂停的来源 | 6 |
| 已入库新闻 | 1,306 |
| 已入库媒体数 | 17 |
| 数据库最新新闻时间 | 2026-12-12T09:28:23Z |

新增来源均经过真实网络请求和 RSS 2.0 解析验证，不是虚构新闻或模拟数据。普通网页来源在条款、robots 和页面结构审核前保持关闭。

## 3. 当前完整信源清单

时间均为 UTC。`启用` 表示来源已进入自动采集；`暂停` 表示来源保留配置但不会进入定时或全量采集。

| 来源 | 类型 | 地区 | 语言 | 地址 | 状态 | 最新新闻 |
| --- | --- | --- | --- | --- | --- | --- |
| 新华网英文 RSS | RSS | China | en | `https://www.xinhuanet.com/english/rss/` | 暂停：内容过期 | 2018-01-24T00:00:00Z |
| 中国政府网英文新闻 | 网页 | China | en | `https://english.www.gov.cn/news` | 暂停：待条款审核 | 未可靠提取 |
| 中国外交部英文网站 | 网页 | China | en | `https://www.fmprc.gov.cn/mfa_eng/` | 暂停：待条款审核 | 未可靠提取 |
| 国家统计局中文最新发布 | RSS | China | zh | `https://www.stats.gov.cn/sj/zxfb/rss.xml` | 启用 | 2026-12-11T09:30:01Z |
| 国家统计局英文最新发布 | RSS | China | en | `https://www.stats.gov.cn/english/PressRelease/rss.xml` | 暂停：XML 标签不匹配 | 2026-12-10T09:30:01Z |
| 中国新闻网 | RSS | China | zh | `https://www.chinanews.com.cn/rss/` | 启用：4 个官方 feed | 2026-12-12T09:28:23Z |
| 新加坡亚洲新闻台（CNA） | RSS | Singapore | en | `https://www.channelnewsasia.com/api/v1/rss-outbound-feed?_format=xml` | 启用 | 2026-12-12T08:59:00Z |
| 南华早报 | RSS | China (Hong Kong SAR) | en | `https://www.scmp.com/` | 启用：2 个 feed | 2026-12-12T09:12:37Z |
| 日本时报 | RSS | Japan | en | `https://www.japantimes.co.jp/feed/` | 启用 | 2026-12-12T09:13:00Z |
| 韩国先驱报 | RSS | South Korea | en | `https://www.koreaherald.com/rss/newsAll` | 启用 | 2026-12-12T07:00:00Z |
| 海峡时报 | RSS | Singapore | en | `https://www.straitstimes.com/news/asia/rss.xml` | 启用 | 2026-12-12T09:18:57Z |
| 印度教徒报 | RSS | India | en | `https://www.thehindu.com/news/international/feeder/default.rss` | 启用 | 2026-12-12T08:48:36Z |
| 印度快报 | RSS | India | en | `https://indianexpress.com/section/world/feed/` | 启用 | 2026-12-12T05:13:28Z |
| BBC World | RSS | United Kingdom | en | `https://feeds.bbci.co.uk/news/world/rss.xml` | 启用 | 2026-12-12T07:42:08Z |
| The Guardian World | RSS | United Kingdom | en | `https://www.theguardian.com/world/rss` | 启用 | 2026-12-12T09:22:41Z |
| Al Jazeera | RSS | Qatar | en | `https://www.aljazeera.com/xml/rss/all.xml` | 启用 | 2026-12-12T09:18:58Z |
| Deutsche Welle | RSS | Germany | en | `https://rss.dw.com/xml/rss-en-all` | 启用 | 2026-12-12T09:13:00Z |
| France 24 English | RSS | France | en | `https://www.france24.com/en/rss` | 启用 | 2026-12-12T09:27:35Z |
| NPR News | RSS | United States | en | `https://feeds.npr.org/1001/rss.xml` | 启用 | 2026-12-12T09:18:01Z |
| 联合国新闻（日内瓦 RSS 目录） | RSS | Switzerland | en | `https://news.un.org/feed/subscribe/en/news/all/rss.xml` | 启用 | 2026-12-11T12:00:00Z |
| WTO Latest News | RSS | Switzerland | en | `https://www.wto.org/library/rss/latest_news_e.xml` | 启用 | 2026-12-11T00:00:00Z |
| World Bank News | 网页 | United States | en | `https://www.worldbank.org/en/news` | 暂停：待条款审核 | 未可靠提取 |
| IMF News | 网页 | United States | en | `https://www.imf.org/en/News` | 暂停：HTTP 403 | 未获取 |

## 4. 新增中国大陆与亚洲来源

本轮新增 8 个来源、12 个 feed。中国新闻网使用官方 RSS 目录中的四个频道；其余来源按媒体官方 RSS 或 XML 输出接口接入。

| 来源 | feed | 格式 | 条目数 | 最新新闻 | 结果 |
| --- | --- | --- | ---: | --- | --- |
| 中国新闻网 | `scroll-news.xml` | RSS 2.0 | 30 | 2026-12-12T09:28:23Z | `valid` |
| 中国新闻网 | `china.xml` | RSS 2.0 | 30 | 2026-12-12T09:26:29Z | `valid` |
| 中国新闻网 | `world.xml` | RSS 2.0 | 30 | 2026-12-12T08:28:56Z | `valid` |
| 中国新闻网 | `finance.xml` | RSS 2.0 | 30 | 2026-12-12T08:02:20Z | `valid` |
| 新加坡亚洲新闻台（CNA） | `rss-outbound-feed?_format=xml` | RSS 2.0 | 20 | 2026-12-12T08:59:00Z | `valid` |
| 南华早报 | `rss/91/feed` | RSS 2.0 | 50 | 2026-12-12T09:12:37Z | `valid` |
| 南华早报 | `rss/4/feed` | RSS 2.0 | 50 | 2026-12-12T09:02:01Z | `valid` |
| 日本时报 | `feed/` | RSS 2.0 | 30 | 2026-12-12T09:13:00Z | `valid` |
| 韩国先驱报 | `rss/newsAll` | RSS 2.0 | 50 | 2026-12-12T07:00:00Z | `valid` |
| 海峡时报 | `news/asia/rss.xml` | RSS 2.0 | 50 | 2026-12-12T09:18:57Z | `valid` |
| 印度教徒报 | `news/international/feeder/default.rss` | RSS 2.0 | 60 | 2026-12-12T08:48:36Z | `valid` |
| 印度快报 | `section/world/feed/` | RSS 2.0 | 200 | 2026-12-12T05:13:28Z | `valid` |

## 5. 实际入库

本轮只采集当前启用且通过验证的 RSS 来源。同一稿件同时出现在同一媒体的多个频道时，采集服务按新闻 ID 在本次运行内去重，避免重复插入。

| 来源 | 入库数量 |
| --- | ---: |
| Al Jazeera | 146 |
| BBC World | 102 |
| 新加坡亚洲新闻台（CNA） | 20 |
| 中国新闻网 | 109 |
| Deutsche Welle | 115 |
| France 24 English | 168 |
| The Guardian World | 140 |
| 印度快报 | 40 |
| 日本时报 | 30 |
| 韩国先驱报 | 40 |
| NPR News | 63 |
| 南华早报 | 70 |
| 国家统计局中文最新发布 | 59 |
| 海峡时报 | 40 |
| 印度教徒报 | 40 |
| 联合国新闻 | 94 |
| WTO Latest News | 30 |
| **合计** | **1,306** |

至少两个不同媒体的真实新闻已成功入库，例如中国新闻网 109 条、新加坡亚洲新闻台 20 条、南华早报 70 条、日本时报 30 条和韩国先驱报 40 条。新闻正文与图片均未入库，验证记录中 `content` 和 `image_url` 为空。

## 6. 版权与采集策略

- 所有启用 RSS 来源当前只保存标题、摘要、发布时间和原文链接。
- 所有来源的 `collect_content` 均为 `false`。
- 所有来源的 `allow_html_scraping` 均为 `false`。
- 所有来源的图片使用状态默认为 `not_used`，不保存未经授权图片。
- RSS 来源条款状态为 `rss_metadata_only_pending_review`，正式公开部署前仍需逐源完成法律审核。
- 普通网页来源为 `review_required`，只有完成条款、robots 和页面结构审核后才能编写并启用独立适配器。
- 不使用登录、付费墙、验证码绕过、第三方镜像或未经授权代理。
- 不删除原始媒体署名，不把聚合渠道冒充为原始出版机构。

## 7. 运行与复验

```powershell
# 验证全部来源
$env:PYTHONPATH = "backend"
.\.venv\Scripts\python.exe -m app.cli validate --all

# 采集全部当前启用来源
.\.venv\Scripts\python.exe -m app.cli collect --all

# 采集单个来源
.\.venv\Scripts\python.exe -m app.cli collect chinanews
```

也可以通过 API：

- `POST /api/v1/sources/{source_id}/validate`
- `POST /api/v1/sources/{source_id}/collect`
- `POST /api/v1/collection/run`
- `GET /api/v1/sources`
- `GET /api/v1/sources/status`
- `GET /api/v1/collection/logs`

## 8. 未解决事项

- 需要在正式中国大陆部署网络中重新测试全部海外 feed，不能假设当前开发主机的网络结果等同于目标机房。
- 需要完成逐源条款、版权、robots 和再分发许可审核。
- 新华网英文 RSS 内容过期，不能作为实时新闻来源。
- 国家统计局英文 RSS 当前 XML 格式错误。
- IMF 当前返回 403；World Bank、中国政府网和中国外交部仍是未启用自动解析的普通网页。
- 当前写接口和信源管理页没有登录鉴权，只适合本地或受信网络使用。
- Poteto 当前是静态只读快照，不是实时生产数据库；正式部署需要持久卷、备份、访问控制和目标网络复验。
- AI 摘要和跨媒体事件匹配尚未开发。

## 9. 预览部署边界

- 当前手机验收地址为 <https://preview-3fca7d57eb60b84b55691bfa.poteto.best>。
- 该地址是最新 UI 的临时只读静态预览，不是实时数据库，也不是用户购买的云服务器上的正式部署。
- 该地址是从 `data/zhilan.db` 导出的只读新闻快照，不是实时采集服务；界面明确标记“预览快照 · 非实时”。
- 当前静态预览不启动 SQLite；仓库中的单容器备选方案才使用临时 `/tmp/zhilan.db`，且本次未用于该地址。
- 预览地址用于手机端界面和交互验收，不代表正式生产数据库已经完成持久化。
- 正式部署前需要重新在目标网络验证来源，并申请持久卷、访问控制和备份策略。
