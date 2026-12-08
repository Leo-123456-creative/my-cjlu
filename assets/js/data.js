/**
 * 站点集中数据层。
 * 事实性内容逐字取自 docs/CONTENT.md 的"已核实事实卡"，禁止新增、推测或润色数字。
 * 事实卡里没有的字段一律使用占位文案，不编造。
 * 注意：COLLEGES 的 cluster 为编辑分类，非官方口径，待确认。
 */

/** 站点配置：官方入口、地址与电话取自"官方入口""校区地址"两行 */
export const SITE = {
  name: '我的大学 · 中国计量大学',
  school: '中国计量大学',
  shortName: '中量大',
  enName: 'China Jiliang University',
  abbr: 'CJLU',
  email: 'your@email.com',        // 占位，待主人替换
  domain: '待定',
  year: 2026,
  officialSite: 'https://www.cjlu.edu.cn',
  admissionsSite: 'https://zs.cjlu.edu.cn',
  phone: '0571-86836060',
  addressWest: '杭州市钱塘区学源街 258 号',
  addressEast: '学源街 168 号（下沙高教园区）',
  postcode: '310018',
  disclaimer: '本站为学生/校友制作的非官方展示站点，不代表中国计量大学官方立场。学校信息以 https://www.cjlu.edu.cn 与 https://zs.cjlu.edu.cn 为准。'
};

/** 办学精神：取自"校训""办学理念""一训三风"三行，逐字提取引号内文字 */
export const SPIRIT = {
  motto: '精思国计、细量民生',
  philosophy: '计量立校、标准立人、质量立业',
  schoolSpirit: '严格严谨、求实求新',
  teachingSpirit: '尚德乐业、博学善教',
  studySpirit: '励志笃学、求真诚行'
};

/** 数字看板：数值逐字取自"历史沿革""规模""ESI 前 1%"三行 */
export const STATS = [
  {
    key: 'founded',
    label: '建校年份',
    value: '1978',
    note: '口径：建校年份；来源：官网学校总览'
  },
  {
    key: 'teachingUnits',
    label: '教学单位',
    value: '19 个',
    note: '口径：学院（部、中心）数量，不含独立学院；来源：官网学校总览 / 阳光高考'
  },
  {
    key: 'undergraduates',
    label: '全日制本科生',
    value: '1.9 万余人',
    note: '口径：全日制本科生；来源：官网学校总览 / 阳光高考'
  },
  {
    key: 'postgraduates',
    label: '研究生',
    value: '5500 余人',
    note: '口径：研究生；来源：官网学校总览 / 阳光高考'
  },
  {
    key: 'faculty',
    label: '专任教师',
    value: '1600 余人',
    note: '口径：专任教师；来源：官网学校总览 / 阳光高考'
  },
  {
    key: 'esi',
    label: 'ESI 前 1%',
    value: 'TODO(待核)',
    note: '官网总览写 5 个、阳光高考院校页列 8 个，口径冲突；具体数量 TODO(待核，以官网最新公告为准)；来源：两处来源不一致'
  }
];

/** 时间轴：按"历史沿革"一行拆成 6 个节点，年份与事件逐字照抄 */
export const TIMELINE = [
  { year: 1978, title: '国家计量总局创建杭州计量学校', desc: '国家计量总局创建杭州计量学校' },
  { year: 1985, title: '升格中国计量学院', desc: '升格中国计量学院' },
  { year: 2016, title: '更名中国计量大学', desc: '更名中国计量大学' },
  { year: 2019, title: '浙江省与国家市场监管总局共建、省重点建设大学', desc: '浙江省与国家市场监管总局共建、省重点建设大学' },
  { year: 2021, title: '获批博士学位授予单位', desc: '获批博士学位授予单位' },
  { year: 2023, title: '获批仪器科学与技术、光学工程 2 个博士后科研流动站', desc: '获批仪器科学与技术、光学工程 2 个博士后科研流动站' }
];

/** 学院名录：name 严格取自"学院名录（19）"；brief 为占位；cluster 为编辑分类，非官方口径，待确认 */
export const COLLEGES = [
  { name: '机电工程学院', cluster: '大仪器', brief: '简介待补充' },
  { name: '计量测试与仪器学院', cluster: '大仪器', brief: '简介待补充' },
  { name: '信息工程学院', cluster: '大仪器', brief: '简介待补充' },
  { name: '光学与电子科技学院', cluster: '大仪器', brief: '简介待补充' },
  { name: '材料与化学学院', cluster: '大质量', brief: '简介待补充' },
  { name: '能源环境与安全工程学院', cluster: '大质量', brief: '简介待补充' },
  { name: '管理科学与工程学院', cluster: '大质量', brief: '简介待补充' },
  { name: '理学院', cluster: '基础与人文', brief: '简介待补充' },
  { name: '生命科学学院', cluster: '基础与人文', brief: '简介待补充' },
  { name: '法学院（知识产权学院）', cluster: '基础与人文', brief: '简介待补充' },
  { name: '人文与外语学院', cluster: '基础与人文', brief: '简介待补充' },
  { name: '艺术与传播学院', cluster: '基础与人文', brief: '简介待补充' },
  { name: '经济学院', cluster: '基础与人文', brief: '简介待补充' },
  { name: '马克思主义学院', cluster: '基础与人文', brief: '简介待补充' },
  { name: '量新学院（书院）', cluster: '其他', brief: '简介待补充' },
  { name: '国际教育学院', cluster: '其他', brief: '简介待补充' },
  { name: '体育军事部', cluster: '其他', brief: '简介待补充' },
  { name: '工程训练中心', cluster: '其他', brief: '简介待补充' },
  { name: '成人（继续）教育学院', cluster: '其他', brief: '简介待补充' }
];

