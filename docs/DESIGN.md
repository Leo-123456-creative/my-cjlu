# 设计规范 · 度量（刻度 / 基准 / 方圆 / 权衡）

> 本文件定义视觉母题、色板与对比度自查、组件状态、图标规范、栅格与留白。
> 所有变量定义以 `assets/css/tokens.css` 为唯一来源；基础样式见 `assets/css/base.css`。

## 一、设计概念：度量

把"刻度、基准、方圆、权衡"作为全站视觉母题：

- **刻度**：细刻度线既作装饰，也作信息分隔（见 `ruler-mark.svg`）。
- **基准**：1px 网格线统一用于表格、卡片描边与区块分隔。
- **方圆**：圆形与方形对位使用，呼应日晷与日月湖。
- **权衡**：天平 / 铁权抽象图形用于文化栏目（见 `balance.svg`）。

主色系为**计量蓝**（深靛青，导航 / 标题 / 深色区块）与**标准金**（强调 / 刻度 / 数据高光），中性色为**量尺灰阶**（纸白 / 浅灰 / 墨灰）。

约束：禁止渐变滥用、禁止玻璃拟态堆砌、禁止 emoji 当图标（一律内联 SVG）。字体使用系统字体栈，中文优先"思源黑体 / 微软雅黑"，英文数字用等宽感字体展示数据，不加载外部字体文件。

---

## 二、色板与对比度自查

对比度按 WCAG 2.1 相对亮度公式实测（脚本计算，非估算）。正文与背景要求 ≥ 4.5:1；大字号 / 图形要求 ≥ 3:1。

### 浅色主题（默认）

| 变量 | 色值 | 用途 |
| --- | --- | --- |
| `--color-primary` | `#1E3A5F` | 计量蓝：导航、标题、链接 |
| `--color-primary-deep` | `#122440` | 深靛青：深色区块底、反白文字底 |
| `--color-accent` | `#8B6508` | 标准金（加深版）：刻度、数据高光、可点击文字 |
| `--color-accent-bright` | `#B8860B` | 标准金（亮版）：仅装饰线条与大字号 |
| `--color-bg` | `#FAFAF7` | 纸白：页面底色 |
| `--color-surface` | `#FFFFFF` | 卡片与浮层表面 |
| `--color-text` | `#1A1F26` | 墨灰：正文 |
| `--color-text-muted` | `#5A6472` | 次级文字 |
| `--color-border` | `#D8DEE6` | 1px 基准网格线 |
| `--color-success` | `#1B7A5A` | 成功态 |
| `--color-warning` | `#A8620A` | 警示态、待核标记 |

实测对比度（浅色）：

| 前景 / 背景 | 对比度 | 判定 |
| --- | --- | --- |
| `--color-text` / `--color-bg` | **15.84:1** | 正文合格 |
| `--color-text` / `--color-surface` | **16.56:1** | 正文合格 |
| `--color-text-muted` / `--color-bg` | **5.74:1** | 正文合格 |
| `--color-text-muted` / `--color-surface` | **6.00:1** | 正文合格 |
| `--color-primary` / `--color-bg` | **11.00:1** | 正文合格 |
| `--color-primary` / `--color-surface` | **11.50:1** | 正文合格 |
| `--color-accent` / `--color-bg` | **5.07:1** | 正文合格 |
| `--color-accent` / `--color-surface` | **5.30:1** | 正文合格 |
| `--color-success` / `--color-bg` | **5.05:1** | 正文合格 |
| `--color-warning` / `--color-bg` | **4.55:1** | 正文合格（临界，勿再调浅） |
| 白色 / `--color-primary` | **11.50:1** | 反白文字合格 |
| 白色 / `--color-primary-deep` | **15.53:1** | 反白文字合格 |
| 白色 / `--color-accent` | **5.30:1** | 反白文字合格 |
| 白色 / `--color-success` | **5.28:1** | 反白文字合格 |
| 白色 / `--color-warning` | **4.75:1** | 反白文字合格 |
| `--color-accent-bright` / `--color-bg` | **3.11:1** | 仅大字号 / 图形，禁作正文 |
| `--color-accent` / `--color-primary-deep` | **2.93:1** | 页脚深底不达标，禁作页脚文字 |
| `--color-accent-bright` / `--color-primary-deep` | **4.77:1** | 页脚链接 hover 合格 |
| `--color-border` / `--color-bg` | **1.29:1** | 非文本，仅描边 |

