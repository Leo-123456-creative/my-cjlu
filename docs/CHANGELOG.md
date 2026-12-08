# 变更日志

## 2026-12-08 · 初始化

- 新建目录：pages/、assets/css/、assets/js/、assets/img/、docs/
- 新建空文件：index.html、assets/css/{tokens,base,components,utilities}.css、assets/js/{data,components,app,search}.js、docs/{PRD,SITE_MAP,DESIGN,ACCEPTANCE}.md
- 新建文档：docs/PROJECT_CONSTITUTION.md、README.md、docs/CONTENT.md、docs/CHANGELOG.md
- 说明：本步仅建立目录与基础文档，未写任何页面代码。

## 2026-12-08 · 文档阶段：三份产品文档

- 新增 `docs/PRD.md`：目标用户与场景、目标与非目标、15 页逐页五要素、功能分级 P0/P1/P2、验收口径六项。
- 新增 `docs/SITE_MAP.md`：树状站点地图、主导航 6 项、页脚分组、跳转与面包屑规则、URL/title/meta 规范、外链白名单与标记规范。
- 新增 `docs/OPEN_QUESTIONS.md`：按"影响上线 / 可后续补"汇总未确认事项，不代为决定。
- 说明：本步只产出文档，未写任何 html/css/js 页面代码；用户草拟清单中的事实数字与专名按宪法第 5 条标注 `TODO(待核)`。

## 2026-12-08 · 内容：填入已核实事实卡

- 修改 `docs/CONTENT.md`：按现有表头填入 17 行事实（校名、办学特色、校训、办学理念、一训三风、历史沿革、规模、学位点、学科亮点、ESI、科研平台、校区地址、官方入口、学院名录、文化地标、计量文化符号、博物馆理念），核实日期统一 2026-12-08，来源照抄给定值。
- ESI 前 1% 一行按用户指令不写确定数量，内容写"多个学科进入 ESI 全球前 1%；具体数量 TODO(待核，以官网最新公告为准)"，备注记录 5/8 口径冲突；同时在"待核清单"登记 1 行。
- 说明：本步仅改 `docs/CONTENT.md` 与 `docs/CHANGELOG.md`，未改 PRD / SITE_MAP / OPEN_QUESTIONS，未写页面代码。

## 2026-12-08 · 数据层：创建 data.js

- 新增 `assets/js/data.js`：ES Module，全部 `export const`，无依赖，中文注释；导出 SITE、SPIRIT、STATS(6)、TIMELINE(6)、COLLEGES(19)、LANDMARKS(13)、CULTURE_ITEMS(8)、NEWS(6)。
- 事实性内容逐字取自 `docs/CONTENT.md` 已核实事实卡；事实卡没有的字段用占位文案；COLLEGES.cluster 为编辑分类，文件顶部已注明非官方口径、待确认。
- 修改 `docs/CONTENT.md`：引言更新为实际表述；待核清单追加"学院集群分类"一行。
- 说明：本步未写 HTML/CSS，未改 components.js / app.js。

## 2026-12-08 · 设计令牌与组件规范

- 新增 `assets/css/tokens.css`：计量蓝 + 标准金浅色令牌、暗色覆盖、字号阶梯（含 clamp）、4px 基准间距、容器/圆角/阴影/层级/动效、断点注释。
- 新增 `assets/css/base.css`：reset、全局排版、focus-visible、reduced-motion、跳转链接、打印样式、暗色基础；所有样式值走 tokens 变量。
- 新增 `docs/DESIGN.md`：色板与实测对比度表、11 个组件的状态矩阵、图标规范、栅格与留白规则。
- 新增 `assets/img/ruler-mark.svg`、`assets/img/sundial.svg`、`assets/img/balance.svg`：自绘，仅用 currentColor，viewBox 自适应。
- 说明：本步未写任何页面 HTML，未实现组件 JS；页脚深底实测 `--color-accent` 仅 2.93:1，已在 DESIGN.md 标注禁用。

## 2026-12-08 · 公共组件与首页骨架

- 新增 `assets/js/components.js`：导出 renderHeader / renderBreadcrumb / renderFooter / renderCard / renderSectionTitle / renderStatCard / renderEmptyState，统一返回 HTML 字符串；外链统一 rel/target 与"跳转官方站点"提示。
- 新增 `assets/css/components.css`：组件状态与 640/768/1024 三档响应式、移动端抽屉、暗色模式。
- 新增 `assets/css/utilities.css`：仅必要间距/排版/显隐工具类。
- 新增 `assets/js/app.js`：initPage 与 mount；暗色模式 localStorage + prefers-color-scheme；回到顶部、年份、外链提示。
- 新增 `index.html`：语义骨架，五个 section 仅占位，未实现首页完整内容。
- 导航修正：认识量大下拉改为 about.html 页内锚点（#overview / #timeline / #spirit），计量文化保持独立指向 culture.html。
- 说明：本步未写子页面，未改 data.js / tokens.css / base.css。

