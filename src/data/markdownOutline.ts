import {
  TOPICS,
  REASONING_TYPES,
  TOPIC_MAP,
  TmuaQuestion,
  TopicId,
  ReasoningId,
  getQuestionPreview,
  getQuestionSource,
} from './tmuaData';
import { ALL_QUESTIONS_MAP } from './questionSources';

export interface OutlineLeafGroup {
  id: string;
  label?: string;
  questions: TmuaQuestion[];
}

export interface OutlineSubSection {
  id: string;
  code: string;
  title: string;
  groups: OutlineLeafGroup[];
  totalCount: number;
}

export interface OutlineMajorSection {
  id: string;
  index: string;
  title: string;
  enTitle: string;
  specSection?: string;
  description: string;
  subSections: OutlineSubSection[];
  totalCount: number;
}

/**
 * Assigns each TMUA question a clean, accurate mathematical subtopic
 * under its primary syllabus topic using its verified LaTeX text and clean tags.
 */
export function getQuestionSubtopic(q: TmuaQuestion): string {
  const text = (getQuestionPreview(q) || q.snippet || '').toLowerCase();
  const tags = new Set(q.tags.filter((t) => t !== '递推数列'));

  switch (q.topic) {
    case 'algebra': {
      if (
        tags.has('因式与余式定理') ||
        tags.has('多项式') ||
        /remainder|factor theorem|divisible by|polynomial|cubic|quartic|x\^3|x\^4/.test(text)
      ) {
        return '多项式、高次方程与因式余式定理';
      }
      if (
        tags.has('二次函数与判别式') ||
        /quadratic|discriminant|completing the square|vertex|parabola/.test(text)
      ) {
        return '二次函数、判别式与最值';
      }
      if (
        tags.has('不等式') ||
        (/inequalit|<|>|\\le|\\ge|\|.*\|/.test(text) &&
          /range|complete set|interval|inequalit/.test(text))
      ) {
        return '不等式、绝对值与取值范围';
      }
      if (
        tags.has('联立方程') ||
        /simultaneous|system|surd|\\sqrt|fraction|rational/.test(text)
      ) {
        return '方程求解、根式与代数变形';
      }
      if (
        q.paper === 2 &&
        (q.reasoning === 'logic' ||
          q.reasoning === 'proof_strategy' ||
          q.reasoning === 'proof_error')
      ) {
        return '代数命题、反例与逻辑推导';
      }
      return '代数恒等变形与函数性质';
    }
    case 'sequences': {
      if (tags.has('二项式展开') || /binomial|expansion|coefficient of x/.test(text)) {
        return '二项式展开与系数计算';
      }
      if (
        tags.has('等比数列') ||
        /geometric|converge|sum to infinity|\\sum_\{.*?\}\^\{\\infty\}|recurring/.test(text)
      ) {
        return '等比数列与无穷级数求和';
      }
      if (tags.has('等差数列') || /arithmetic/.test(text)) {
        return '等差数列与有限项求和';
      }
      return '递推数列、周期性与 Σ 求和';
    }
    case 'coordinate': {
      if (tags.has('圆') || /circle|circumference|centre|radius|chord/.test(text)) {
        return '圆的方程、切线与位置关系';
      }
      if (
        tags.has('垂直平分线') ||
        /perpendicular|bisector|right-angled|distance/.test(text)
      ) {
        return '垂直平分线、距离与直角构造';
      }
      return '直线方程、斜率与交点区域';
    }
    case 'trigonometry': {
      if (
        tags.has('扇形与弧长') ||
        tags.has('正余弦定理') ||
        /sector|arc|triangle|sine rule|cosine rule|\\angle|area/.test(text)
      ) {
        return '正余弦定理、三角形与扇形弧长';
      }
      if (/how many|number of.*solutions|distinct solutions|roots/.test(text)) {
        return '三角方程解的个数与区间分析';
      }
      if (/maximum|minimum|greatest|least|range|graph|sketch/.test(text)) {
        return '三角函数最值、图像与性质';
      }
      return '三角恒等变换与方程求解';
    }
    case 'exp_log': {
      if (/inequalit|largest|smallest|order|compare|<|>/.test(text)) {
        return '指对不等式、大小比较与最值';
      }
      if (/graph|straight line|linear|plot|gradient|intercept/.test(text)) {
        return '指对函数图像与线性化关系';
      }
      return '指数与对数运算及方程求解';
    }
    case 'differentiation': {
      if (tags.has('切线') || tags.has('法线') || /tangent|normal/.test(text)) {
        return '切线与法线方程';
      }
      if (
        tags.has('驻点与极值') ||
        /stationary|turning|maximum|minimum|greatest|least|optimis|area|volume/.test(text)
      ) {
        return '驻点、极值与优化应用';
      }
      if (
        tags.has('单调性') ||
        /increasing|decreasing|monoton|derivative|f'|dy\/dx/.test(text)
      ) {
        return '导数符号、单调性与实根个数';
      }
      return '求导法则与微分综合';
    }
    case 'integration': {
      if (tags.has('梯形法则') || /trapezium/.test(text)) {
        return '梯形法则与积分近似估计';
      }
      if (tags.has('曲线围成面积') || /area|enclosed|bounded|shaded/.test(text)) {
        return '曲线围成面积计算';
      }
      if (tags.has('微分方程') || /differential equation|dy\/dx|f''/.test(text)) {
        return '微分方程与原函数还原';
      }
      return '定积分运算、对称性与比较';
    }
    case 'graphs': {
      if (tags.has('图像变换') || /translat|reflect|stretch|transform|f\(/.test(text)) {
        return '函数平移、伸缩与对称变换';
      }
      return '曲线草图辨识与数形结合';
    }
    case 'geometry': {
      if (
        tags.has('立体几何') ||
        /cube|cone|cylinder|sphere|prism|pyramid|volume|surface area/.test(text)
      ) {
        return '立体几何表面积与体积';
      }
      if (
        /polygon|pentagon|hexagon|interior angle|quadrilateral|kite|square|rectangle/.test(text)
      ) {
        return '多边形、四边形与对称性';
      }
      return '三角形相似、全等与平面构造';
    }
    case 'number_stats': {
      if (tags.has('概率') || /probabilit|random|dice|coin|chance|ways|select/.test(text)) {
        return '计数原理与概率计算';
      }
      if (
        tags.has('统计量') ||
        /mean|median|mode|range|standard deviation|list of/.test(text)
      ) {
        return '统计量（均值、中位数与极差）';
      }
      return '质数、整除性与数论证明';
    }
    default:
      return '综合题型';
  }
}

const SUBTOPIC_ORDER: Record<TopicId, string[]> = {
  algebra: [
    '二次函数、判别式与最值',
    '多项式、高次方程与因式余式定理',
    '不等式、绝对值与取值范围',
    '方程求解、根式与代数变形',
    '代数恒等变形与函数性质',
    '代数命题、反例与逻辑推导',
  ],
  sequences: [
    '等差数列与有限项求和',
    '等比数列与无穷级数求和',
    '二项式展开与系数计算',
    '递推数列、周期性与 Σ 求和',
  ],
  coordinate: [
    '直线方程、斜率与交点区域',
    '垂直平分线、距离与直角构造',
    '圆的方程、切线与位置关系',
  ],
  trigonometry: [
    '三角恒等变换与方程求解',
    '三角方程解的个数与区间分析',
    '三角函数最值、图像与性质',
    '正余弦定理、三角形与扇形弧长',
  ],
  exp_log: [
    '指数与对数运算及方程求解',
    '指对不等式、大小比较与最值',
    '指对函数图像与线性化关系',
  ],
  differentiation: [
    '驻点、极值与优化应用',
    '导数符号、单调性与实根个数',
    '切线与法线方程',
    '求导法则与微分综合',
  ],
  integration: [
    '定积分运算、对称性与比较',
    '曲线围成面积计算',
    '梯形法则与积分近似估计',
    '微分方程与原函数还原',
  ],
  graphs: [
    '函数平移、伸缩与对称变换',
    '曲线草图辨识与数形结合',
  ],
  geometry: [
    '三角形相似、全等与平面构造',
    '多边形、四边形与对称性',
    '立体几何表面积与体积',
  ],
  number_stats: [
    '质数、整除性与数论证明',
    '统计量（均值、中位数与极差）',
    '计数原理与概率计算',
  ],
};

function sortQuestionsChronologically(list: TmuaQuestion[]): TmuaQuestion[] {
  const yearRank = (y: string) => (y === 'Specimen' ? 2015 : Number(y));
  return [...list].sort((a, b) => {
    const dy = yearRank(b.year) - yearRank(a.year);
    if (dy !== 0) return dy;
    if (a.paper !== b.paper) return a.paper - b.paper;
    return a.qNum - b.qNum;
  });
}

/**
 * Builds the 3-to-4-level Markdown knowledge hierarchy:
 * H2 大标题 (Syllabus Topic) -> H3 小标题 (Subtopic) -> H4 分支 (Paper 1 / Paper 2) -> 并列题目
 */
export function buildTopicOutline(questions: TmuaQuestion[]): OutlineMajorSection[] {
  const byTopic = new Map<TopicId, TmuaQuestion[]>();
  for (const q of questions) {
    const arr = byTopic.get(q.topic) ?? [];
    arr.push(q);
    byTopic.set(q.topic, arr);
  }

  const sections: OutlineMajorSection[] = [];

  TOPICS.forEach((topic, idx) => {
    const topicQuestions = byTopic.get(topic.id) ?? [];
    if (topicQuestions.length === 0) return;

    const bySub = new Map<string, TmuaQuestion[]>();
    for (const q of topicQuestions) {
      const sub = getQuestionSubtopic(q);
      const arr = bySub.get(sub) ?? [];
      arr.push(q);
      bySub.set(sub, arr);
    }

    const preferredOrder = SUBTOPIC_ORDER[topic.id] ?? [];
    const subKeys = Array.from(bySub.keys()).sort((a, b) => {
      const ia = preferredOrder.indexOf(a);
      const ib = preferredOrder.indexOf(b);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return a.localeCompare(b, 'zh-CN');
    });

    const subSections: OutlineSubSection[] = subKeys.map((subTitle, sIdx) => {
      const subQs = bySub.get(subTitle) ?? [];
      const tmuaP1 = sortQuestionsChronologically(
        subQs.filter((q) => getQuestionSource(q) === 'tmua' && q.paper === 1)
      );
      const tmuaP2 = sortQuestionsChronologically(
        subQs.filter((q) => getQuestionSource(q) === 'tmua' && q.paper === 2)
      );
      const esatM1 = sortQuestionsChronologically(
        subQs.filter((q) => getQuestionSource(q) === 'esat' && q.esatModule === 'M1')
      );
      const esatM2 = sortQuestionsChronologically(
        subQs.filter((q) => getQuestionSource(q) === 'esat' && q.esatModule === 'M2')
      );
      const wxMc = [...subQs.filter((q) => getQuestionSource(q) === 'weixun' && q.weixunGroup === 'MC')].sort((a, b) => {
        const s = (a.weixunSetKey ?? '').localeCompare(b.weixunSetKey ?? '');
        return s !== 0 ? s : a.qNum - b.qNum;
      });
      const wxHw = [...subQs.filter((q) => getQuestionSource(q) === 'weixun' && q.weixunGroup === 'HW')].sort((a, b) => {
        const dA = parseInt((a.weixunSetKey ?? 'Day0').replace(/\D/g, ''), 10) || 0;
        const dB = parseInt((b.weixunSetKey ?? 'Day0').replace(/\D/g, ''), 10) || 0;
        return dA !== dB ? dA - dB : a.paperPage - b.paperPage;
      });

      const groups: OutlineLeafGroup[] = [];
      if (tmuaP1.length > 0) {
        groups.push({
          id: `${topic.id}-sub-${sIdx}-p1`,
          label: 'Paper 1 · 数学应用',
          questions: tmuaP1,
        });
      }
      if (tmuaP2.length > 0) {
        groups.push({
          id: `${topic.id}-sub-${sIdx}-p2`,
          label: 'Paper 2 · 数学推理',
          questions: tmuaP2,
        });
      }
      if (esatM1.length > 0) {
        groups.push({
          id: `${topic.id}-sub-${sIdx}-esat-m1`,
          label: 'ESAT Math 1 · 基础纯数学 (NSAA / ENGAA)',
          questions: esatM1,
        });
      }
      if (esatM2.length > 0) {
        groups.push({
          id: `${topic.id}-sub-${sIdx}-esat-m2`,
          label: 'ESAT Math 2 · 进阶纯数学 (ENGAA Part B)',
          questions: esatM2,
        });
      }
      if (wxMc.length > 0) {
        groups.push({
          id: `${topic.id}-sub-${sIdx}-wx-mc`,
          label: '唯寻专题模拟 (MC 1–9)',
          questions: wxMc,
        });
      }
      if (wxHw.length > 0) {
        groups.push({
          id: `${topic.id}-sub-${sIdx}-wx-hw`,
          label: '唯寻营地作业 (MAT 拓展)',
          questions: wxHw,
        });
      }

      return {
        id: `sec-${topic.id}-sub-${sIdx + 1}`,
        code: `${idx + 1}.${sIdx + 1}`,
        title: subTitle,
        groups,
        totalCount: subQs.length,
      };
    });

    sections.push({
      id: `sec-${topic.id}`,
      index: String(idx + 1).padStart(2, '0'),
      title: topic.zh,
      enTitle: topic.en,
      specSection: topic.specSection,
      description: topic.description,
      subSections,
      totalCount: topicQuestions.length,
    });
  });

  return sections;
}

/**
 * Builds the Paper 2 Reasoning Markdown hierarchy:
 * H2 大标题 (Reasoning Type) -> H3 小标题 (Math Topic) -> 并列题目
 */
export function buildReasoningOutline(questions: TmuaQuestion[]): OutlineMajorSection[] {
  const p2Questions = questions.filter((q) => q.paper === 2 && q.reasoning);
  const byReason = new Map<ReasoningId, TmuaQuestion[]>();

  for (const q of p2Questions) {
    if (!q.reasoning) continue;
    const arr = byReason.get(q.reasoning) ?? [];
    arr.push(q);
    byReason.set(q.reasoning, arr);
  }

  const sections: OutlineMajorSection[] = [];

  REASONING_TYPES.forEach((rMeta, idx) => {
    const rQs = byReason.get(rMeta.id) ?? [];
    if (rQs.length === 0) return;

    const byTopic = new Map<TopicId, TmuaQuestion[]>();
    for (const q of rQs) {
      const arr = byTopic.get(q.topic) ?? [];
      arr.push(q);
      byTopic.set(q.topic, arr);
    }

    const subSections: OutlineSubSection[] = [];
    let sCounter = 0;

    for (const topic of TOPICS) {
      const tQs = byTopic.get(topic.id);
      if (!tQs || tQs.length === 0) continue;
      sCounter++;
      const tmuaQs = sortQuestionsChronologically(
        tQs.filter((q) => getQuestionSource(q) === 'tmua')
      );
      const wxQs = [...tQs.filter((q) => getQuestionSource(q) === 'weixun')].sort((a, b) =>
        a.id.localeCompare(b.id)
      );
      const groups: OutlineLeafGroup[] = [];
      if (tmuaQs.length > 0 && wxQs.length > 0) {
        groups.push({
          id: `reason-${rMeta.id}-${topic.id}-tmua`,
          label: 'TMUA Paper 2 · 官网真题',
          questions: tmuaQs,
        });
        groups.push({
          id: `reason-${rMeta.id}-${topic.id}-wx`,
          label: '唯寻逻辑与证明模拟',
          questions: wxQs,
        });
      } else if (tmuaQs.length > 0) {
        groups.push({
          id: `reason-${rMeta.id}-${topic.id}-qs`,
          questions: tmuaQs,
        });
      } else if (wxQs.length > 0) {
        groups.push({
          id: `reason-${rMeta.id}-${topic.id}-wx`,
          label: '唯寻逻辑与证明模拟',
          questions: wxQs,
        });
      }
      subSections.push({
        id: `reason-${rMeta.id}-${topic.id}`,
        code: `${idx + 1}.${sCounter}`,
        title: `${topic.zh} (${topic.en})`,
        groups,
        totalCount: tQs.length,
      });
    }

    sections.push({
      id: `reason-${rMeta.id}`,
      index: String(idx + 1).padStart(2, '0'),
      title: rMeta.zh,
      enTitle: rMeta.en,
      specSection: 'Paper 2 Reasoning',
      description: rMeta.description,
      subSections,
      totalCount: rQs.length,
    });
  });

  return sections;
}

export function formatShortQuestionLabel(q: TmuaQuestion): string {
  const src = getQuestionSource(q);
  if (src === 'esat') {
    const mod = q.esatModule ?? (q.paper === 1 ? 'M1' : 'M2');
    return `${mod} ${q.year} Q${String(q.qNum).padStart(2, '0')}`;
  }
  if (src === 'weixun') {
    return q.weixunLabel ?? q.id;
  }
  const yr = q.year === 'Specimen' ? 'Spec' : q.year;
  return `${yr} P${q.paper} Q${String(q.qNum).padStart(2, '0')}`;
}

export function getAllQuestionsMap(): Map<string, TmuaQuestion> {
  return ALL_QUESTIONS_MAP;
}

export function getTopicZh(topicId: TopicId): string {
  return TOPIC_MAP[topicId]?.zh ?? topicId;
}