/** 校园地标：name 取自"文化地标"一行逐个拆开；zone、desc 为占位；svg 为占位图文件名，本步不生成图片 */
export const LANDMARKS = [
  { id: 'sunmoon-lake', name: '日月湖', zone: '待核', desc: '介绍待补充', svg: 'sunmoon-lake.svg' },
  { id: 'yifu-library', name: '逸夫图书馆', zone: '待核', desc: '介绍待补充', svg: 'yifu-library.svg' },
  { id: 'yifu-metrology-museum', name: '逸夫计量博物馆', zone: '待核', desc: '介绍待补充', svg: 'yifu-metrology-museum.svg' },
  { id: 'jialiang-hall', name: '嘉量大会堂', zone: '待核', desc: '介绍待补充', svg: 'jialiang-hall.svg' },
  { id: 'qiming-square', name: '启明广场/启明活动中心', zone: '待核', desc: '介绍待补充', svg: 'qiming-square.svg' },
  { id: 'huanyu-building', name: '环宇楼', zone: '待核', desc: '介绍待补充', svg: 'huanyu-building.svg' },
  { id: 'xiangyu-building', name: '翔宇楼', zone: '待核', desc: '介绍待补充', svg: 'xiangyu-building.svg' },
  { id: 'qiushi-south-building', name: '求是南楼', zone: '待核', desc: '介绍待补充', svg: 'qiushi-south-building.svg' },
  { id: 'siliang-academy', name: '思量书院', zone: '待核', desc: '介绍待补充', svg: 'siliang-academy.svg' },
  { id: 'tianwen-science-museum', name: '天问科技馆', zone: '待核', desc: '介绍待补充', svg: 'tianwen-science-museum.svg' },
  { id: 'tianjian-xingjian-gym', name: '天健/行健体育馆', zone: '待核', desc: '介绍待补充', svg: 'tianjian-xingjian-gym.svg' },
  { id: 'taoye-pavilion', name: '陶冶亭', zone: '待核', desc: '介绍待补充', svg: 'taoye-pavilion.svg' },
  { id: 'wangshu-pavilion', name: '望舒亭', zone: '待核', desc: '介绍待补充', svg: 'wangshu-pavilion.svg' }
];

/** 计量文化符号：name 取自"计量文化符号"一行前 8 项；note 为占位 */
export const CULTURE_ITEMS = [
  { id: 'motto-stele', name: '校训石碑', note: '文化解读待补充' },
  { id: 'lake-name-stele', name: '日月湖畔校名碑', note: '文化解读待补充' },
  { id: 'iron-quan', name: '铁权', note: '文化解读待补充' },
  { id: 'stone-quan', name: '石权', note: '文化解读待补充' },
  { id: 'sundial', name: '日晷', note: '文化解读待补充' },
  { id: 'zhangheng-road', name: '张衡道', note: '文化解读待补充' },
  { id: 'shenkuo-road', name: '沈括路', note: '文化解读待补充' },
  { id: 'fangsheng-road', name: '方升路', note: '文化解读待补充' }
];

/** 本站自身演示公告：只描述站点栏目与功能，不虚构任何学校新闻、会议或活动 */
export const NEWS = [
  {
    id: 'site-news-01',
    title: '本站首页栏目上线',
    date: '2026-12-08',
    category: '站点公告',
    summary: '本站首页栏目上线，提供站点定位与快捷入口。演示数据。',
    demo: true
  },
  {
    id: 'site-news-02',
    title: '认识量大栏目上线',
    date: '2026-12-08',
    category: '站点公告',
    summary: '认识量大栏目上线，汇集已核实的学校总览内容。演示数据。',
    demo: true
  },
  {
    id: 'site-news-03',
    title: '计量文化栏目上线',
    date: '2026-12-08',
    category: '站点公告',
    summary: '计量文化栏目上线，展示计量文化符号条目。演示数据。',
    demo: true
  },
  {
    id: 'site-news-04',
    title: '学院与专业栏目上线',
    date: '2026-12-08',
    category: '站点公告',
    summary: '学院与专业栏目上线，提供学院卡片与筛选入口。演示数据。',
    demo: true
  },
  {
    id: 'site-news-05',
    title: '校园导览栏目上线',
    date: '2026-12-08',
    category: '站点公告',
    summary: '校园导览栏目上线，提供地标占位图入口。演示数据。',
    demo: true
  },
  {
    id: 'site-news-06',
    title: '全站搜索功能上线',
    date: '2026-12-08',
    category: '站点公告',
    summary: '全站搜索功能上线，支持按标题、摘要与标签检索。演示数据。',
    demo: true
  }
];