## 2026-12-08 · 首页实现

- 修改 `index.html`：接入 home.css / home.js；按 1–7 顺序重排语义 section 并加 aria-label；新增官方跳转区容器；hero section 补 `hero` 类以启用溢出裁剪与背景。
- 新增 `assets/css/home.css`：度量母题首页样式，含 640/768/1024 响应式、reduced-motion 降级与键盘焦点环。
- 新增 `assets/js/home.js`：渲染 Hero（校训取自 SPIRIT.motto）、4 张 STATS 卡（待核角标）、六宫格、文化横条、3 张演示新闻、13 张内联自绘 SVG 地标卡、官方跳转区；游标随滚动进度移动，减少动效时静止。
- 修改 `assets/js/components.js`：仅 renderFooter 版权行改为「© 2026 我的大学 · 学生作品（非官方）」。
- 说明：本步未写子页面，pages/ 仍为空，页内跳转目标待后续任务创建；地标缩略图用内联 SVG，未引用 data.js 中尚未生成的图片文件名；Edge 无头实测 375/768/1440 均无横向溢出，外部网络请求为 0。

## 2026-12-08 · 校园风光带改用自摄照片

- 修改 `assets/js/home.js`（仅风光带渲染部分）：按地标名称匹配 3 张本站自摄照片（日月湖 / 逸夫图书馆 / 逸夫计量博物馆），其余 10 个地标保留自绘 SVG；照片 `img` 带描述性 alt、`loading="lazy"`、`decoding="async"`；标题旁加「照片由本站作者自摄」。
- 修改 `assets/css/home.css`（仅风光带样式）：照片与 SVG 统一 16:9 画框，照片 `object-fit: cover` 居中裁切，卡片等高不变形。
- 修改 `docs/CONTENT.md`：仅在「待授权素材清单」登记 4 张自摄照片，来源「本人自摄」、授权状态「已授权本站使用」；autumn-road.jpg 标注为备用、本步未使用。
- 说明：未动其他 section 与已验收文件的其他部分；未引用 assets/img 中不存在的文件名。

## 2026-12-08 · 修复首页主按钮文字不可见

- 修改 `assets/css/home.css`：把 `.hero-actions .btn` 选择器收窄为 `.hero-actions .btn-secondary`。原选择器优先级高于 `.btn-primary`，把金色实心按钮的文字色覆盖成了同色，导致「认识量大」四个字不可见。
- 说明：仅改一行选择器，不影响描边按钮与其余配色；对比度规则不变。

## 2026-12-08 · 新增认识量大 / 计量文化 / 学院与专业三个页面

- 新增 `pages/about.html`、`assets/js/about.js`、`assets/css/about.css`：学校总览（自摄照片 figure、校区地址 dl、details 来源说明）、六节点时间轴（title 与 desc 相同只渲染一份、time 标签、窄屏转横向滚动）、一训三风四卡、办学理念三卡、STATS 数字卡（ESI 灰化）、校长致辞 TODO(待核，需授权) 占位。
- 新增 `pages/culture.html`、`assets/js/culture.js`、`assets/css/culture.css`：计量命名主张与官方来源外链、逸夫计量博物馆介绍配自摄照片、8 项计量器物自绘 SVG 图鉴、计量命名路楼 table、校园导览引导。
- 新增 `pages/colleges.html`、`assets/js/colleges.js`、`assets/css/colleges.css`：19 张学院卡片、按 cluster 筛选 + 名称搜索 + 结果计数 + 空状态、编辑归类非官方声明、两大特色集群说明、学位点 table 与 ESI TODO(待核) 说明区。
- 三页统一复用 `initPage({activeKey, breadcrumb})` 注入 header / footer / 面包屑，页面只写 main 内容与页面级脚本；title / meta description / canonical 占位 / OG 按 SITE_MAP 规则；样式全部引用 tokens 变量，无写死色值、无 emoji 图标。
- 说明：未改公共组件、tokens.css、components.css、base.css、index.html、data.js 及任何已验收文件。事实卡里有但 data.js 未收录的条目（办学特色、博物馆细节、学位点、命名路楼、集群表述）在页面脚本顶部集中声明并逐字摘录，保留事实卡的 ASCII 直引号，不在 HTML 中硬编码事实数字。

## 2026-12-08 · 补充环宇楼、嘉量大会堂实景照片

