# 翼羽工具箱架构说明 / Architecture Notes

> 本文件说明公开演示版仓库的设计思路；不含部署凭据、服务器地址或内部路径。
> This document describes the public demo repo's design. It contains no credentials, server addresses or internal paths.

## 1. 设计目标 / Goals

- **隐私优先 / Privacy-first**：工具逻辑在浏览器执行，用户文件不上传服务器。
- **零门槛 / Zero friction**：免注册、无广告、打开即用。
- **可离线 / Offline-ready**：Web App Manifest + Service Worker，安装到桌面后可离线重访已缓存页面。
- **可检索 / Discoverable**：SSR 输出完整 HTML，配合 canonical、sitemap、Open Graph 与语义化标题，便于搜索引擎收录。

## 2. 分层 / Layers

| 层 | 职责 |
|----|------|
| Nuxt 3 SSR 页面层 | 首页、分类页、工具详情页、关于页；服务端渲染 HTML 供爬虫抓取 |
| 工具组件层 | 每个工具一个 Vue 3 SFC，自包含状态与计算逻辑 |
| 工具目录数据层 | 统一描述工具 id、名称、分类、描述、关键词，驱动分类页与 sitemap |
| 纯前端计算层 | 图片/文本/PDF/加密等运算全部使用浏览器 API 与前端库 |
| PWA 层 | manifest + Service Worker，处理安装与静态资源缓存 |

## 3. 工具注册流程 / Tool registration

新增一个工具通常经过四步，保证页面、目录、站点地图一致：

1. 编写工具 Vue 组件（SFC）
2. 在工具卡片清单中登记分类与简介
3. 在懒加载注册表中映射组件
4. 运行目录生成脚本，产出统一的工具目录数据（分类页、详情页步骤、sitemap 共用）

这种「单一数据源」做法避免了页面显示与站点地图不一致的问题。

## 4. SEO 约定 / SEO conventions

- 每个工具详情页输出唯一的 `title` / `description` / `keywords`
- `canonical` 指向正式域名下的规范 URL
- `og:url` / `og:image` 与 canonical 一致
- `sitemap.xml` 由工具目录自动生成，新工具上线即收录
- `robots.txt` 声明 sitemap 位置

## 5. 隐私边界 / Privacy boundary

绝大多数工具是纯前端的。若某个功能确实需要服务端算力，会在页面上明确标注「此功能需上传数据」，并配合大小限制、超时、限流与临时文件即删策略，不与其他工具的「文件不上传」承诺混淆。

## 6. 示例文件 / Sample files in `demo/`

- `nuxt.config.ts` — SEO meta 与 PWA 配置片段
- `package.json` — 精简依赖清单
- `components/JsonFormatterTool.vue` — 代表性工具组件（本地 JSON 格式化）
- `data/tools-demo.ts` — 工具目录数据结构示例
- `public/manifest.webmanifest` — PWA manifest 示例

这些文件用于展示结构与编码风格，不是可直接运行的完整站点。