说明：标准金原值 `#B8860B` 在纸白底上仅 3.11:1，不达正文线；因此可点击 / 文字用加深版 `--color-accent`（5.07:1），亮版 `--color-accent-bright` 只用于刻度线、分隔与大号数字。

### 暗色主题（`html[data-theme="dark"]`）

| 前景 / 背景 | 对比度 | 判定 |
| --- | --- | --- |
| `--color-text` / `--color-bg` | **15.19:1** | 正文合格 |
| `--color-text` / `--color-surface` | **13.37:1** | 正文合格 |
| `--color-text-muted` / `--color-bg` | **8.49:1** | 正文合格 |
| `--color-text-muted` / `--color-surface` | **7.48:1** | 正文合格 |
| `--color-primary` / `--color-bg` | **8.32:1** | 正文合格 |
| `--color-primary` / `--color-surface` | **7.33:1** | 正文合格 |
| `--color-accent` / `--color-bg` | **9.88:1** | 正文合格 |
| `--color-success` / `--color-bg` | **9.31:1** | 正文合格 |
| `--color-warning` / `--color-bg` | **8.75:1** | 正文合格 |
| 白色 / `--color-primary-deep` | **17.50:1** | 反白文字合格 |
| `--color-border` / `--color-bg` | **1.61:1** | 非文本，仅描边 |

暗色覆盖值：`primary #8AB4E8`、`primary-deep #0D1A2B`、`accent #E3BC5A`、`bg #101821`、`surface #182430`、`text #E8EDF3`、`text-muted #A8B4C2`、`border #2E3D4E`、`success #5CCFA6`、`warning #EAA94B`。

---

## 三、组件清单与状态

状态定义：`default` 默认、`hover` 悬停、`focus` 键盘焦点、`active` 按下 / 当前、`disabled` 禁用、`loading` 加载中、`empty` 空数据。不适用者标注"不适用"。状态样式只能引用 tokens 变量。

### 1. 按钮（btn）

- default：`--color-primary` 底 + 白字，`--radius-md`，`--space-2/--space-4` 内边距。
- hover：底色切 `--color-primary-deep`。
- focus：焦点环 `--focus-width` 实线 `--color-accent`。
- active：底色保持 `--color-primary-deep`，`--shadow-sm` 内收。
- disabled：`--color-text-muted` 文字 + `--color-border` 描边，指针禁用。
- loading：文字替换为内联 SVG 旋转指示，禁用点击，保留宽度防跳动。
- empty：不适用。

### 2. 卡片（card）

- default：`--color-surface` 底 + `--color-border` 1px + `--radius-lg`。
- hover：`--shadow-md`，边框过渡 `--duration-fast`。
- focus：可点击卡片才显示焦点环。
- active：可点击卡片边框切 `--color-accent`。
- disabled：不适用。
- loading：骨架块用 `--color-border` 纯色块，禁止闪动渐变。
- empty：卡片内显示空状态组件。

### 3. 标签（tag）

- default：`--color-surface` 底 + `--color-border` 描边 + `--radius-full`。
- hover：边框切 `--color-accent`。
- focus：作为筛选项时显示焦点环。
- active：选中态 `--color-primary` 底 + 白字。
- disabled：文字 `--color-text-muted`。
- loading / empty：不适用。

### 4. 面包屑（breadcrumb）

- default：`--color-text-muted` 文字，节点间用 `/` 或内联 SVG 分隔。
- hover：链接切 `--color-primary`，非链接层不响应。
- focus：链接节点显示焦点环。
- active：当前页节点为 `--color-text` 纯文本，不可点击。
- disabled：不适用。
- loading / empty：不适用（首页与 404 不显示面包屑，直接不渲染）。

### 5. 导航（nav）

- default：`--color-primary` 文字，1px `--color-border` 底分隔。
- hover：文字切 `--color-accent`，下方 1px 基准线。
- focus：焦点环。
- active：当前栏目文字 `--color-primary-deep` + 2px 金色下划线。
- disabled：不适用。
- loading / empty：不适用（窄屏折叠菜单可访问性由 components.js 保证，本步不实现）。

### 6. 时间轴（timeline）

