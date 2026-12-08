# 站点地图与信息架构 · 我的大学（中国计量大学 / CJLU）

> 本文件定义站点结构、导航、跳转、URL 与外链规范。
> 页面集合以 `docs/PRD.md` 第三部分为准，共 15 个页面，两者必须完全一致。

## 事实标注约定

与 PRD 一致：`docs/CONTENT.md` 的"已核实事实卡"当前为空。本文件涉及的页面名称属于站点结构（用户草拟清单给定），可直接采用；但任何校名官方表述、年份、数字、景观名等事实取值仍需以事实卡为准，未登记项标 `TODO(待核)`。外链域名仅收录宪法明确列出的官方域名，其余待核项见 `docs/OPEN_QUESTIONS.md`。

---

## 一、树状站点地图

```
index.html（首页）
│
├── pages/about.html（认识量大）
│   └── 关联：culture.html
├── pages/culture.html（计量文化）
│   └── 关联：about.html
│
├── pages/colleges.html（学院与专业）
│   └── 关联：admissions.html
├── pages/admissions.html（招生与报考）
│   └── 外链：zs.cjlu.edu.cn
│
├── pages/research.html（科研与平台）
│
├── pages/campus.html（校园导览）
│   └── 关联：life.html
├── pages/life.html（校园生活）
│   └── 关联：calendar.html
├── pages/calendar.html（校历与日历）
│
├── pages/news.html（新闻动态）
│   └── pages/news-detail.html（新闻详情，模板页）
├── pages/services.html（服务大厅）
│   └── 外链：cjlu.edu.cn、zs.cjlu.edu.cn
├── pages/contact.html（关于本站）
│
├── pages/search.html（全站搜索，独立入口，不进主导航）
└── 404.html（错误页，独立入口，不进主导航）
```

层级说明：站点为两层结构（首页 + 一级栏目页），`news-detail.html` 为新闻栏目下的模板页，在导航中不算独立栏目。`search.html` 与 `404.html` 为功能页，不进入主导航与页脚栏目分组。

### 主导航（6 项以内）

| 序号 | 导航项 | 目标页面 | 下拉/子项 |
| --- | --- | --- | --- |
| 1 | 认识量大 | `pages/about.html` | `pages/culture.html` |
| 2 | 计量文化 | `pages/culture.html` | — |
| 3 | 学院与专业 | `pages/colleges.html` | `pages/admissions.html` |
| 4 | 科研与平台 | `pages/research.html` | — |
| 5 | 校园生活 | `pages/campus.html` | `pages/life.html`、`pages/calendar.html` |
| 6 | 资讯服务 | `pages/news.html` | `pages/services.html`、`pages/contact.html` |

补充说明：

- 首页入口通过站点 Logo 与面包屑"首页"节点进入，不占主导航项。
- 全站搜索入口以搜索图标形式置于 header 右侧，指向 `pages/search.html`，不占主导航项。
- 主导航由 `components.js` 统一注入，禁止在单个 HTML 中重复书写。

### 页脚导航分组

| 分组 | 链接 |
| --- | --- |
| 学校概况 | 认识量大（`about.html`）、计量文化（`culture.html`） |
| 教学与科研 | 学院与专业（`colleges.html`）、招生与报考（`admissions.html`）、科研与平台（`research.html`） |
| 校园生活 | 校园导览（`campus.html`）、校园生活（`life.html`）、校历与日历（`calendar.html`） |
| 资讯与服务 | 新闻动态（`news.html`）、服务大厅（`services.html`）、全站搜索（`search.html`）、关于本站（`contact.html`） |
| 官方站点 | 学校官网（外链）、招生网（外链），均按外链规范标注"跳转官方站点" |
| 声明 | 宪法第 1 条非官方声明（固定展示，逐字一致） |

---

## 二、页面跳转关系与面包屑规则

### 跳转关系

| 起点 | 主要出向 |
| --- | --- |
| `index.html` | 主导航 6 项、六宫格快捷入口（六项分别指向六个栏目页）、新闻卡片、搜索入口 |
| `pages/about.html` | 首页、计量文化、页脚全部分组 |
| `pages/culture.html` | 首页、认识量大、计量器物图鉴内部锚点 |
| `pages/colleges.html` | 首页、招生与报考、学院卡片内部锚点 |
| `pages/admissions.html` | 首页、学院与专业、招生网外链 |
| `pages/research.html` | 首页、平台条目内部锚点 |
| `pages/campus.html` | 首页、校园生活、SVG 热点对应地标锚点 |
| `pages/life.html` | 首页、校园导览、校历与日历 |
| `pages/calendar.html` | 首页、校园生活 |
| `pages/news.html` | 首页、`news-detail.html?id=...`、分类与分页链接 |
| `pages/news-detail.html` | 新闻动态（返回）、相关推荐（站内 `news-detail.html?id=...`） |
| `pages/services.html` | 首页、外链分组、办事指引占位 |
| `pages/search.html` | 首页、结果项对应页面、无结果态返回入口 |
| `pages/contact.html` | 首页、反馈入口（`TODO(待核)`，不实际采集） |
| `404.html` | 首页 |