- 新增 `assets/img/huanyu-building.jpg`（环宇楼）、`assets/img/jialiang-hall.jpg`（嘉量大会堂），均为本站作者自摄，已压缩至长边 1600。
- 修改 `assets/js/home.js`：`LANDMARK_PHOTOS` 增加「环宇楼」「嘉量大会堂」两项映射，首页风光带现有 5 个地标使用实景照片，其余 8 个仍用自绘 SVG 占位。
- 待办：`docs/CONTENT.md` 的「待授权素材清单」需在 S6-B 批次补齐这两张照片的登记。

## 2026-12-08 · 新增招生与报考 / 科研与平台 / 校园导览三个页面

- 新增 `pages/admissions.html`、`assets/js/admissions.js`、`assets/css/admissions.css`：逐字展示非官方招生提示条、招生网大 CTA 外链、六条流程性 details/summary FAQ、三块 TODO(待核) 带招生网跳转、专业查询入口跳 colleges.html；不发布任何分数、政策结论或选考要求。
- 新增 `pages/research.html`、`assets/js/research.js`、`assets/css/research.css`：三张重点卡逐字取自事实卡「科研平台」行并各带官方来源链接、来源口径 table、代表性成果 TODO(待核，需官方稿源)、大仪器/大质量交叉链接 colleges.html；未编造奖项、经费与论文数。
- 新增 `pages/campus.html`、`assets/js/campus.js`、`assets/css/campus.css`：自绘 SVG 校园示意图（东西区抽象分区、日月湖居中、图面标注「示意图 · 非官方地图」）、13 个可点击可聚焦热点、侧栏地标卡（zone 为待核显示「分区待核」）、6 张自摄照片（5 张按地标匹配 + autumn-road.jpg 校园秋景）、半日游/一日游 renderCard 风格示意路线。
- 修改 `docs/CONTENT.md`：仅在「待授权素材清单」补登记 `huanyu-building.jpg` 与 `jialiang-hall.jpg`，来源「本人自摄」、授权状态「已授权本站使用」。
- 三页统一复用 `initPage({activeKey, breadcrumb})` 注入 header / footer / 面包屑，页面只写 main 内容与页面级脚本；面包屑按 SITE_MAP 为「首页 › 当前页」；title / meta description / canonical 占位 / OG 按规则填写；样式全部引用 tokens 变量，无写死色值、无 emoji 图标。
- 说明：未改公共组件、tokens.css、components.css、base.css、index.html、data.js 及 S6-A 已验收页面；页面级外链在脚本中自行写全 `rel` / `target` 与「跳转官方站点」提示（initPage 的外链扫描先于页面内容渲染）。

## 2026-12-08 · 补齐剩余八个页面（S6-C）

- 新增 `pages/life.html`、`assets/js/life.js`、`assets/css/life.css`：七个学生视角板块（图书馆 / 思量书院 / 宿舍 / 食堂 / 社团 / 体育馆 / 日月湖四季）；地点名称按 id 取自 LANDMARKS，开放时间、食堂名称、宿舍配置等一律 TODO(待核)；`autumn-road.jpg` 作为校园秋景，alt 含「本站作者自摄」；刻度装饰为页面内联自绘 SVG。
- 新增 `pages/news.html`、`assets/js/news.js`、`assets/css/news.css`：NEWS 分类筛选 + 关键词过滤 + 每页 4 条分页 + 空状态；每张卡片保留「演示数据」标签；列表顶部固定「以下为站点演示数据，非学校官方新闻」。
- 新增 `pages/news-detail.html`、`assets/js/news-detail.js`、`assets/css/news-detail.css`：按 URL 参数 `id` 从 NEWS 取条目渲染；id 不存在时友好空态与返回列表链接；保留演示标识；相关推荐取其余前两条；正文未收录标 TODO(待核)。
- 新增 `pages/calendar.html`、`assets/js/calendar.js`、`assets/css/calendar.css`：学期四阶段示意时间轴与三张日程卡，顶部固定「示意内容，非官方校历，请以学校通知为准」；全页不写具体真实日期。
- 新增 `pages/services.html`、`assets/js/services.js`、`assets/css/services.css`：官方站点 / 学习资源 / 生活服务 / 办事指引四组；外链仅用 SITE 白名单地址且由 renderCard 补外链属性与提示；办事指引与官方子域 TODO(待核)。
- 新增 `pages/search.html`、`assets/js/search-page.js`、`assets/css/search.css`：只建检索容器与空状态，确保导航搜索入口可打开；按钮不提交，检索逻辑留下一步；原空占位 `assets/js/search.js` 未改动。
- 新增 `pages/contact.html`、`assets/js/contact.js`、`assets/css/contact.css`：建站说明、SITE.disclaimer 逐字免责声明、CONTENT.md 官方来源与六张自摄照片致谢、SITE.email 占位反馈入口、素材授权 details。
- 新增根目录 `404.html`、`assets/js/404.js`、`assets/css/404.css`：计量主题「此处超出量程」+ 自绘仪表 SVG + 返回首页与站内搜索入口；按 SITE_MAP 不显示面包屑。
- 八页统一复用 `initPage({activeKey, breadcrumb})` 注入 header / footer / 面包屑，页面只写 main 内容与页面级脚本；单一 H1；title / meta description / canonical 占位 / OG 按 SITE_MAP 规则；样式全部引用 tokens 变量，无写死色值、无 emoji 图标。
- 说明：未改公共组件、tokens.css、base.css、components.css、utilities.css、data.js、index.html 及 S6-A / S6-B 已验收页面；本批只新增上述页面级文件并修改本日志。