- default：`--color-border` 竖线 + `--color-accent` 节点圆点。
- hover：节点放大 1.1 倍（`--duration-fast`）。
- focus：可点击节点显示焦点环。
- active：当前节点实心 `--color-accent`，年份用等宽字体。
- disabled / loading：不适用。
- empty：显示"时间轴数据待补充"占位。

### 7. 数据卡（stat）

- default：`--color-surface` 底，数值用 `--font-mono` + `--fs-2xl`，标签 `--color-text-muted`。
- hover：数值切 `--color-accent-bright`（大字号，3.11:1 可用）。
- focus：数据卡非交互时不显示焦点环。
- active：不适用。
- disabled：不适用。
- loading：数值位显示 `--color-border` 色块。
- empty：数值写 `TODO(待核)`，来源写入 note。

### 8. 热点（hotspot）

- default：`--color-accent` 描边圆点，`--color-surface` 填充。
- hover：外圈增加 1px 基准环。
- focus：焦点环，键盘可激活。
- active：实心 `--color-accent`。
- disabled：地标介绍未补充时仍可点击，仅内容显示占位。
- loading：不适用。
- empty：弹出层显示"介绍待补充"。

### 9. 搜索框（search）

- default：`--color-surface` 底 + `--color-border` 描边 + `--radius-md`。
- hover：边框切 `--color-text-muted`。
- focus：焦点环，边框切 `--color-accent`。
- active：输入框持续聚焦态。
- disabled：不适用。
- loading：搜索图标切换为旋转指示（`--duration-normal`）。
- empty：无结果态显示"未找到匹配内容"与返回入口。

### 10. 空状态（empty-state）

- default：居中 `--color-text-muted` 文案 + 自绘 SVG 插画。
- hover / focus：不适用；若有返回按钮，按钮沿用按钮状态。
- active / disabled / loading：不适用。
- empty：本身即空状态，文案明确下一步动作。

### 11. 页脚（footer）

- default：`--color-primary-deep` 底 + 白字，1px 顶部分隔线。
- hover：链接切 `--color-accent-bright`（在 `--color-primary-deep` 上实测 4.77:1，合格）；`--color-accent` 在同底上仅 2.93:1，禁用于页脚文字。
- focus：焦点环。
- active：不适用。
- disabled / loading / empty：不适用。
- 固定内容：全站页脚永久保留宪法第 1 条非官方声明，逐字一致。

---

## 四、图标规范

- 功能图标统一 24px 线性 SVG：`viewBox="0 0 24 24"`、`fill="none"`、`stroke="currentColor"`、`stroke-width="1.5"`、`stroke-linecap="round"`、`stroke-linejoin="round"`。
- 颜色继承 `currentColor`，不写死色值；随主题自动切换。
- 全局禁用 emoji 作为功能图标（宪法第 9 条）。
- 装饰图形（非 24px 图标）同样只用 `currentColor` 或 tokens 色值，不引用外部资源、不加载外部字体、`viewBox` 自适应：

| 文件 | 用途 | viewBox | 线宽 |
| --- | --- | --- | --- |
| `assets/img/ruler-mark.svg` | 刻度分隔线 | `0 0 640 24` | 1 |
| `assets/img/sundial.svg` | 日晷同心圆 | `0 0 120 120` | 1 |
| `assets/img/balance.svg` | 权衡 / 铁权抽象 | `0 0 120 120` | 1.5 |

三者均为本项目自绘，来源为自绘，无外部素材；需在后续任务中登记到 `docs/CONTENT.md` 的"待授权素材清单"（本步未获授权修改该文件）。

---

## 五、栅格与留白

- 容器：`--container-max` = 1200px，居中，左右内边距 `--space-4`（移动端）。
- 栅格：12 栏，栏间距 `--space-6`（24px）；卡片网格桌面 3 栏、平板 2 栏、手机 1 栏。
- 六宫格快捷入口：桌面 3×2，平板 3×2，手机 2×3。
- 垂直节奏：区块之间 `--space-12`（48px），组件之间 `--space-6`（24px），段落 `--space-3`（12px），行内元素 `--space-2`（8px）。
- 卡片内边距 `--space-6`；页面首屏上边距 `--space-10`。
- 断点以 `tokens.css` 注释为准：640 / 768 / 1024 / 1280px。
- 圆角只用 `--radius-sm/md/lg/full`；阴影只用 `--shadow-sm/md/lg`，禁止渐变与玻璃拟态堆叠。