规则：任何内部跳转使用相对路径；`news-detail.html` 的唯一参数名为 `id`，值来自 `data.js` 条目标识；外链一律遵守第四部分规范。

### 面包屑规则

面包屑由 `components.js` 统一注入，页面不自行书写。

| 页面类型 | 面包屑路径 |
| --- | --- |
| 首页 `index.html` | 不显示面包屑 |
| 一级栏目页（除新闻详情外全部 13 个栏目/功能页） | 首页 › 当前页面名 |
| 模板页 `news-detail.html` | 首页 › 新闻动态 › 新闻详情 |
| `404.html` | 不显示面包屑 |

补充规则：

- "首页"节点始终链接 `index.html`；当前页节点为纯文本、不可点击。
- 面包屑中的页面名取本文件第五部分 `<title>` 前缀的短名称，不含站点后缀。
- 面包屑容器在移动端允许换行或省略中间层级，但"首页"节点必须保留。

---

## 三、URL 命名规范与页面元信息规则

### URL 命名规范

- 全部小写字母，单词间用连字符 `-` 连接，不含下划线、空格与中文。
- 一级栏目页统一放在 `pages/` 目录下；首页与 404 页位于站点根目录。
- 文件名使用页面英文短名，不使用拼音或中文。
- 模板页使用 `-detail` 后缀表达层级（如 `news-detail.html`）。
- 禁止在 URL 中携带可识别个人信息的参数；唯一允许的业务参数为新闻详情的 `id`。

现有 15 个页面文件名均符合本规范，无需变更：

| 页面 | 文件 | 是否符合 |
| --- | --- | --- |
| 首页 | `index.html` | 是 |
| 认识量大 | `pages/about.html` | 是 |
| 计量文化 | `pages/culture.html` | 是 |
| 学院与专业 | `pages/colleges.html` | 是 |
| 招生与报考 | `pages/admissions.html` | 是 |
| 科研与平台 | `pages/research.html` | 是 |
| 校园导览 | `pages/campus.html` | 是 |
| 校园生活 | `pages/life.html` | 是 |
| 新闻动态 | `pages/news.html` | 是 |
| 新闻详情 | `pages/news-detail.html` | 是 |
| 校历与日历 | `pages/calendar.html` | 是 |
| 服务大厅 | `pages/services.html` | 是 |
| 全站搜索 | `pages/search.html` | 是 |
| 关于本站 | `pages/contact.html` | 是 |
| 404 | `404.html` | 是 |

### `<title>` 拟定规则

统一格式：`{页面短名} · 我的大学（中国计量大学）`

- 首页例外：`我的大学 · 中国计量大学（非官方校情展示与导览）`
- 404 页：`页面未找到 · 我的大学（中国计量大学）`
- 页面短名取本文件第一部分页面清单的栏目名（不加"本站"等前缀）。
- `<title>` 中不出现未经核实的事实数字与专名；需要时写 `TODO(待核)` 或省略。

### meta description 拟定规则

- 每条 description 长度控制在 60–120 字之间。
- 结构为"栏目定位说明 + 本站非官方属性提示"，末尾统一带"本站为非官方展示站点，信息以学校官网与招生网为准"要点。
- 不得包含未经核实的事实数字、年份、学院数、景观名。
- 每页 description 唯一，不复制其他页面文案。
- 新闻详情页的 description 由 `data.js` 条目摘要生成，但需保留非官方提示；演示条目须带"演示数据"字样。

---

## 四、全站外链白名单

### 白名单

仅允许以下宪法明确列出的官方域名及其 `www` 子域：

| 域名 | 用途 | 示例 |
| --- | --- | --- |
| `cjlu.edu.cn` | 学校官方网站 | `https://www.cjlu.edu.cn` |
| `zs.cjlu.edu.cn` | 学校招生网 | `https://zs.cjlu.edu.cn` |

规则：

- 仅允许 `https://` 协议；白名单之外的域名一律不接入。
- 服务大厅中提到的图书馆、邮箱等官方子域具体地址尚未登记，一律标 `TODO(待核)`，核实并写入白名单后方可接入，见 `docs/OPEN_QUESTIONS.md`。
- 禁止使用学校官网或公众号的图片、校徽、字体文件作为站点素材（宪法第 6 条）。

### 外链标记规范（全站统一）

每个外链必须同时满足：

- `target="_blank"`
- `rel="noopener noreferrer"`
- 链接文字或紧邻位置带"跳转官方站点"可见提示（对读屏可感知）
- 使用内联 SVG 图标表示外链，禁止使用 emoji 作为功能图标

示例结构（示意，非页面代码）：

```text
<a href="https://zs.cjlu.edu.cn" target="_blank" rel="noopener noreferrer">
  招生网（跳转官方站点）
</a>
```

外链与内链区分：内链使用相对路径且不加 `target` / `rel`；外链使用绝对 HTTPS 地址并严格套用上述规范。