## 2026-12-08 · 功能逻辑：全站搜索、URL 状态与交互增强

- 修改 `assets/js/search.js`：实现 `buildSearchIndex()` 与 `search(query)`。索引覆盖 15 个页面元信息及 data.js 的 COLLEGES / LANDMARKS / CULTURE_ITEMS / NEWS / TIMELINE；支持中文连续匹配、大小写不敏感、多关键词 AND；按标题 3 > 标签 2 > 摘要 1 计分排序；返回 `{title, url, type, snippet, highlight}`，其中 snippet/highlight 均为先 HTML 转义再包 `<mark>` 的安全片段。
- 修改 `assets/js/search-page.js`：按 URL 参数 `q` 自动检索；渲染结果计数、检索词回显、结果列表与无结果空态；输入即时预览走事件委托；前进 / 后退重新检索。
- 修改 `assets/js/components.js`、`assets/css/components.css`：仅改搜索入口——头部改为带关键词输入框的 GET 表单（回车跳 `search.html?q=xxx`），补搜索框必要样式，未改其他组件渲染函数签名与视觉设计。
- 修改 `assets/js/app.js`：新增 `getQueryParams` / `setQueryParams` / `onQueryChange` / `showToast`；回到顶部阈值改为滚动 > 600px 并尊重减少动效；动态补齐 img 与正文 SVG 的 `loading="lazy"` / `decoding="async"`；移动端菜单加焦点陷阱、Esc 关闭、遮罩点击关闭与 `aria-expanded` 同步；时间轴节点用 IntersectionObserver 入场并在完成后断开，减少动效时直接显示；官方外链追加复制按钮并以 `role="status"` Toast 提示。
- 修改 `assets/js/colleges.js`、`assets/js/news.js`、`assets/js/campus.js`：筛选 / 关键词 / 分页 / 地标热点从 URL 参数恢复；主动操作 `pushState`、初始化 `replaceState`，并监听 `popstate` 还原状态，刷新保持且浏览器后退可用。
- 说明：未改任何页面 HTML 结构、data.js、文案事实与已验收页面视觉；遮罩与 Toast 的少量样式在脚本中用 tokens 变量设置，不新增 CSS 规则。

## 2026-12-08 · S8 内容合规收口 + S9 质量验收

- 文案校对：首页 Hero 补「简称中量大（CJLU）」；about 页办学特色与校长致辞、culture 页学校简介与博物馆、colleges/admissions/research/life/calendar/services/contact/news-detail 全部渲染点统一走 formatPending；新增 renderPendingBadge 灰色「待核」角标（components.js + components.css，仅用令牌变量）；清除 life.js 的「最稳定」「最直观」等绝对化表述；清理 search.html / 404.js / culture.js 的「下一步接入」「后续任务提供」过期文案。
- 唯一/首家/首届/量化表述补来源角标：about 办学特色、culture 博物馆与唯一性主张、research 三张重点卡、各数字看板卡（stat-source 链接）均可点击跳官方站。
- SEO：15 页 title 统一为「栏目名 | 我的大学 · 中国计量大学」，og:title 同步，补 og:url（域名占位 TODO）、favicon.svg 引用与 Organization/WebSite JSON-LD（声明非官方）；新增 sitemap.xml、robots.txt，域名未定处均标 TODO(待核)。
- 素材：新增 assets/img/favicon.svg（刻度+方圆自绘）；docs/CONTENT.md 待授权素材清单补登 ruler-mark.svg / sundial.svg / balance.svg / favicon.svg。
- 合规：逐页核对页脚声明与 contact 免责声明；全站无个人信息收集表单；外链仅白名单官方域名且带 rel/target 与提示。
- 质量验收结果见 docs/ACCEPTANCE.md：链接、一致性、375/768/1024/1440 响应式、无障碍、性能、事实、代码、16 个 URL 状态码逐项记录。
- 说明：本步未改 docs/CONTENT.md 已核实事实卡内容、未改 data.js、未重写任何页面 HTML 主结构。


