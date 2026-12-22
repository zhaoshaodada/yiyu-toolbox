# 翼羽工具箱 · 在线工具箱（纯前端 / 本地计算 / 免注册 / PWA）

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![PWA Ready](https://img.shields.io/badge/PWA-Ready-blue.svg)](https://toolbox.moongligth.site)
[![Nuxt 3](https://img.shields.io/badge/Nuxt-3-00DC82.svg)](https://nuxt.com)
[![155 Tools](https://img.shields.io/badge/Tools-155-orange.svg)](https://toolbox.moongligth.site)
[![Local-first](https://img.shields.io/badge/Privacy-Local--first-brightgreen.svg)](https://toolbox.moongligth.site)

> **150+ 款免费在线工具，全部在浏览器本地运行——文件不上传服务器，免注册、无广告、打开即用，支持 PWA 一键安装到桌面。**

**在线体验 / Live Demo**：<https://toolbox.moongligth.site>

翼羽工具箱是一个专注「隐私 + 极速」的**在线工具箱 / online toolbox**。所有工具都采用**纯前端架构**，在你的浏览器里本地完成计算：图片压缩、格式转换、JSON 格式化、加密解密、PDF 处理……数据不出浏览器，敏感文件永不上传到任何服务器。无需注册登录，没有使用次数限制，打开网页即可使用。

> 📌 **关于本仓库**：这是**演示版开源仓库（demo repository）**，只保留架构说明与少量代表性示例代码，用于技术展示与搜索收录。**完整站点源码保存在私有仓库，不对外公开**。想直接使用全部 155 款工具，请访问线上站点。

## 为什么选择翼羽工具箱

- **纯前端 · 本地计算**：数据不出浏览器，文件不上传服务器，隐私有保障（privacy-friendly / browser-based）。
- **免费免注册**：所有在线工具完全免费，无需注册（no signup）、无广告、无次数限制。
- **即开即用 · 可离线**：网页打开即用；安装为 PWA 后可一键「安装到桌面」当本地应用，已访问页面支持离线打开。
- **155 款工具 · 15 大分类**：图片、文本、开发、加密、图表、PDF、办公、日期、健康、趣味、生活计算、知识库等，持续更新。
- **中文友好**：拼音、字帖、成语、歇后语、汉字部首、历史朝代等中文特色工具一应俱全。

## 功能分类（真实工具示例）

| 分类 | 数量 | 代表工具 |
|------|------|----------|
| 开发工具 dev | 25 | JSON 格式化、YAML/JSON 互转、Base64 编解码、时间戳转换、二维码生成、正则表达式测试、Markdown 编辑器 |
| 图片工具 img | 25 | 图片压缩、图片加水印、图片格式转换、图片转 Base64、GIF 合成/分解、二维码美化 |
| 文本工具 text | 24 | 字符统计、文本去重、拼音转换器、Unicode 互转、字频/词频统计、摩尔斯电码、字帖生成 |
| 数据图表 chart | 10 | 柱状图、折线图、饼图、雷达图、散点图、漏斗图、南丁格尔玫瑰图 |
| 办公辅助 office | 13 | 番茄钟、条形码生成、二维码解析、在线画板、文字转图片、配色生成 |
| PDF 工具 pdf | 11 | 图片转 PDF、PDF 合并/拆分、PDF 加水印、PDF 加页码、PDF 转图片、页面裁剪 |
| 知识库 knowledge | 15 | 元素周期表、成语查询、歇后语查询、汉字拼音、历史朝代、世界首都、邮编区号 |
| 数字工具 num | 8 | 中文数字转换、人民币大小写、罗马数字转换、数字转英文 |
| 加密工具 crypto | 5 | MD5、SHA1、SHA256、SHA512 哈希、UTF8 编解码 |
| 日期工具 date | 5 | 日期计算器、万年历、倒计时、世界时间、保质期计算 |
| 生活计算 finance | 3 | 房贷计算、五险一金计算、投资收益计算 |
| 趣味工具 fun | 5 | 随机点名器、幸运抽奖、手持弹幕 LED、亲戚关系计算、桌面小猫 |
| 健康工具 health | 2 | BMI 计算器、血型遗传规律 |
| 实用工具 util | 2 | 单位换算、在线计算器 |
| 3D 模型 model | 2 | 3D 模型查看器、3D 模型格式转换器 |

> 完整工具清单见官网分类页：<https://toolbox.moongligth.site>

## 本仓库包含什么

| 路径 | 内容 |
|------|------|
| `docs/ARCHITECTURE.md` | 架构设计说明：SSR 页面层、工具组件层、纯前端计算、PWA、工具注册流程 |
| `demo/nuxt.config.ts` | 精简后的 Nuxt 3 配置示例（SEO meta、canonical、PWA manifest） |
| `demo/package.json` | 精简依赖清单示例 |
| `demo/components/JsonFormatterTool.vue` | 代表性工具组件示例（浏览器本地 JSON 格式化） |
| `demo/data/tools-demo.ts` | 工具目录数据结构示例（20 个真实工具名） |
| `demo/public/manifest.webmanifest` | PWA Web App Manifest 示例 |

`demo/` 是**可阅读的示例代码**，不是可直接运行的完整站点。完整工程的构建、部署与工具实现保存在私有仓库。

## 技术栈

- **Nuxt 3**（SSR）+ Vue 3 + TypeScript
- **Tailwind CSS 3**
- 纯前端架构，工具逻辑在浏览器本地执行（client-side only）
- PWA 支持：Web App Manifest + Service Worker
- 自托管部署，PM2 守护，Nginx 反代 + HTTPS

想了解设计思路，请读 [架构说明](docs/ARCHITECTURE.md)。

## 开源与许可

本仓库所含**演示版示例代码与文档**采用 MIT 许可，欢迎 Star、Fork 与交流；MIT 授权范围仅限本仓库实际包含的内容，不涉及未公开的完整站点源码。

如果你觉得好用，点个 Star 就是最大的支持 ⭐

## 联系

- 在线站点：<https://toolbox.moongligth.site>
- 问题反馈：欢迎提 Issue

---

# Yiyu Toolbox · Free Online Tools (Browser-Based, No Signup)

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![PWA Ready](https://img.shields.io/badge/PWA-Ready-blue.svg)](https://toolbox.moongligth.site)

> **150+ free online tools that run entirely in your browser — no uploads, no signup, no ads. Installable as a PWA.**

**Live Demo**: <https://toolbox.moongligth.site>

Yiyu Toolbox is a privacy-first **online toolbox** built with a pure front-end architecture. Every tool — image compression, format conversion, JSON formatting, encryption, PDF processing — runs locally in your browser. Your files never leave your device. No registration, no ads, no usage limits.

> 📌 **About this repo**: this is a **demo repository** containing architecture notes and a small set of representative sample files for technical showcase and search discovery. The **full production source is kept in a private repository**. To use all 155 tools, visit the live site.

## Why Yiyu Toolbox

- **100% browser-based & privacy-friendly**: all computation happens client-side; files are never uploaded to any server.
- **Free & no signup**: every tool is free, with no registration, no ads, and no usage limits.
- **Instant & offline-ready**: open the web app and go; install the PWA to your desktop and revisit pages offline.
- **155 tools in 15 categories**: image, text, developer, crypto, charts, PDF, office, date, health, fun, finance, knowledge base and more.
- **Chinese-language tools**: pinyin conversion, calligraphy practice sheets, idiom (成语) lookup, Chinese radicals, dynasties and more.

## Categories (with real tool examples)

| Category | Count | Example tools |
|----------|-------|---------------|
| Developer | 25 | JSON formatter, YAML/JSON converter, Base64 encode/decode, timestamp, QR code, regex tester, Markdown editor |
| Image | 25 | Image compressor, watermark, format converter, image to Base64, GIF maker/splitter, QR beautifier |
| Text | 24 | Character count, dedupe, pinyin converter, Unicode converter, word frequency, Morse code |
| Charts | 10 | Bar, line, pie, radar, scatter, funnel, rose chart |
| Office | 13 | Pomodoro, barcode generator, QR decoder, online drawing, color palette generator |
| PDF | 11 | Image to PDF, PDF merge/split, watermark, page numbers, PDF to image, crop |
| Knowledge | 15 | Periodic table, idiom lookup, Chinese radicals, dynasties, world capitals, postal codes |
| Number | 8 | Chinese numerals, RMB uppercase, Roman numerals, number to words |
| Crypto | 5 | MD5, SHA1, SHA256, SHA512, UTF8 |
| Date | 5 | Date calculator, perpetual calendar, countdown, world clock, shelf-life |
| Finance | 3 | Mortgage, social insurance, investment return calculators |
| Fun | 5 | Random picker, lucky draw, LED banner, kinship calculator, desk pet |
| Health | 2 | BMI calculator, blood-type inheritance |
| Utility | 2 | Unit converter, online calculator |
| 3D Model | 2 | 3D model viewer, 3D model format converter |

## Tech Stack

Nuxt 3 (SSR) · Vue 3 · TypeScript · Tailwind CSS 3 · Pure front-end · PWA (Manifest + Service Worker)

## What's in this repo

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the design, and `demo/` for readable sample code (Nuxt config, one Vue tool component, tool-catalog data structure, PWA manifest). The `demo/` folder is **sample code for reading**, not a runnable copy of the full site.

## License

MIT — applies to the demo code and documentation contained in this repository only; it does not cover the unpublished full production source. Star the repo if you find it useful ⭐

**Live site**: <https://toolbox.moongligth.site>
