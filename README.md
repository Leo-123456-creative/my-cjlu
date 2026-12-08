# 我的大学（中国计量大学 / CJLU）

非官方校情展示与校园导览网站。本站为学生/校友制作，不代表中国计量大学官方立场。

> ## ⚠ 先读 docs/PROJECT_CONSTITUTION.md
>
> 在动手改任何文件之前，请先完整阅读 [docs/PROJECT_CONSTITUTION.md](docs/PROJECT_CONSTITUTION.md)。
> 该文件定义了技术栈、页面复用、样式、事实与版权纪律，以及每次任务的交付格式，全站开发必须遵守。

## 项目简介

本项目是一个纯静态多页网站，用于展示中国计量大学（CJLU）的校情与校园导览信息。技术栈为原生 HTML + CSS + ES Module JavaScript，不引入框架、后端、数据库、登录或构建工具。所有数据集中在 `assets/js/data.js`，所有页面通过 `assets/js/components.js` 注入公共导航与页脚。

学校信息以 https://www.cjlu.edu.cn 与 https://zs.cjlu.edu.cn 为准；文档中未核实的内容一律标注 TODO(待核)，禁止编造。

## 目录说明

```
my-cjlu/
├── index.html                  首页（当前为空文件）
├── pages/                      子页面目录
├── assets/
│   ├── css/
│   │   ├── tokens.css          设计令牌（颜色/字号/间距/圆角/阴影等 CSS 变量）
│   │   ├── base.css            基础样式
│   │   ├── components.css      公共组件样式
│   │   └── utilities.css       工具类样式
│   ├── js/
│   │   ├── data.js             集中数据（export const 导出）
│   │   ├── components.js       公共组件（header/nav/breadcrumb/footer 注入）
│   │   ├── app.js              页面逻辑
│   │   └── search.js           搜索功能
│   └── img/                    自绘 SVG 与带明确来源的占位图
├── docs/
│   ├── PROJECT_CONSTITUTION.md 项目宪法（先读）
│   ├── PRD.md                  产品需求文档
│   ├── SITE_MAP.md             站点地图
│   ├── DESIGN.md               设计说明
│   ├── CONTENT.md              内容资料库（事实卡/待核/素材/文案草稿）
│   ├── ACCEPTANCE.md           验收标准
│   ├── CHANGELOG.md            变更日志
└── README.md                   本文件
```

## 本地预览

在项目根目录 `D:\web\my-cjlu` 下执行：

```bash
python -m http.server 8080
```

然后浏览器访问：http://localhost:8080/

> 说明：项目宪法禁止用 `fetch` 读取本地 JSON，数据集中在 `assets/js/data.js` 以 ES Module 方式导出，因此通过本地 HTTP 服务预览即可，无需任何构建步骤。
