// Auto-extracted & verified from all 45 official UAT-UK (esat-tmua.ac.uk) TMUA PDFs
// Covers Early Specimen + 2016–2023 (Paper 1, Paper 2, Answer Keys, Worked Solutions)
import { LATEX_PREVIEWS } from './previews';

export type YearId = '2023' | '2022' | '2021' | '2020' | '2019' | '2018' | '2017' | '2016' | 'Specimen';

export type TopicId =
  | 'algebra'
  | 'sequences'
  | 'coordinate'
  | 'trigonometry'
  | 'geometry'
  | 'exp_log'
  | 'differentiation'
  | 'integration'
  | 'graphs'
  | 'number_stats';

export type ReasoningId =
  | 'logic'
  | 'proof_error'
  | 'proof_strategy'
  | 'reasoning_app';

export interface PaperSetMeta {
  year: YearId;
  label: string;
  enLabel: string;
  p1: string;
  p2: string;
  keys: string;
  w1: string;
  w2: string;
}

export interface TopicMeta {
  id: TopicId;
  zh: string;
  en: string;
  specSection: string;
  description: string;
}

export interface ReasoningMeta {
  id: ReasoningId;
  zh: string;
  en: string;
  description: string;
}

export type QuestionSource = 'tmua' | 'esat' | 'weixun';

export interface TmuaQuestion {
  id: string;
  source?: QuestionSource;
  esatModule?: 'M1' | 'M2';
  esatExam?: 'NSAA' | 'ENGAA';
  weixunGroup?: 'MC' | 'HW';
  weixunSetKey?: string;
  weixunLabel?: string;
  year: YearId;
  paper: 1 | 2;
  qNum: number;
  paperPage: number;
  workedPage: number;
  answer: string;
  topic: TopicId;
  secondaryTopic?: TopicId;
  reasoning?: ReasoningId;
  tags: string[];
  snippet: string;
  customPaperUrl?: string;
  customWorkedUrl?: string;
  customAnswerKeyUrl?: string;
}

export const OFFICIAL_RESOURCES = {
  prepPortal: 'https://esat-tmua.ac.uk/tmua-preparation-materials/',
  specification: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/03165619/TMUA_Content_Specification.pdf',
};

export const PAPER_SETS: PaperSetMeta[] = [
  {
    "year": "2023",
    "label": "2023 真题",
    "enLabel": "TMUA 2023",
    "p1": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/04/30144109/TMUA-2023-paper-1.pdf",
    "p2": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/04/30144111/TMUA-2023-paper-2.pdf",
    "keys": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/04/30144123/TMUA-2023-answer-keys.pdf",
    "w1": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/06/04105227/TMUA-2023-paper-1-worked-answers.pdf",
    "w2": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/06/04105226/TMUA-2023-paper-2-worked-answers.pdf"
  },
  {
    "year": "2022",
    "label": "2022 真题",
    "enLabel": "TMUA 2022",
    "p1": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07141241/TMUA-2022-paper-1.pdf",
    "p2": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07141239/TMUA-2022-paper-2.pdf",
    "keys": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07141242/TMUA-2022-answer-keys.pdf",
    "w1": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/06/04105226/TMUA-2022-paper-1-worked-answers.pdf",
    "w2": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/06/04105227/TMUA-2022-paper-2-worked-answers.pdf"
  },
  {
    "year": "2021",
    "label": "2021 真题",
    "enLabel": "TMUA 2021",
    "p1": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07141119/TMUA-2021-paper-1.pdf",
    "p2": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07141117/TMUA-2021-paper-2.pdf",
    "keys": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07141122/TMUA-2021-answer-keys.pdf",
    "w1": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07141121/TMUA-2021-paper-1-worked-answers.pdf",
    "w2": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07141118/TMUA-2021-paper-2-worked-answers.pdf"
  },
  {
    "year": "2020",
    "label": "2020 真题",
    "enLabel": "TMUA 2020",
    "p1": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07140953/TMUA-2020-paper-1.pdf",
    "p2": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07140951/TMUA-2020-paper-2.pdf",
    "keys": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07140956/TMUA-2020-answer-keys.pdf",
    "w1": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07140955/TMUA-2020-paper-1-worked-answers.pdf",
    "w2": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07140952/TMUA-2020-paper-2-worked-answers.pdf"
  },
  {
    "year": "2019",
    "label": "2019 真题",
    "enLabel": "TMUA 2019",
    "p1": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07140825/TMUA-2019-paper-1.pdf",
    "p2": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07140823/TMUA-2019-paper-2.pdf",
    "keys": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07140827/TMUA-2019-answer-keys.pdf",
    "w1": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07140826/TMUA-2019-paper-1-worked-answers.pdf",
    "w2": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07140824/TMUA-2019-paper-2-worked-answers.pdf"
  },
  {
    "year": "2018",
    "label": "2018 真题",
    "enLabel": "TMUA 2018",
    "p1": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07125407/TMUA-2018-paper-1.pdf",
    "p2": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07125404/TMUA-2018-paper-2.pdf",
    "keys": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07125413/TMUA-2018-answer-keys.pdf",
    "w1": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07125413/TMUA-2018-paper-1-worked-answers.pdf",
    "w2": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07125406/TMUA-2018-paper-2-worked-answers.pdf"
  },
  {
    "year": "2017",
    "label": "2017 真题",
    "enLabel": "TMUA 2017",
    "p1": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07125230/TMUA-2017-paper-1.pdf",
    "p2": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07125224/TMUA-2017-paper-2.pdf",
    "keys": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07125232/TMUA-2017-answer-keys.pdf",
    "w1": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07125231/TMUA-2017-paper-1-worked-answers.pdf",
    "w2": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07125228/TMUA-2017-paper-2-worked-answers.pdf"
  },
  {
    "year": "2016",
    "label": "2016 真题",
    "enLabel": "TMUA 2016",
    "p1": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07125112/TMUA-2016-paper-1.pdf",
    "p2": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07125102/TMUA-2016-paper-2.pdf",
    "keys": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07125113/TMUA-2016-answer-keys.pdf",
    "w1": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07125113/TMUA-2016-paper-1-worked-answers.pdf",
    "w2": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07125106/TMUA-2016-paper-2-worked-answers.pdf"
  },
  {
    "year": "Specimen",
    "label": "早期样卷",
    "enLabel": "Early Specimen",
    "p1": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07141417/TMUA-early-specimen-paper-1.pdf",
    "p2": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07141413/TMUA-early-specimen-paper-2.pdf",
    "keys": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07141414/TMUA-early-specimen-paper-answer-keys.pdf",
    "w1": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07141418/TMUA-early-specimen-paper-1-worked-answers.pdf",
    "w2": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07141415/TMUA-early-specimen-paper-2-worked-answers.pdf"
  }
];

export const PAPER_SET_MAP: Record<YearId, PaperSetMeta> = PAPER_SETS.reduce((acc, item) => {
  acc[item.year] = item;
  return acc;
}, {} as Record<YearId, PaperSetMeta>);

export const TOPICS: TopicMeta[] = [
  { id: 'algebra', zh: '代数与函数', en: 'Algebra & Functions', specSection: 'Section 1.1', description: '二次函数、多项式、因式与余式定理、不等式、联立方程、根式与绝对值' },
  { id: 'sequences', zh: '数列与二项式', en: 'Sequences & Series', specSection: 'Section 1.2', description: '等差数列、等比数列与无穷求和、递推关系、Σ 求和、二项式展开' },
  { id: 'coordinate', zh: '解析几何', en: 'Coordinate Geometry', specSection: 'Section 1.3', description: '直线方程、垂直平分线、圆的方程与切线弦长、交点与区域' },
  { id: 'trigonometry', zh: '三角函数', en: 'Trigonometry', specSection: 'Section 1.4', description: '三角恒等变换、三角方程解的个数、正余弦定理、弧度制与扇形' },
  { id: 'exp_log', zh: '指数与对数', en: 'Exponentials & Logs', specSection: 'Section 1.5', description: '指对运算法则、对数方程与不等式、双对数线性化关系' },
  { id: 'differentiation', zh: '微分学', en: 'Differentiation', specSection: 'Section 1.6', description: '求导法则、切线与法线、驻点与极值优化、函数单调性分析' },
  { id: 'integration', zh: '积分学', en: 'Integration', specSection: 'Section 1.7', description: '定积分与不定积分、曲线围成面积、梯形法则近似、积分对称性' },
  { id: 'graphs', zh: '图像与变换', en: 'Graphs & Transformations', specSection: 'Section 1.8', description: '函数平移伸缩对称变换、曲线草图辨识、数形结合判断实根个数' },
  { id: 'geometry', zh: '平面与立体几何', en: 'Geometry & Mensuration', specSection: 'Section 1.9', description: '多边形内角、三角形相似全等、对称性、柱锥球体表面积与体积' },
  { id: 'number_stats', zh: '数论、概率与统计', en: 'Number, Prob & Stats', specSection: 'Section 1.10', description: '质数与整除性、计数与概率、均值中位数极差、有效数字与上下界' },
];

export const TOPIC_MAP: Record<TopicId, TopicMeta> = TOPICS.reduce((acc, item) => {
  acc[item.id] = item;
  return acc;
}, {} as Record<TopicId, TopicMeta>);

export const REASONING_TYPES: ReasoningMeta[] = [
  { id: 'logic', zh: '逻辑与充要条件', en: 'Logic & Equivalence', description: '充分条件、必要条件、充要条件 (iff)、逆否命题、否定命题与真假推理' },
  { id: 'proof_error', zh: '证明步骤纠错', en: 'Identifying Errors', description: '定位学生解答或数学证明中首次出现逻辑漏洞或代数错误的步骤' },
  { id: 'proof_strategy', zh: '反例与命题判断', en: 'Proof & Counterexamples', description: '寻找反例证伪、判断多条命题恒成立性、反证法与穷举推理' },
  { id: 'reasoning_app', zh: '综合数学推理', en: 'Extended Reasoning', description: '结合新定义、函数性质或跨模块知识的多步严谨推演' },
];

export const REASONING_MAP: Record<ReasoningId, ReasoningMeta> = REASONING_TYPES.reduce((acc, item) => {
  acc[item.id] = item;
  return acc;
}, {} as Record<ReasoningId, ReasoningMeta>);

export const TMUA_QUESTIONS: TmuaQuestion[] = [
  {
    "id": "2023-P1-Q1",
    "year": "2023",
    "paper": 1,
    "qNum": 1,
    "paperPage": 3,
    "workedPage": 3,
    "answer": "F",
    "topic": "integration",
    "tags": [
      "定积分",
      "递推数列",
      "联立方程"
    ],
    "snippet": "Given that d ax b x + = ∫ ( ) 1 and d x ax b x + = ∫ ( ) 1 find the value of a + b."
  },
  {
    "id": "2023-P1-Q2",
    "year": "2023",
    "paper": 1,
    "qNum": 2,
    "paperPage": 4,
    "workedPage": 4,
    "answer": "A",
    "topic": "algebra",
    "tags": [
      "递推数列",
      "二次函数与判别式",
      "联立方程"
    ],
    "snippet": "The graphs of y = x + 5 x + 6 and y = m x – 3, where m is a constant, are plotted on the same set of axes. Given that the graphs do not meet, wha…"
  },
  {
    "id": "2023-P1-Q3",
    "year": "2023",
    "paper": 1,
    "qNum": 3,
    "paperPage": 5,
    "workedPage": 5,
    "answer": "C",
    "topic": "integration",
    "tags": [
      "定积分",
      "递推数列"
    ],
    "snippet": "For any integer n ≥ 0, d n n f x x n + = + ∫ ( ) 1 Evaluate d d d d d f x x f x x f x x f x x f x x + + + + ∫ ∫ ∫ ∫ ∫ 3 3 3 3 3 0 1 2 4 5 ( ) ( )…"
  },
  {
    "id": "2023-P1-Q4",
    "year": "2023",
    "paper": 1,
    "qNum": 4,
    "paperPage": 6,
    "workedPage": 6,
    "answer": "C",
    "topic": "sequences",
    "tags": [
      "三角函数",
      "等比数列",
      "递推数列"
    ],
    "snippet": "Evaluate n = ∞ ∑ n n π π + 3 sin"
  },
  {
    "id": "2023-P1-Q5",
    "year": "2023",
    "paper": 1,
    "qNum": 5,
    "paperPage": 7,
    "workedPage": 7,
    "answer": "F",
    "topic": "geometry",
    "tags": [
      "递推数列",
      "二次函数与判别式",
      "平面几何"
    ],
    "snippet": "The following shape has two lines of reflectional symmetry. N S O M U MNOP is a square of perimeter 40 cm. The vertices of rectangle RSTU lie on …"
  },
  {
    "id": "2023-P1-Q6",
    "year": "2023",
    "paper": 1,
    "qNum": 6,
    "paperPage": 8,
    "workedPage": 8,
    "answer": "E",
    "topic": "sequences",
    "secondaryTopic": "number_stats",
    "tags": [
      "二项式展开",
      "递推数列",
      "数论与整除"
    ],
    "snippet": "In the simplified expansion of (2 + 3 x ), how many of the terms have a coefficient that is divisible by 12?"
  },
  {
    "id": "2023-P1-Q7",
    "year": "2023",
    "paper": 1,
    "qNum": 7,
    "paperPage": 9,
    "workedPage": 9,
    "answer": "F",
    "topic": "exp_log",
    "tags": [
      "对数",
      "递推数列",
      "二次函数与判别式"
    ],
    "snippet": "P( x ) and Q ( x ) are defined as follows: P( x ) = 2 x + 4 Q( x ) = 2 ( 2 x – 2) – 2 ( x + 2) + 16 Find the largest value of x such that P( x ) …"
  },
  {
    "id": "2023-P1-Q8",
    "year": "2023",
    "paper": 1,
    "qNum": 8,
    "paperPage": 10,
    "workedPage": 10,
    "answer": "B",
    "topic": "trigonometry",
    "tags": [
      "三角函数",
      "正余弦定理",
      "递推数列"
    ],
    "snippet": "A triangle XYZ is called fun if it has the following properties: angle YXZ = 30° XY = 3 a YZ = a where a is a constant. For a given value of a, t…"
  },
  {
    "id": "2023-P1-Q9",
    "year": "2023",
    "paper": 1,
    "qNum": 9,
    "paperPage": 11,
    "workedPage": 11,
    "answer": "E",
    "topic": "trigonometry",
    "tags": [
      "三角函数",
      "递推数列",
      "充要条件"
    ],
    "snippet": "How many solutions are there to (1 + 3 cos 3 θ ) = 4 in the interval 0° ≤ θ ≤ 180°?"
  },
  {
    "id": "2023-P1-Q10",
    "year": "2023",
    "paper": 1,
    "qNum": 10,
    "paperPage": 12,
    "workedPage": 12,
    "answer": "B",
    "topic": "integration",
    "tags": [
      "梯形法则",
      "定积分",
      "递推数列"
    ],
    "snippet": "The trapezium rule with 4 strips is used to estimate the integral: d x x − − 2 2 What is the positive difference between the estimate and the exa…"
  },
  {
    "id": "2023-P1-Q11",
    "year": "2023",
    "paper": 1,
    "qNum": 11,
    "paperPage": 13,
    "workedPage": 13,
    "answer": "B",
    "topic": "differentiation",
    "secondaryTopic": "algebra",
    "tags": [
      "递推数列",
      "图像变换"
    ],
    "snippet": "It is given that f ( x ) = x – 6 x The curves y = f ( k x ) and y = f ( x – c ) have the same minimum point, where k > 0 and c > 0 Which of the f…"
  },
  {
    "id": "2023-P1-Q12",
    "year": "2023",
    "paper": 1,
    "qNum": 12,
    "paperPage": 14,
    "workedPage": 14,
    "answer": "F",
    "topic": "trigonometry",
    "tags": [
      "三角函数",
      "递推数列"
    ],
    "snippet": "How many solutions are there to the equation x x = tan sin in the range 0 ≤ x ≤ 2 π?"
  },
  {
    "id": "2023-P1-Q13",
    "year": "2023",
    "paper": 1,
    "qNum": 13,
    "paperPage": 15,
    "workedPage": 15,
    "answer": "F",
    "topic": "coordinate",
    "tags": [
      "递推数列",
      "圆",
      "函数图像"
    ],
    "snippet": "Point P lies on the circle with equation ( x – 2) + ( y – 1) = 16 Point Q lies on the circle with equation ( x – 4) + ( y + 5) = 16 What is the m…"
  },
  {
    "id": "2023-P1-Q14",
    "year": "2023",
    "paper": 1,
    "qNum": 14,
    "paperPage": 16,
    "workedPage": 16,
    "answer": "A",
    "topic": "differentiation",
    "tags": [
      "驻点与极值",
      "递推数列",
      "不等式"
    ],
    "snippet": "The function f ( x ) = x 3 2 + 2 mx + n, m > 0 has three distinct real roots. What is the complete range of possible values of n, in terms of m?"
  },
  {
    "id": "2023-P1-Q15",
    "year": "2023",
    "paper": 1,
    "qNum": 15,
    "paperPage": 17,
    "workedPage": 17,
    "answer": "F",
    "topic": "trigonometry",
    "tags": [
      "三角函数",
      "递推数列"
    ],
    "snippet": "The difference between the maximum and minimum values of the function f ( x ) = a cos x, where a > 0 and x is real, is 3. Find the sum of the pos…"
  },
  {
    "id": "2023-P1-Q16",
    "year": "2023",
    "paper": 1,
    "qNum": 16,
    "paperPage": 18,
    "workedPage": 18,
    "answer": "E",
    "topic": "coordinate",
    "secondaryTopic": "geometry",
    "tags": [
      "递推数列",
      "直线与斜率",
      "二次函数与判别式"
    ],
    "snippet": "A right-angled triangle has vertices at (2, 3), (9, – 1) and (5, k ). Find the sum of all the possible values of k."
  },
  {
    "id": "2023-P1-Q17",
    "year": "2023",
    "paper": 1,
    "qNum": 17,
    "paperPage": 19,
    "workedPage": 19,
    "answer": "E",
    "topic": "coordinate",
    "tags": [
      "曲线围成面积",
      "切线",
      "等差数列"
    ],
    "snippet": "A circle C n is defined by x + y = 2 n ( x + y ) where n is a positive integer. C 1 and C 2 are drawn and the area between them is shaded. Next, …"
  },
  {
    "id": "2023-P1-Q18",
    "year": "2023",
    "paper": 1,
    "qNum": 18,
    "paperPage": 20,
    "workedPage": 20,
    "answer": "E",
    "topic": "sequences",
    "secondaryTopic": "number_stats",
    "tags": [
      "等比数列",
      "递推数列",
      "不等式"
    ],
    "snippet": "You are given that n k k k k = + + + + + + 2 3 8 16 32 2 4 4 7 49 343 7 L L S The value for k is chosen as an integer in the range – 5 ≤ k ≤ 5 Al…"
  },
  {
    "id": "2023-P1-Q19",
    "year": "2023",
    "paper": 1,
    "qNum": 19,
    "paperPage": 21,
    "workedPage": 21,
    "answer": "D",
    "topic": "integration",
    "tags": [
      "微分方程",
      "递推数列"
    ],
    "snippet": "The solution to the differential equation d d y x x = − 6 | | for all x is y = f ( x ) + c, where c is a constant. Which one of the following is …"
  },
  {
    "id": "2023-P1-Q20",
    "year": "2023",
    "paper": 1,
    "qNum": 20,
    "paperPage": 22,
    "workedPage": 22,
    "answer": "F",
    "topic": "algebra",
    "tags": [
      "递推数列",
      "二次函数与判别式"
    ],
    "snippet": "The diagram shows the graph of y = f ( x ) The function f attains its maximum value of 2 at x = 1, and its minimum value of – 2 at x = – 1 (1, 2)…"
  },
  {
    "id": "2023-P2-Q1",
    "year": "2023",
    "paper": 2,
    "qNum": 1,
    "paperPage": 3,
    "workedPage": 3,
    "answer": "H",
    "topic": "algebra",
    "reasoning": "reasoning_app",
    "tags": [
      "递推数列"
    ],
    "snippet": "Given that = x x − − + 1 1 3 6 6 11 what is the value of x?"
  },
  {
    "id": "2023-P2-Q2",
    "year": "2023",
    "paper": 2,
    "qNum": 2,
    "paperPage": 4,
    "workedPage": 4,
    "answer": "F",
    "topic": "integration",
    "reasoning": "reasoning_app",
    "tags": [
      "定积分",
      "递推数列"
    ],
    "snippet": "Evaluate d d x x x x x x + − − ∫ ∫ 2 2 16 16 9 9 1 1"
  },
  {
    "id": "2023-P2-Q3",
    "year": "2023",
    "paper": 2,
    "qNum": 3,
    "paperPage": 5,
    "workedPage": 5,
    "answer": "C",
    "topic": "algebra",
    "reasoning": "proof_strategy",
    "tags": [
      "递推数列",
      "反例证伪"
    ],
    "snippet": "Consider the claim: For all positive real numbers x and y, y x = Which of the following is/are a counterexample to the claim? I x = 1, y = 16 II …"
  },
  {
    "id": "2023-P2-Q4",
    "year": "2023",
    "paper": 2,
    "qNum": 4,
    "paperPage": 6,
    "workedPage": 6,
    "answer": "G",
    "topic": "number_stats",
    "reasoning": "proof_error",
    "tags": [
      "递推数列",
      "数论与整除",
      "证明步骤找错"
    ],
    "snippet": "A student attempts to answer the following question. What is the largest number of consecutive odd integers that are all prime? The student’s att…"
  },
  {
    "id": "2023-P2-Q5",
    "year": "2023",
    "paper": 2,
    "qNum": 5,
    "paperPage": 7,
    "workedPage": 7,
    "answer": "A",
    "topic": "integration",
    "secondaryTopic": "trigonometry",
    "reasoning": "logic",
    "tags": [
      "定积分",
      "三角函数",
      "递推数列"
    ],
    "snippet": "Consider the two statements R: k is an integer multiple of π S: d sin x x ∫ 0 2 = 0 Which of the following statements is true?"
  },
  {
    "id": "2023-P2-Q6",
    "year": "2023",
    "paper": 2,
    "qNum": 6,
    "paperPage": 8,
    "workedPage": 8,
    "answer": "F",
    "topic": "exp_log",
    "reasoning": "reasoning_app",
    "tags": [
      "对数",
      "指数函数",
      "递推数列"
    ],
    "snippet": "Consider the following equation where a is a real number and a > 1: ( ∗ ) a = x Which of the following equations must have the same number of rea…"
  },
  {
    "id": "2023-P2-Q7",
    "year": "2023",
    "paper": 2,
    "qNum": 7,
    "paperPage": 9,
    "workedPage": 9,
    "answer": "E",
    "topic": "coordinate",
    "reasoning": "logic",
    "tags": [
      "递推数列",
      "直线与斜率",
      "充要条件"
    ],
    "snippet": "The graph of the line ax + by = c is drawn, where a, b and c are real non-zero constants. Which one of the following is a necessary but not suffi…"
  },
  {
    "id": "2023-P2-Q8",
    "year": "2023",
    "paper": 2,
    "qNum": 8,
    "paperPage": 10,
    "workedPage": 10,
    "answer": "D",
    "topic": "geometry",
    "secondaryTopic": "coordinate",
    "reasoning": "reasoning_app",
    "tags": [
      "递推数列",
      "直线与斜率",
      "平面几何"
    ],
    "snippet": "A student draws a triangle that is acute-angled or obtuse-angled but not right-angled. The student counts the number of straight lines that divid…"
  },
  {
    "id": "2023-P2-Q9",
    "year": "2023",
    "paper": 2,
    "qNum": 9,
    "paperPage": 11,
    "workedPage": 11,
    "answer": "D",
    "topic": "sequences",
    "reasoning": "logic",
    "tags": [
      "等差数列",
      "递推数列",
      "统计量"
    ],
    "snippet": "Consider the following statement about a pentagon P: ( ∗ ) If at least one of the interior angles in P is 108°, then all the interior angles in P…"
  },
  {
    "id": "2023-P2-Q10",
    "year": "2023",
    "paper": 2,
    "qNum": 10,
    "paperPage": 12,
    "workedPage": 12,
    "answer": "A",
    "topic": "algebra",
    "reasoning": "proof_error",
    "tags": [
      "递推数列",
      "不等式",
      "充要条件"
    ],
    "snippet": "Here is an attempt to solve the inequality x – 2 x – 3 < 0 by completing the square: – 2 x – 3 < 0 I if and only if x – 2 x + 1 < 4 II if and onl…"
  },
  {
    "id": "2023-P2-Q11",
    "year": "2023",
    "paper": 2,
    "qNum": 11,
    "paperPage": 13,
    "workedPage": 13,
    "answer": "G",
    "topic": "number_stats",
    "reasoning": "logic",
    "tags": [
      "递推数列",
      "数论与整除",
      "充要条件"
    ],
    "snippet": "In this question, k is a positive integer. Consider the following theorem: If 2 + 1 is a prime, then k is a power of 2. ( ∗ ) Which of the follow…"
  },
  {
    "id": "2023-P2-Q12",
    "year": "2023",
    "paper": 2,
    "qNum": 12,
    "paperPage": 14,
    "workedPage": 14,
    "answer": "C",
    "topic": "trigonometry",
    "reasoning": "logic",
    "tags": [
      "三角函数",
      "递推数列",
      "充要条件"
    ],
    "snippet": "In this question, p is a real constant. The equation sin x cos x = p sin x has n distinct solutions in the range 0 ≤ x ≤ 2 π Which of the followi…"
  },
  {
    "id": "2023-P2-Q13",
    "year": "2023",
    "paper": 2,
    "qNum": 13,
    "paperPage": 15,
    "workedPage": 15,
    "answer": "C",
    "topic": "algebra",
    "reasoning": "logic",
    "tags": [
      "递推数列",
      "充要条件"
    ],
    "snippet": "Let x be a real number. Which one of the following statements is a sufficient condition for exactly three of the other four statements?"
  },
  {
    "id": "2023-P2-Q14",
    "year": "2023",
    "paper": 2,
    "qNum": 14,
    "paperPage": 16,
    "workedPage": 16,
    "answer": "F",
    "topic": "coordinate",
    "reasoning": "reasoning_app",
    "tags": [
      "递推数列",
      "直线与斜率"
    ],
    "snippet": "Three lines are given by the equations: ax + by + c = 0 bx + cy + a = 0 cx + ay + b = 0 where a, b and c are non-zero real numbers. Which one of …"
  },
  {
    "id": "2023-P2-Q15",
    "year": "2023",
    "paper": 2,
    "qNum": 15,
    "paperPage": 17,
    "workedPage": 17,
    "answer": "B",
    "topic": "sequences",
    "reasoning": "reasoning_app",
    "tags": [
      "等比数列",
      "递推数列"
    ],
    "snippet": "The base 10 number 0.03841 has the value 0 × 10 –1 + 3 × 10 –2 + 8 × 10 –3 + 4 × 10 –4 + 1 × 10 –5 = 0.03841 Similarly, the base 2 number 0.01101…"
  },
  {
    "id": "2023-P2-Q16",
    "year": "2023",
    "paper": 2,
    "qNum": 16,
    "paperPage": 18,
    "workedPage": 19,
    "answer": "B",
    "topic": "number_stats",
    "reasoning": "proof_strategy",
    "tags": [
      "递推数列",
      "数论与整除"
    ],
    "snippet": "A sequence is defined by: u 1 = a u 2 = b un +2 = un + un +1 for n ≥ 1 where a and b are positive integers. The highest common factor of a and b …"
  },
  {
    "id": "2023-P2-Q17",
    "year": "2023",
    "paper": 2,
    "qNum": 17,
    "paperPage": 19,
    "workedPage": 20,
    "answer": "F",
    "topic": "sequences",
    "secondaryTopic": "integration",
    "reasoning": "reasoning_app",
    "tags": [
      "定积分",
      "等比数列",
      "递推数列"
    ],
    "snippet": "The ceiling of x, written ⌈ x ⌉, is defined to be the value of x rounded up to the nearest integer. For example: ⌈ π ⌉ = 4, ⌈ 2.1 ⌉ = 3, ⌈ 8 ⌉ = …"
  },
  {
    "id": "2023-P2-Q18",
    "year": "2023",
    "paper": 2,
    "qNum": 18,
    "paperPage": 20,
    "workedPage": 21,
    "answer": "D",
    "topic": "algebra",
    "reasoning": "logic",
    "tags": [
      "递推数列",
      "充要条件"
    ],
    "snippet": "The equation x + bx + c = 0 has four distinct real roots if and only if which of the following conditions is satisfied?"
  },
  {
    "id": "2023-P2-Q19",
    "year": "2023",
    "paper": 2,
    "qNum": 19,
    "paperPage": 21,
    "workedPage": 22,
    "answer": "H",
    "topic": "differentiation",
    "reasoning": "reasoning_app",
    "tags": [
      "驻点与极值",
      "递推数列",
      "多项式"
    ],
    "snippet": "In this question, f ( x ) is a non-constant polynomial, and g ( x ) = x f ′ ( x ) f ( x ) = 0 for exactly M real values of x. g ( x ) = 0 for exa…"
  },
  {
    "id": "2023-P2-Q20",
    "year": "2023",
    "paper": 2,
    "qNum": 20,
    "paperPage": 22,
    "workedPage": 23,
    "answer": "D",
    "topic": "algebra",
    "secondaryTopic": "integration",
    "reasoning": "logic",
    "tags": [
      "定积分",
      "多项式",
      "逆否与否定命题"
    ],
    "snippet": "Let f be a polynomial with real coefficients. The integral I p, q where p < q is defined by I p, q = ( ) ( ) d f x f x x − 2 2 | | ( ) ( ) Which …"
  },
  {
    "id": "2022-P1-Q1",
    "year": "2022",
    "paper": 1,
    "qNum": 1,
    "paperPage": 3,
    "workedPage": 3,
    "answer": "C",
    "topic": "trigonometry",
    "tags": [
      "三角函数",
      "递推数列",
      "二次函数与判别式"
    ],
    "snippet": "How many real solutions are there to the equation 2 cos ș – 5 cos ș + 3 ൌ 0 in the interval 0  ș  2 ʌ?"
  },
  {
    "id": "2022-P1-Q2",
    "year": "2022",
    "paper": 1,
    "qNum": 2,
    "paperPage": 4,
    "workedPage": 4,
    "answer": "D",
    "topic": "coordinate",
    "tags": [
      "递推数列",
      "圆",
      "不等式"
    ],
    "snippet": "Find the complete set of values of p for which the equation x – 2 p x + y – 6 y – p + 8 p + 9 ൌ 0 describes a circle in the x y -plane."
  },
  {
    "id": "2022-P1-Q3",
    "year": "2022",
    "paper": 1,
    "qNum": 3,
    "paperPage": 5,
    "workedPage": 5,
    "answer": "F",
    "topic": "integration",
    "tags": [
      "定积分",
      "递推数列",
      "联立方程"
    ],
    "snippet": "Given the following statements about a function f • f Ǝ ( x ) ൌ a for all x • f (0) ൌ 1, f (1) ൌ 2 • f ( ) d x x ³ ൌ 1 find the value of a."
  },
  {
    "id": "2022-P1-Q4",
    "year": "2022",
    "paper": 1,
    "qNum": 4,
    "paperPage": 6,
    "workedPage": 6,
    "answer": "C",
    "topic": "trigonometry",
    "tags": [
      "扇形与弧长",
      "递推数列"
    ],
    "snippet": "r r + 3 These sectors of circles are similar. The arc length of the smaller sector is 6. The difference between the areas of the sectors is 21. F…"
  },
  {
    "id": "2022-P1-Q5",
    "year": "2022",
    "paper": 1,
    "qNum": 5,
    "paperPage": 7,
    "workedPage": 7,
    "answer": "H",
    "topic": "algebra",
    "secondaryTopic": "sequences",
    "tags": [
      "递推数列",
      "联立方程"
    ],
    "snippet": "The terms x n of a sequence follow the rule 1 n x + ൌ + + n n x p x q where p and q are real numbers. Given that x 1 ൌ 3, x 2 ൌ 5, and x 3 ൌ 7, f…"
  },
  {
    "id": "2022-P1-Q6",
    "year": "2022",
    "paper": 1,
    "qNum": 6,
    "paperPage": 8,
    "workedPage": 8,
    "answer": "F",
    "topic": "exp_log",
    "tags": [
      "定积分",
      "对数",
      "递推数列"
    ],
    "snippet": "Given that log 20 log 5 d x x ³ ൌ 2 log M what is the value of M?"
  },
  {
    "id": "2022-P1-Q7",
    "year": "2022",
    "paper": 1,
    "qNum": 7,
    "paperPage": 9,
    "workedPage": 9,
    "answer": "E",
    "topic": "integration",
    "tags": [
      "定积分",
      "曲线围成面积",
      "递推数列"
    ],
    "snippet": "Find the finite area enclosed between the line y ൌ 0 and the curve y ൌ x – 4 | x | – 12 D 108 E 144 F 288"
  },
  {
    "id": "2022-P1-Q8",
    "year": "2022",
    "paper": 1,
    "qNum": 8,
    "paperPage": 10,
    "workedPage": 10,
    "answer": "B",
    "topic": "sequences",
    "tags": [
      "等比数列",
      "递推数列"
    ],
    "snippet": "A geometric sequence has first term a and common ratio r, where a and r are positive integers and r is greater than 1. The sum of the first n ter…"
  },
  {
    "id": "2022-P1-Q9",
    "year": "2022",
    "paper": 1,
    "qNum": 9,
    "paperPage": 11,
    "workedPage": 11,
    "answer": "E",
    "topic": "trigonometry",
    "secondaryTopic": "algebra",
    "tags": [
      "三角函数",
      "递推数列",
      "二次函数与判别式"
    ],
    "snippet": "This question is about pairs of functions f and g that satisfy f ( x ) – g ( x ) ൌ 2 sin x f ( x ) g ( x ) ൌ cos for all real numbers x. Across a…"
  },
  {
    "id": "2022-P1-Q10",
    "year": "2022",
    "paper": 1,
    "qNum": 10,
    "paperPage": 12,
    "workedPage": 12,
    "answer": "C",
    "topic": "sequences",
    "tags": [
      "递推数列"
    ],
    "snippet": "A sequence of translations is applied to the graph of y ൌ x Which of the following graphs could be the result of this sequence of translations? I…"
  },
  {
    "id": "2022-P1-Q11",
    "year": "2022",
    "paper": 1,
    "qNum": 11,
    "paperPage": 13,
    "workedPage": 13,
    "answer": "A",
    "topic": "sequences",
    "secondaryTopic": "exp_log",
    "tags": [
      "对数",
      "等差数列",
      "递推数列"
    ],
    "snippet": "Evaluate ( ) 100 1– log 3 n n = ¦"
  },
  {
    "id": "2022-P1-Q12",
    "year": "2022",
    "paper": 1,
    "qNum": 12,
    "paperPage": 14,
    "workedPage": 14,
    "answer": "D",
    "topic": "algebra",
    "tags": [
      "递推数列",
      "二次函数与判别式"
    ],
    "snippet": "A family of quadratic curves is given by y k ൌ 2 2 2 – + + 4 + 3 2 2 k k x k § · ¨ ¸ © ¹ where k is any real number and y k is a function of x. A…"
  },
  {
    "id": "2022-P1-Q13",
    "year": "2022",
    "paper": 1,
    "qNum": 13,
    "paperPage": 15,
    "workedPage": 15,
    "answer": "A",
    "topic": "algebra",
    "tags": [
      "递推数列",
      "二次函数与判别式"
    ],
    "snippet": "Given that 3 3 3 3 2 2 + – a b b a § ·§ · ¨ ¸¨ ¸ © ¹© ¹ ൌ 2 where a and b are real numbers, what is the least value of a b?"
  },
  {
    "id": "2022-P1-Q14",
    "year": "2022",
    "paper": 1,
    "qNum": 14,
    "paperPage": 16,
    "workedPage": 16,
    "answer": "D",
    "topic": "coordinate",
    "tags": [
      "三角函数",
      "递推数列",
      "圆"
    ],
    "snippet": "A circle has centre O and radius 6. P, Q and R are points on the circumference with angle POQ  ʌ The area of the triangle POQ is 9 3 What is the…"
  },
  {
    "id": "2022-P1-Q15",
    "year": "2022",
    "paper": 1,
    "qNum": 15,
    "paperPage": 17,
    "workedPage": 18,
    "answer": "H",
    "topic": "differentiation",
    "tags": [
      "驻点与极值",
      "递推数列"
    ],
    "snippet": "A rectangle is drawn in the region enclosed by the curves p and q, where p ( x ) ൌ 8 – 2 x q ( x ) ൌ x – 2 such that the sides of the rectangle a…"
  },
  {
    "id": "2022-P1-Q16",
    "year": "2022",
    "paper": 1,
    "qNum": 16,
    "paperPage": 18,
    "workedPage": 19,
    "answer": "B",
    "topic": "algebra",
    "secondaryTopic": "trigonometry",
    "tags": [
      "三角函数",
      "递推数列",
      "二次函数与判别式"
    ],
    "snippet": "The solutions to 7 x – 6 x + 1 ൌ 0 are േ cos ș and േ cos ȕ. Which one of the following equations has solutions േ sin ș and േ sin ȕ?"
  },
  {
    "id": "2022-P1-Q17",
    "year": "2022",
    "paper": 1,
    "qNum": 17,
    "paperPage": 19,
    "workedPage": 20,
    "answer": "D",
    "topic": "geometry",
    "secondaryTopic": "coordinate",
    "tags": [
      "切线",
      "三角函数",
      "递推数列"
    ],
    "snippet": "30° x – 1 – x 2 + 6 x – 5 Find the complete set of values of x for which there are two non-congruent triangles with the side lengths and angle as…"
  },
  {
    "id": "2022-P1-Q18",
    "year": "2022",
    "paper": 1,
    "qNum": 18,
    "paperPage": 20,
    "workedPage": 21,
    "answer": "B",
    "topic": "differentiation",
    "secondaryTopic": "graphs",
    "tags": [
      "切线",
      "递推数列",
      "多项式"
    ],
    "snippet": "It is given that f ( x ) ൌ x ( x – 1) ( x – 2) g ( x ) ൌ – p ( x – q ) ( x – r ) where p, q and r are positive and q < r Find the set of values o…"
  },
  {
    "id": "2022-P1-Q19",
    "year": "2022",
    "paper": 1,
    "qNum": 19,
    "paperPage": 21,
    "workedPage": 23,
    "answer": "F",
    "topic": "coordinate",
    "tags": [
      "递推数列",
      "圆",
      "概率"
    ],
    "snippet": "Circle C 1 is defined as x + y ൌ 25"
  },
  {
    "id": "2022-P1-Q20",
    "year": "2022",
    "paper": 1,
    "qNum": 20,
    "paperPage": 22,
    "workedPage": 24,
    "answer": "B",
    "topic": "algebra",
    "tags": [
      "递推数列",
      "直线与斜率",
      "二次函数与判别式"
    ],
    "snippet": "n is the number of points of intersection of the graphs y ൌ | x – a | and y ൌ a | x – 1 | where a is a real number. What is the smallest value of…"
  },
  {
    "id": "2022-P2-Q1",
    "year": "2022",
    "paper": 2,
    "qNum": 1,
    "paperPage": 3,
    "workedPage": 3,
    "answer": "B",
    "topic": "differentiation",
    "reasoning": "logic",
    "tags": [
      "驻点与极值",
      "递推数列",
      "二次函数与判别式"
    ],
    "snippet": "Determine the number of stationary points on the curve with equation y ൌ 3 x + 4 x + 6 x – 5"
  },
  {
    "id": "2022-P2-Q2",
    "year": "2022",
    "paper": 2,
    "qNum": 2,
    "paperPage": 4,
    "workedPage": 4,
    "answer": "E",
    "topic": "sequences",
    "reasoning": "reasoning_app",
    "tags": [
      "二项式展开",
      "递推数列"
    ],
    "snippet": "Find the coefficient of the x term in the expansion of ( ) =0 1+ × x x ¦"
  },
  {
    "id": "2022-P2-Q3",
    "year": "2022",
    "paper": 2,
    "qNum": 3,
    "paperPage": 5,
    "workedPage": 5,
    "answer": "C",
    "topic": "number_stats",
    "reasoning": "proof_strategy",
    "tags": [
      "递推数列",
      "数论与整除",
      "反例证伪"
    ],
    "snippet": "Consider the following statement about the positive integer n if n is prime, then n + 2 is not prime Which of the following is a counterexample t…"
  },
  {
    "id": "2022-P2-Q4",
    "year": "2022",
    "paper": 2,
    "qNum": 4,
    "paperPage": 6,
    "workedPage": 6,
    "answer": "B",
    "topic": "coordinate",
    "reasoning": "reasoning_app",
    "tags": [
      "递推数列",
      "圆"
    ],
    "snippet": "The point P has coordinates ( p, q ), and the equation of a circle is + 2 f x + y + 2 g y + h ൌ 0 where f, g, h, p and q are all real constants. …"
  },
  {
    "id": "2022-P2-Q5",
    "year": "2022",
    "paper": 2,
    "qNum": 5,
    "paperPage": 7,
    "workedPage": 7,
    "answer": "F",
    "topic": "coordinate",
    "reasoning": "logic",
    "tags": [
      "递推数列",
      "直线与斜率",
      "函数图像"
    ],
    "snippet": "A straight line L passes through (1, 2). Let P be the statement if the y -intercept of L is negative, then the x -intercept of L is positive. Whi…"
  },
  {
    "id": "2022-P2-Q6",
    "year": "2022",
    "paper": 2,
    "qNum": 6,
    "paperPage": 8,
    "workedPage": 8,
    "answer": "C",
    "topic": "number_stats",
    "reasoning": "logic",
    "tags": [
      "单调性",
      "递推数列",
      "统计量"
    ],
    "snippet": "A list consists of n integers. Consider the following statements: P: n is odd. Q: The median of the list is one of the numbers in the list. Which…"
  },
  {
    "id": "2022-P2-Q7",
    "year": "2022",
    "paper": 2,
    "qNum": 7,
    "paperPage": 9,
    "workedPage": 9,
    "answer": "F",
    "topic": "number_stats",
    "secondaryTopic": "algebra",
    "reasoning": "proof_error",
    "tags": [
      "递推数列",
      "二次函数与判别式",
      "统计量"
    ],
    "snippet": "Consider the following claim: The difference between two consecutive positive cube numbers is always prime. Here is an attempted proof of this cl…"
  },
  {
    "id": "2022-P2-Q8",
    "year": "2022",
    "paper": 2,
    "qNum": 8,
    "paperPage": 10,
    "workedPage": 10,
    "answer": "C",
    "topic": "sequences",
    "reasoning": "proof_strategy",
    "tags": [
      "等差数列",
      "递推数列"
    ],
    "snippet": "A selection, S, of n terms is taken from the arithmetic sequence 1, 4, 7, 10, …, 70. Consider the following statement: ( ) ∗ There are two distin…"
  },
  {
    "id": "2022-P2-Q9",
    "year": "2022",
    "paper": 2,
    "qNum": 9,
    "paperPage": 11,
    "workedPage": 11,
    "answer": "A",
    "topic": "algebra",
    "reasoning": "proof_strategy",
    "tags": [
      "递推数列"
    ],
    "snippet": "Consider the following statement: ( ∗ ) For all real numbers x, if x < k then x < k What is the complete set of values of k for which ( ∗ ) is tr…"
  },
  {
    "id": "2022-P2-Q10",
    "year": "2022",
    "paper": 2,
    "qNum": 10,
    "paperPage": 12,
    "workedPage": 12,
    "answer": "G",
    "topic": "algebra",
    "reasoning": "proof_strategy",
    "tags": [
      "递推数列",
      "反例证伪"
    ],
    "snippet": "Which of the following statements is/are true? I For all real numbers x and for all positive integers n, x < n II For all real numbers x, there e…"
  },
  {
    "id": "2022-P2-Q11",
    "year": "2022",
    "paper": 2,
    "qNum": 11,
    "paperPage": 13,
    "workedPage": 13,
    "answer": "C",
    "topic": "geometry",
    "reasoning": "logic",
    "tags": [
      "递推数列",
      "平面几何",
      "充要条件"
    ],
    "snippet": "S R O Q P x y x z The diagram shows a kite PQRS whose diagonals meet at O. OP ൌ x OQ ൌ y OR ൌ x OS ൌ z Which of the following is necessary and su…"
  },
  {
    "id": "2022-P2-Q12",
    "year": "2022",
    "paper": 2,
    "qNum": 12,
    "paperPage": 14,
    "workedPage": 14,
    "answer": "F",
    "topic": "integration",
    "reasoning": "reasoning_app",
    "tags": [
      "递推数列"
    ],
    "snippet": "Place the following integrals in order of size, starting with the smallest. P ൌ 2 d ³ Q ൌ 2 d ³ R ൌ ( ) 2 d ³"
  },
  {
    "id": "2022-P2-Q13",
    "year": "2022",
    "paper": 2,
    "qNum": 13,
    "paperPage": 15,
    "workedPage": 15,
    "answer": "E",
    "topic": "coordinate",
    "reasoning": "reasoning_app",
    "tags": [
      "递推数列",
      "直线与斜率"
    ],
    "snippet": "Consider the statement ( ∗ ) about a real number x: ( ∗ ) There exists a real number y such that x – x y + y is negative. For how many real value…"
  },
  {
    "id": "2022-P2-Q14",
    "year": "2022",
    "paper": 2,
    "qNum": 14,
    "paperPage": 16,
    "workedPage": 16,
    "answer": "D",
    "topic": "algebra",
    "reasoning": "logic",
    "tags": [
      "递推数列",
      "不等式",
      "充要条件"
    ],
    "snippet": "Consider the two inequalities: + 5 x < +11 x +11 x < +1 x Which one of the following is correct?"
  },
  {
    "id": "2022-P2-Q15",
    "year": "2022",
    "paper": 2,
    "qNum": 15,
    "paperPage": 17,
    "workedPage": 17,
    "answer": "F",
    "topic": "exp_log",
    "reasoning": "reasoning_app",
    "tags": [
      "对数",
      "递推数列"
    ],
    "snippet": "The real numbers x, y and z are all greater than 1, and satisfy the equations log x y ൌ z and log y z ൌ x Which one of the following equations fo…"
  },
  {
    "id": "2022-P2-Q16",
    "year": "2022",
    "paper": 2,
    "qNum": 16,
    "paperPage": 18,
    "workedPage": 18,
    "answer": "D",
    "topic": "algebra",
    "reasoning": "proof_strategy",
    "tags": [
      "递推数列",
      "不等式",
      "反例证伪"
    ],
    "snippet": "In this question, a 1, …, a 100 and b 1, …, b 100 and c 1, …, c 100 are three sequences of integers such that a n  b n + c n for each n. Which o…"
  },
  {
    "id": "2022-P2-Q17",
    "year": "2022",
    "paper": 2,
    "qNum": 17,
    "paperPage": 19,
    "workedPage": 19,
    "answer": "E",
    "topic": "algebra",
    "secondaryTopic": "differentiation",
    "reasoning": "logic",
    "tags": [
      "驻点与极值",
      "递推数列",
      "多项式"
    ],
    "snippet": "A student answered the following question: a and b are non-zero real numbers. Prove that the equation x + a x + b ൌ 0 has three distinct real roo…"
  },
  {
    "id": "2022-P2-Q18",
    "year": "2022",
    "paper": 2,
    "qNum": 18,
    "paperPage": 20,
    "workedPage": 20,
    "answer": "E",
    "topic": "trigonometry",
    "reasoning": "reasoning_app",
    "tags": [
      "三角函数",
      "递推数列"
    ],
    "snippet": "P, Q, R and S show the graphs of y ൌ (cos x ) cos x, y ൌ (sin x ) sin x, y ൌ ( cos x ) sin x and y ൌ (sin x ) cos x for 0 < x < ʌ in some order. …"
  },
  {
    "id": "2022-P2-Q19",
    "year": "2022",
    "paper": 2,
    "qNum": 19,
    "paperPage": 21,
    "workedPage": 21,
    "answer": "B",
    "topic": "coordinate",
    "secondaryTopic": "geometry",
    "reasoning": "logic",
    "tags": [
      "三角函数",
      "递推数列",
      "圆"
    ],
    "snippet": "A polygon has n vertices, where n  3. It has the following properties: • Every vertex of the polygon lies on the circumference of a circle C. • …"
  },
  {
    "id": "2022-P2-Q20",
    "year": "2022",
    "paper": 2,
    "qNum": 20,
    "paperPage": 22,
    "workedPage": 23,
    "answer": "E",
    "topic": "trigonometry",
    "reasoning": "reasoning_app",
    "tags": [
      "三角函数",
      "递推数列",
      "直线与斜率"
    ],
    "snippet": "The functions f 1 to f 5 are defined on the real numbers by f 1 ( x ) ൌ cos x f 2 ( x ) ൌ sin (cos x ) f 3 ( x ) ൌ cos (sin (cos x )) f 4 ( x ) ൌ…"
  },
  {
    "id": "2021-P1-Q1",
    "year": "2021",
    "paper": 1,
    "qNum": 1,
    "paperPage": 3,
    "workedPage": 3,
    "answer": "F",
    "topic": "coordinate",
    "tags": [
      "递推数列",
      "圆",
      "垂直平分线"
    ],
    "snippet": "Two circles have the same radius. The centre of one circle is (–2, 1). The centre of the other circle is (3, –2). The circles intersect at two di…"
  },
  {
    "id": "2021-P1-Q2",
    "year": "2021",
    "paper": 1,
    "qNum": 2,
    "paperPage": 4,
    "workedPage": 4,
    "answer": "F",
    "topic": "differentiation",
    "tags": [
      "驻点与极值",
      "递推数列",
      "充要条件"
    ],
    "snippet": "The curve y = x − 6 x + 3 has turning points at x = α and x = β, where β > α. Find \u0002 β − 6 x + 3 d x α"
  },
  {
    "id": "2021-P1-Q3",
    "year": "2021",
    "paper": 1,
    "qNum": 3,
    "paperPage": 5,
    "workedPage": 5,
    "answer": "G",
    "topic": "sequences",
    "tags": [
      "等差数列",
      "等比数列",
      "递推数列"
    ],
    "snippet": "An arithmetic progression and a convergent geometric progression each have first term The sum of the second terms of the two progressions is The …"
  },
  {
    "id": "2021-P1-Q4",
    "year": "2021",
    "paper": 1,
    "qNum": 4,
    "paperPage": 6,
    "workedPage": 6,
    "answer": "B",
    "topic": "algebra",
    "tags": [
      "递推数列",
      "二次函数与判别式",
      "充要条件"
    ],
    "snippet": "Find the minimum value of the function 2 2 x − 2 x +3 + 4 A B − 16 − 12 − 8 \u0019"
  },
  {
    "id": "2021-P1-Q5",
    "year": "2021",
    "paper": 1,
    "qNum": 5,
    "paperPage": 7,
    "workedPage": 7,
    "answer": "F",
    "topic": "algebra",
    "tags": [
      "递推数列",
      "二次函数与判别式"
    ],
    "snippet": "The function f is such that \u0003 f( m )f( n ) if mn is a multiple of 3 f( mn ) = mn if mn is not a multiple of 3 for all positive integers m and n. …"
  },
  {
    "id": "2021-P1-Q6",
    "year": "2021",
    "paper": 1,
    "qNum": 6,
    "paperPage": 8,
    "workedPage": 8,
    "answer": "D",
    "topic": "trigonometry",
    "tags": [
      "三角函数",
      "递推数列"
    ],
    "snippet": "The function f is given by cos x + 3 f( x ) = 7 + 5 cos x − sin 2 x Find the positive difference between the maximum and the minimum values of f(…"
  },
  {
    "id": "2021-P1-Q7",
    "year": "2021",
    "paper": 1,
    "qNum": 7,
    "paperPage": 9,
    "workedPage": 9,
    "answer": "G",
    "topic": "graphs",
    "secondaryTopic": "algebra",
    "tags": [
      "递推数列",
      "联立方程",
      "不等式"
    ],
    "snippet": "The function f is such that f(0) = 0, and x f( x ) > 0 for all non-zero values of x. It is given that \u0002 2 f( x ) d x = 4 − 2 \u0002 2 | f( x ) | d x =…"
  },
  {
    "id": "2021-P1-Q8",
    "year": "2021",
    "paper": 1,
    "qNum": 8,
    "paperPage": 10,
    "workedPage": 10,
    "answer": "A",
    "topic": "algebra",
    "tags": [
      "递推数列",
      "直线与斜率",
      "二次函数与判别式"
    ],
    "snippet": "The line y = 2 x + 3 meets the curve y = x + bx + c at exactly one point. The line y = 4 x − 2 also meets the curve y = x 2 + bx + c at exactly o…"
  },
  {
    "id": "2021-P1-Q9",
    "year": "2021",
    "paper": 1,
    "qNum": 9,
    "paperPage": 11,
    "workedPage": 11,
    "answer": "C",
    "topic": "integration",
    "tags": [
      "曲线围成面积",
      "递推数列",
      "函数图像"
    ],
    "snippet": "Find the area enclosed by the graph of | x | + | y | = 1 A B 1 C 2 D 4 1 √ E 2 F 2 G 2 2 \u0014\u0014"
  },
  {
    "id": "2021-P1-Q10",
    "year": "2021",
    "paper": 1,
    "qNum": 10,
    "paperPage": 12,
    "workedPage": 12,
    "answer": "B",
    "topic": "integration",
    "secondaryTopic": "exp_log",
    "tags": [
      "梯形法则",
      "对数",
      "递推数列"
    ],
    "snippet": "Use the trapezium rule with 3 strips to estimate \u0002 2 2 log 10 x d x"
  },
  {
    "id": "2021-P1-Q11",
    "year": "2021",
    "paper": 1,
    "qNum": 11,
    "paperPage": 13,
    "workedPage": 13,
    "answer": "A",
    "topic": "differentiation",
    "tags": [
      "单调性",
      "递推数列"
    ],
    "snippet": "The function f is given by f( x ) = x 7 ( x 2 − x + 1) Find the fraction of the interval 0 < x < 1 for which f( x ) is decreasing. \u0014\u0016"
  },
  {
    "id": "2021-P1-Q12",
    "year": "2021",
    "paper": 1,
    "qNum": 12,
    "paperPage": 14,
    "workedPage": 14,
    "answer": "E",
    "topic": "algebra",
    "tags": [
      "递推数列"
    ],
    "snippet": "The minimum value of the function x − p x is − 9 p is a real number. Find the minimum value of the function x − px + 6"
  },
  {
    "id": "2021-P1-Q13",
    "year": "2021",
    "paper": 1,
    "qNum": 13,
    "paperPage": 15,
    "workedPage": 15,
    "answer": "C",
    "topic": "algebra",
    "tags": [
      "递推数列"
    ],
    "snippet": "The function f is such that, for every integer n \u0002 n +1 f( x ) d x = n + 1 Evaluate 8 \u0005 \u0002 \u0006 \u0004 r f( x ) d x 0 r =1"
  },
  {
    "id": "2021-P1-Q14",
    "year": "2021",
    "paper": 1,
    "qNum": 14,
    "paperPage": 16,
    "workedPage": 16,
    "answer": "B",
    "topic": "trigonometry",
    "secondaryTopic": "graphs",
    "tags": [
      "三角函数",
      "递推数列",
      "二次函数与判别式"
    ],
    "snippet": "This question uses radians. Find the number of distinct values of x that satisfy the equation ( x + 1)(3 − x ) = 2(1 − cos( πx ))"
  },
  {
    "id": "2021-P1-Q15",
    "year": "2021",
    "paper": 1,
    "qNum": 15,
    "paperPage": 17,
    "workedPage": 18,
    "answer": "C",
    "topic": "integration",
    "secondaryTopic": "graphs",
    "tags": [
      "曲线围成面积",
      "递推数列",
      "直线与斜率"
    ],
    "snippet": "The diagram shows the graph of y = f( x ). y 0 1 2 3 4 x The graph consists of alternating straight-line segments of gradient 1 and − 1 and conti…"
  },
  {
    "id": "2021-P1-Q16",
    "year": "2021",
    "paper": 1,
    "qNum": 16,
    "paperPage": 18,
    "workedPage": 19,
    "answer": "B",
    "topic": "algebra",
    "tags": [
      "二项式展开",
      "递推数列"
    ],
    "snippet": "Consider the expansion of ( a + bx ) n The third term, in ascending powers of x, is 105 x 2 The fourth term, in ascending powers of x, is 210 x 3…"
  },
  {
    "id": "2021-P1-Q17",
    "year": "2021",
    "paper": 1,
    "qNum": 17,
    "paperPage": 19,
    "workedPage": 20,
    "answer": "A",
    "topic": "coordinate",
    "tags": [
      "三角函数",
      "递推数列",
      "圆"
    ],
    "snippet": "Which of the following sketches shows the graph of sin( x + y ) = where x 2 + y 2 ≤ 8 π? y y"
  },
  {
    "id": "2021-P1-Q18",
    "year": "2021",
    "paper": 1,
    "qNum": 18,
    "paperPage": 20,
    "workedPage": 21,
    "answer": "B",
    "topic": "algebra",
    "tags": [
      "递推数列",
      "二次函数与判别式",
      "函数图像"
    ],
    "snippet": "The curve with equation x = y − 6 y + 11 is rotated 90 o clockwise about the point P to give the curve C. P has x -coordinate − 2 and y -coordina…"
  },
  {
    "id": "2021-P1-Q19",
    "year": "2021",
    "paper": 1,
    "qNum": 19,
    "paperPage": 21,
    "workedPage": 22,
    "answer": "B",
    "topic": "trigonometry",
    "tags": [
      "单调性",
      "三角函数",
      "递推数列"
    ],
    "snippet": "The equation \b 3 cos θ sin × 60 o = has exactly three solutions in the range 0 ≤ θ ≤ x What is the range of all possible values of x?"
  },
  {
    "id": "2021-P1-Q20",
    "year": "2021",
    "paper": 1,
    "qNum": 20,
    "paperPage": 22,
    "workedPage": 23,
    "answer": "D",
    "topic": "coordinate",
    "tags": [
      "对数",
      "递推数列",
      "圆"
    ],
    "snippet": "Find the length of the curve with equation 2 log 10 ( x − y ) = log 10 (2 − 2 x ) + log 10 ( y + 5)"
  },
  {
    "id": "2021-P2-Q1",
    "year": "2021",
    "paper": 2,
    "qNum": 1,
    "paperPage": 3,
    "workedPage": 3,
    "answer": "D",
    "topic": "integration",
    "reasoning": "reasoning_app",
    "tags": [
      "定积分",
      "递推数列"
    ],
    "snippet": "Find the value of ∫ 4 ( √ x + x 2 ) d x"
  },
  {
    "id": "2021-P2-Q2",
    "year": "2021",
    "paper": 2,
    "qNum": 2,
    "paperPage": 4,
    "workedPage": 4,
    "answer": "E",
    "topic": "coordinate",
    "reasoning": "reasoning_app",
    "tags": [
      "递推数列",
      "垂直平分线",
      "直线与斜率"
    ],
    "snippet": "A (0, 2) and C (4, 0) are opposite vertices of the square ABCD. What is the equation of the straight line through B and D?"
  },
  {
    "id": "2021-P2-Q3",
    "year": "2021",
    "paper": 2,
    "qNum": 3,
    "paperPage": 5,
    "workedPage": 5,
    "answer": "C",
    "topic": "number_stats",
    "reasoning": "reasoning_app",
    "tags": [
      "递推数列",
      "概率",
      "数论与整除"
    ],
    "snippet": "A student is chosen at random from a class. Each student is equally likely to be chosen. Which of the following conditions is/are necessary for t…"
  },
  {
    "id": "2021-P2-Q4",
    "year": "2021",
    "paper": 2,
    "qNum": 4,
    "paperPage": 6,
    "workedPage": 6,
    "answer": "C",
    "topic": "algebra",
    "reasoning": "proof_strategy",
    "tags": [
      "递推数列",
      "反例证伪"
    ],
    "snippet": "Consider the following claim about positive integers a, b and c: if a is a factor of bc, then a is a factor of b or a is a factor of c Which of t…"
  },
  {
    "id": "2021-P2-Q5",
    "year": "2021",
    "paper": 2,
    "qNum": 5,
    "paperPage": 7,
    "workedPage": 7,
    "answer": "B",
    "topic": "trigonometry",
    "reasoning": "proof_error",
    "tags": [
      "三角函数",
      "递推数列",
      "证明步骤找错"
    ],
    "snippet": "On which line is the first error in the following argument?"
  },
  {
    "id": "2021-P2-Q6",
    "year": "2021",
    "paper": 2,
    "qNum": 6,
    "paperPage": 8,
    "workedPage": 8,
    "answer": "D",
    "topic": "differentiation",
    "secondaryTopic": "algebra",
    "reasoning": "logic",
    "tags": [
      "驻点与极值",
      "递推数列",
      "多项式"
    ],
    "snippet": "Consider the following two statements about the polynomial f( x ): P: f( x ) = 0 for exactly three real values of x Q: f ′ ( x ) = 0 for exactly …"
  },
  {
    "id": "2021-P2-Q7",
    "year": "2021",
    "paper": 2,
    "qNum": 7,
    "paperPage": 9,
    "workedPage": 10,
    "answer": "B",
    "topic": "coordinate",
    "reasoning": "reasoning_app",
    "tags": [
      "递推数列",
      "圆",
      "直线与斜率"
    ],
    "snippet": "A circle has equation ( x − 9) + ( y + 2) = 4"
  },
  {
    "id": "2021-P2-Q8",
    "year": "2021",
    "paper": 2,
    "qNum": 8,
    "paperPage": 10,
    "workedPage": 11,
    "answer": "C",
    "topic": "differentiation",
    "secondaryTopic": "graphs",
    "reasoning": "logic",
    "tags": [
      "驻点与极值",
      "递推数列",
      "多项式"
    ],
    "snippet": "Consider the following statement about the polynomial p( x ), where a and b are real numbers with a < b: ( ∗ ) There exists a number c with a < c…"
  },
  {
    "id": "2021-P2-Q9",
    "year": "2021",
    "paper": 2,
    "qNum": 9,
    "paperPage": 11,
    "workedPage": 12,
    "answer": "C",
    "topic": "algebra",
    "reasoning": "proof_strategy",
    "tags": [
      "递推数列",
      "二次函数与判别式",
      "多项式"
    ],
    "snippet": "Consider the following statements about a polynomial f( x ): I f( x ) = px 3 + qx 2 + rx + s, where p \u0004 = 0. II There is a real number t for whic…"
  },
  {
    "id": "2021-P2-Q10",
    "year": "2021",
    "paper": 2,
    "qNum": 10,
    "paperPage": 12,
    "workedPage": 13,
    "answer": "E",
    "topic": "sequences",
    "secondaryTopic": "number_stats",
    "reasoning": "proof_strategy",
    "tags": [
      "递推数列",
      "数论与整除",
      "反例证伪"
    ],
    "snippet": "The first seven terms of a sequence of positive integers are: u 1 = 15 u 2 = 21 u 3 = 30 u 4 = 37 u 5 = 44 u 6 = 51 u 7 = 59 Consider the followi…"
  },
  {
    "id": "2021-P2-Q11",
    "year": "2021",
    "paper": 2,
    "qNum": 11,
    "paperPage": 13,
    "workedPage": 14,
    "answer": "C",
    "topic": "coordinate",
    "reasoning": "proof_error",
    "tags": [
      "递推数列",
      "不等式",
      "逆否与否定命题"
    ],
    "snippet": "A student attempts to solve the following problem, where a and b are non-zero real numbers: Show that if a 2 − 4 b 3 ≥ 0 then there exist real nu…"
  },
  {
    "id": "2021-P2-Q12",
    "year": "2021",
    "paper": 2,
    "qNum": 12,
    "paperPage": 14,
    "workedPage": 15,
    "answer": "B",
    "topic": "integration",
    "secondaryTopic": "differentiation",
    "reasoning": "proof_strategy",
    "tags": [
      "定积分",
      "曲线围成面积",
      "递推数列"
    ],
    "snippet": "Which of the following statements about polynomials f and g is/are true? I If f( x ) ≥ g( x ) for all x ≥ 0, then ∫ x 0 f( t ) d t ≥ ∫ x 0 g( t )…"
  },
  {
    "id": "2021-P2-Q13",
    "year": "2021",
    "paper": 2,
    "qNum": 13,
    "paperPage": 15,
    "workedPage": 16,
    "answer": "A",
    "topic": "algebra",
    "reasoning": "proof_strategy",
    "tags": [
      "递推数列",
      "二次函数与判别式",
      "不等式"
    ],
    "snippet": "A region R in the ( x, y )-plane is defined by the simultaneous inequalities y − x < 3 y − x < 1 Which of the following statements is/are true fo…"
  },
  {
    "id": "2021-P2-Q14",
    "year": "2021",
    "paper": 2,
    "qNum": 14,
    "paperPage": 16,
    "workedPage": 17,
    "answer": "C",
    "topic": "exp_log",
    "secondaryTopic": "algebra",
    "reasoning": "logic",
    "tags": [
      "对数",
      "递推数列",
      "联立方程"
    ],
    "snippet": "Consider the following simultaneous equations, where p is a real number: p 2 + log 2 y = 2 + log 2 y = 1 What is the complete range of p for whic…"
  },
  {
    "id": "2021-P2-Q15",
    "year": "2021",
    "paper": 2,
    "qNum": 15,
    "paperPage": 17,
    "workedPage": 18,
    "answer": "B",
    "topic": "coordinate",
    "reasoning": "logic",
    "tags": [
      "切线",
      "递推数列",
      "圆"
    ],
    "snippet": "A circle has equation x + ax + y + by + c = 0 where a, b and c are non-zero real constants. Which one of the following is a necessary and suffici…"
  },
  {
    "id": "2021-P2-Q16",
    "year": "2021",
    "paper": 2,
    "qNum": 16,
    "paperPage": 18,
    "workedPage": 19,
    "answer": "E",
    "topic": "coordinate",
    "secondaryTopic": "algebra",
    "reasoning": "reasoning_app",
    "tags": [
      "切线",
      "递推数列",
      "直线与斜率"
    ],
    "snippet": "p and q are real numbers, and the equation x | x | = px + q has exactly k distinct real solutions for x. Which one of the following is the comple…"
  },
  {
    "id": "2021-P2-Q17",
    "year": "2021",
    "paper": 2,
    "qNum": 17,
    "paperPage": 19,
    "workedPage": 21,
    "answer": "F",
    "topic": "exp_log",
    "reasoning": "reasoning_app",
    "tags": [
      "对数",
      "递推数列",
      "函数图像"
    ],
    "snippet": "Consider the following functions defined for x > 1: f( x ) = log 2 log 2 g( x ) = log 2 log 2 x Which one of the following is true for all values…"
  },
  {
    "id": "2021-P2-Q18",
    "year": "2021",
    "paper": 2,
    "qNum": 18,
    "paperPage": 20,
    "workedPage": 22,
    "answer": "C",
    "topic": "geometry",
    "secondaryTopic": "trigonometry",
    "reasoning": "reasoning_app",
    "tags": [
      "三角函数",
      "递推数列",
      "平面几何"
    ],
    "snippet": "A student chooses two distinct real numbers x and y with 0 < x < y < 1. The student then attempts to draw a triangle ABC with: AB = 1 sin A = x s…"
  },
  {
    "id": "2021-P2-Q19",
    "year": "2021",
    "paper": 2,
    "qNum": 19,
    "paperPage": 21,
    "workedPage": 24,
    "answer": "F",
    "topic": "trigonometry",
    "reasoning": "proof_error",
    "tags": [
      "三角函数",
      "递推数列",
      "函数图像"
    ],
    "snippet": "The angle θ can take any of the values 1 ◦, 2 ◦, 3 ◦,..., 359 ◦, 360 ◦. For how many of these values of θ is it true that sin θ 1 + sin θ 1 − sin…"
  },
  {
    "id": "2021-P2-Q20",
    "year": "2021",
    "paper": 2,
    "qNum": 20,
    "paperPage": 22,
    "workedPage": 25,
    "answer": "E",
    "topic": "integration",
    "secondaryTopic": "graphs",
    "reasoning": "reasoning_app",
    "tags": [
      "定积分",
      "曲线围成面积",
      "递推数列"
    ],
    "snippet": "A sequence of functions f 1, f 2, f 3,... is defined by f 1 ( x ) = | x | f n +1 ( x ) = | f n ( x ) + x | for n ≥ 1 Find the value of ∫ 1 − 1 f …"
  },
  {
    "id": "2020-P1-Q1",
    "year": "2020",
    "paper": 1,
    "qNum": 1,
    "paperPage": 3,
    "workedPage": 3,
    "answer": "C",
    "topic": "differentiation",
    "tags": [
      "递推数列"
    ],
    "snippet": "Which of the following is an expression for the first derivative with respect to x of x 3 − 5 x 2 2 x"
  },
  {
    "id": "2020-P1-Q2",
    "year": "2020",
    "paper": 1,
    "qNum": 2,
    "paperPage": 4,
    "workedPage": 4,
    "answer": "C",
    "topic": "algebra",
    "tags": [
      "递推数列",
      "因式与余式定理"
    ],
    "snippet": "(2 x + 1) and ( x − 2) are factors of 2 x + px + q What is the value of 2 p + q?"
  },
  {
    "id": "2020-P1-Q3",
    "year": "2020",
    "paper": 1,
    "qNum": 3,
    "paperPage": 5,
    "workedPage": 5,
    "answer": "B",
    "topic": "algebra",
    "tags": [
      "递推数列",
      "不等式"
    ],
    "snippet": "Find the complete set of values of x for which ( x + 4)( x + 3)(1 − x ) > 0 and ( x + 2)( x − 2) < 0"
  },
  {
    "id": "2020-P1-Q4",
    "year": "2020",
    "paper": 1,
    "qNum": 4,
    "paperPage": 6,
    "workedPage": 6,
    "answer": "D",
    "topic": "sequences",
    "tags": [
      "等差数列",
      "等比数列",
      "递推数列"
    ],
    "snippet": "The 1 st, 2 nd and 3 rd terms of a geometric progression are also the 1 st, 4 th and 6 th terms, respectively, of an arithmetic progression. The …"
  },
  {
    "id": "2020-P1-Q5",
    "year": "2020",
    "paper": 1,
    "qNum": 5,
    "paperPage": 7,
    "workedPage": 7,
    "answer": "A",
    "topic": "algebra",
    "tags": [
      "递推数列"
    ],
    "snippet": "The curve S has equation y = px 2 + 6 x − q where p and q are constants. S has a line of symmetry at x = − 4 and touches the x -axis at exactly o…"
  },
  {
    "id": "2020-P1-Q6",
    "year": "2020",
    "paper": 1,
    "qNum": 6,
    "paperPage": 8,
    "workedPage": 8,
    "answer": "C",
    "topic": "algebra",
    "tags": [
      "递推数列",
      "二次函数与判别式"
    ],
    "snippet": "Find the maximum value of the function f( x ) = 5 2 x − 4(5 x ) + 7 D 3 E 4 F 7"
  },
  {
    "id": "2020-P1-Q7",
    "year": "2020",
    "paper": 1,
    "qNum": 7,
    "paperPage": 9,
    "workedPage": 9,
    "answer": "A",
    "topic": "algebra",
    "tags": [
      "递推数列",
      "联立方程"
    ],
    "snippet": "Given that 2 3 x = 8 ( y +3) and ( x +1) = 16 ( y +1) 8 ( y +3) what is the value of x + y?"
  },
  {
    "id": "2020-P1-Q8",
    "year": "2020",
    "paper": 1,
    "qNum": 8,
    "paperPage": 10,
    "workedPage": 10,
    "answer": "D",
    "topic": "differentiation",
    "secondaryTopic": "algebra",
    "tags": [
      "驻点与极值",
      "递推数列",
      "二次函数与判别式"
    ],
    "snippet": "The function f is defined for all real x as f( x ) = ( p − x )( x + 2) Find the complete set of values of p for which the maximum value of f( x )…"
  },
  {
    "id": "2020-P1-Q9",
    "year": "2020",
    "paper": 1,
    "qNum": 9,
    "paperPage": 11,
    "workedPage": 11,
    "answer": "C",
    "topic": "algebra",
    "tags": [
      "递推数列",
      "二次函数与判别式"
    ],
    "snippet": "The quadratic expression x − 14 x + 9 factorises as ( x − α )( x − β ), where α and β are positive real numbers. Which quadratic expression can b…"
  },
  {
    "id": "2020-P1-Q10",
    "year": "2020",
    "paper": 1,
    "qNum": 10,
    "paperPage": 12,
    "workedPage": 12,
    "answer": "A",
    "topic": "graphs",
    "secondaryTopic": "sequences",
    "tags": [
      "递推数列",
      "图像变换",
      "函数图像"
    ],
    "snippet": "The following sequence of transformations is applied to the curve y = 4 x 1. Translation by − 5 2. Reflection in the x -axis 3. Stretch parallel …"
  },
  {
    "id": "2020-P1-Q11",
    "year": "2020",
    "paper": 1,
    "qNum": 11,
    "paperPage": 13,
    "workedPage": 13,
    "answer": "E",
    "topic": "integration",
    "secondaryTopic": "algebra",
    "tags": [
      "定积分",
      "递推数列",
      "二次函数与判别式"
    ],
    "snippet": "The quadratic function shown passes through (2, 0) and ( q, 0), where q > 2. 2 q What is the value of q such that the area of region R equals the…"
  },
  {
    "id": "2020-P1-Q12",
    "year": "2020",
    "paper": 1,
    "qNum": 12,
    "paperPage": 14,
    "workedPage": 14,
    "answer": "D",
    "topic": "trigonometry",
    "tags": [
      "三角函数",
      "递推数列",
      "函数图像"
    ],
    "snippet": "How many real solutions are there to the equation 3 cos x = √ where x is in radians?"
  },
  {
    "id": "2020-P1-Q13",
    "year": "2020",
    "paper": 1,
    "qNum": 13,
    "paperPage": 15,
    "workedPage": 15,
    "answer": "F",
    "topic": "sequences",
    "tags": [
      "二项式展开",
      "递推数列"
    ],
    "snippet": "Find the coefficient of x y in the expansion of (1 + x + y )"
  },
  {
    "id": "2020-P1-Q14",
    "year": "2020",
    "paper": 1,
    "qNum": 14,
    "paperPage": 16,
    "workedPage": 16,
    "answer": "E",
    "topic": "integration",
    "secondaryTopic": "algebra",
    "tags": [
      "定积分",
      "曲线围成面积",
      "递推数列"
    ],
    "snippet": "The area enclosed between the line y = mx and the curve y = x is 6. What is the value of m?"
  },
  {
    "id": "2020-P1-Q15",
    "year": "2020",
    "paper": 1,
    "qNum": 15,
    "paperPage": 17,
    "workedPage": 17,
    "answer": "C",
    "topic": "exp_log",
    "tags": [
      "对数",
      "递推数列",
      "二次函数与判别式"
    ],
    "snippet": "Find the positive difference between the two real values of x for which (log 2 x ) + 12 log 2 )) 2 − 2 = 0"
  },
  {
    "id": "2020-P1-Q16",
    "year": "2020",
    "paper": 1,
    "qNum": 16,
    "paperPage": 18,
    "workedPage": 18,
    "answer": "C",
    "topic": "coordinate",
    "tags": [
      "切线",
      "三角函数",
      "递推数列"
    ],
    "snippet": "The circle C 1 has equation ( x + 2) + ( y − 1) = 3 The circle C 2 has equation ( x − 4) 2 + ( y − 1) 2 = 3 The straight line l is a tangent to b…"
  },
  {
    "id": "2020-P1-Q17",
    "year": "2020",
    "paper": 1,
    "qNum": 17,
    "paperPage": 19,
    "workedPage": 19,
    "answer": "A",
    "topic": "algebra",
    "secondaryTopic": "graphs",
    "tags": [
      "递推数列",
      "二次函数与判别式",
      "函数图像"
    ],
    "snippet": "Find the complete set of values of m in terms of c such that the graphs of y = mx + c and y = x have two points of intersection."
  },
  {
    "id": "2020-P1-Q18",
    "year": "2020",
    "paper": 1,
    "qNum": 18,
    "paperPage": 20,
    "workedPage": 20,
    "answer": "A",
    "topic": "trigonometry",
    "tags": [
      "三角函数",
      "递推数列",
      "函数图像"
    ],
    "snippet": "Find the number of solutions and the sum of the solutions of the equation 1 − 2 cos 2 x = | cos x | where 0 ≤ x ≤ 180 ◦"
  },
  {
    "id": "2020-P1-Q19",
    "year": "2020",
    "paper": 1,
    "qNum": 19,
    "paperPage": 21,
    "workedPage": 21,
    "answer": "E",
    "topic": "algebra",
    "tags": [
      "递推数列",
      "二次函数与判别式"
    ],
    "snippet": "Find the lowest positive integer for which x − 52 x − 52 is positive."
  },
  {
    "id": "2020-P1-Q20",
    "year": "2020",
    "paper": 1,
    "qNum": 20,
    "paperPage": 22,
    "workedPage": 22,
    "answer": "C",
    "topic": "algebra",
    "tags": [
      "递推数列",
      "二次函数与判别式",
      "平面几何"
    ],
    "snippet": "For how many values of a is the equation ( x − a )( x − x + a ) = 0 satisfied by exactly two distinct values of x?"
  },
  {
    "id": "2020-P2-Q1",
    "year": "2020",
    "paper": 2,
    "qNum": 1,
    "paperPage": 3,
    "workedPage": 3,
    "answer": "E",
    "topic": "algebra",
    "reasoning": "reasoning_app",
    "tags": [
      "递推数列",
      "二次函数与判别式"
    ],
    "snippet": "Find the complete set of values of k for which the line y = x − 2 crosses or touches the curve y = x 2 + kx + 2"
  },
  {
    "id": "2020-P2-Q2",
    "year": "2020",
    "paper": 2,
    "qNum": 2,
    "paperPage": 4,
    "workedPage": 4,
    "answer": "F",
    "topic": "trigonometry",
    "reasoning": "reasoning_app",
    "tags": [
      "三角函数",
      "递推数列",
      "函数图像"
    ],
    "snippet": "Given that tan θ = 2 and 180 ◦ < θ < 360 ◦, find the value of cos θ B − D − F − H −"
  },
  {
    "id": "2020-P2-Q3",
    "year": "2020",
    "paper": 2,
    "qNum": 3,
    "paperPage": 5,
    "workedPage": 5,
    "answer": "C",
    "topic": "number_stats",
    "reasoning": "proof_error",
    "tags": [
      "递推数列",
      "数论与整除",
      "证明步骤找错"
    ],
    "snippet": "A student makes the following claim: For all integers n, the expression 4 9 n + 1 − 3 n − 1 is divisible by 3. Here is the student’s argument: 9 …"
  },
  {
    "id": "2020-P2-Q4",
    "year": "2020",
    "paper": 2,
    "qNum": 4,
    "paperPage": 6,
    "workedPage": 6,
    "answer": "G",
    "topic": "number_stats",
    "reasoning": "proof_strategy",
    "tags": [
      "递推数列",
      "数论与整除",
      "反例证伪"
    ],
    "snippet": "Consider the following statement: Every positive integer N that is greater than 6 can be written as the sum of two non-prime integers that are gr…"
  },
  {
    "id": "2020-P2-Q5",
    "year": "2020",
    "paper": 2,
    "qNum": 5,
    "paperPage": 7,
    "workedPage": 7,
    "answer": "A",
    "topic": "graphs",
    "reasoning": "reasoning_app",
    "tags": [
      "递推数列"
    ],
    "snippet": "Which one of the following shows the graph of y = x 1 + 2 x (Dotted lines indicate asymptotes.)"
  },
  {
    "id": "2020-P2-Q6",
    "year": "2020",
    "paper": 2,
    "qNum": 6,
    "paperPage": 8,
    "workedPage": 8,
    "answer": "A",
    "topic": "integration",
    "reasoning": "proof_strategy",
    "tags": [
      "定积分",
      "曲线围成面积",
      "三角函数"
    ],
    "snippet": "The function f( x ) is defined for all real values of x. Which of the following conditions on f( x ) is/are necessary to ensure that ∫ 0 − 5 f( x…"
  },
  {
    "id": "2020-P2-Q7",
    "year": "2020",
    "paper": 2,
    "qNum": 7,
    "paperPage": 9,
    "workedPage": 9,
    "answer": "H",
    "topic": "geometry",
    "reasoning": "logic",
    "tags": [
      "递推数列",
      "充要条件"
    ],
    "snippet": "Consider the following conditions on a parallelogram P QRS, labelled anticlockwise: I length of P Q = length of QR II The diagonal P R intersects…"
  },
  {
    "id": "2020-P2-Q8",
    "year": "2020",
    "paper": 2,
    "qNum": 8,
    "paperPage": 10,
    "workedPage": 10,
    "answer": "E",
    "topic": "algebra",
    "reasoning": "proof_strategy",
    "tags": [
      "递推数列",
      "反例证伪"
    ],
    "snippet": "A student is asked to prove whether the following statement ( ∗ ) is true or false: ( ∗ ) For all real numbers a and b, | a + b | < | a | + | b |…"
  },
  {
    "id": "2020-P2-Q9",
    "year": "2020",
    "paper": 2,
    "qNum": 9,
    "paperPage": 11,
    "workedPage": 11,
    "answer": "F",
    "topic": "trigonometry",
    "reasoning": "reasoning_app",
    "tags": [
      "三角函数",
      "递推数列"
    ],
    "snippet": "A student wishes to evaluate the function f( x ) = x sin x, where x is in radians, but has a calculator that only works in degrees. What could th…"
  },
  {
    "id": "2020-P2-Q10",
    "year": "2020",
    "paper": 2,
    "qNum": 10,
    "paperPage": 12,
    "workedPage": 12,
    "answer": "F",
    "topic": "algebra",
    "reasoning": "proof_strategy",
    "tags": [
      "递推数列",
      "不等式",
      "反例证伪"
    ],
    "snippet": "The real numbers a, b, c and d satisfy both 0 < a + b < c + d 0 < a + c < b + d Which of the following inequalities must be true? I a < d II b < …"
  },
  {
    "id": "2020-P2-Q11",
    "year": "2020",
    "paper": 2,
    "qNum": 11,
    "paperPage": 13,
    "workedPage": 13,
    "answer": "G",
    "topic": "algebra",
    "reasoning": "reasoning_app",
    "tags": [
      "递推数列"
    ],
    "snippet": "A spiral line is drawn as shown. x y − 5 − 4 − 3 − 2 − 1 0 1 2 3 4 5 − 5 − 4 − 3 − 2 − 1 This spiral pattern continues indefinitely. Which one of…"
  },
  {
    "id": "2020-P2-Q12",
    "year": "2020",
    "paper": 2,
    "qNum": 12,
    "paperPage": 14,
    "workedPage": 14,
    "answer": "D",
    "topic": "integration",
    "reasoning": "logic",
    "tags": [
      "梯形法则",
      "定积分",
      "递推数列"
    ],
    "snippet": "Which one of A – F correctly completes the following statement? Given that a < b, and f( x ) > 0 for all x with a < x < b, the trapezium rule pro…"
  },
  {
    "id": "2020-P2-Q13",
    "year": "2020",
    "paper": 2,
    "qNum": 13,
    "paperPage": 15,
    "workedPage": 15,
    "answer": "D",
    "topic": "integration",
    "reasoning": "reasoning_app",
    "tags": [
      "定积分",
      "递推数列",
      "不等式"
    ],
    "snippet": "f( x ) is a function for which ∫ 3 ( f( x ) ) 2 d x + ∫ 3 f( x ) d x = ∫ 1 f( x ) d x Which of the following claims about f( x ) is/are necessari…"
  },
  {
    "id": "2020-P2-Q14",
    "year": "2020",
    "paper": 2,
    "qNum": 14,
    "paperPage": 16,
    "workedPage": 16,
    "answer": "A",
    "topic": "sequences",
    "reasoning": "logic",
    "tags": [
      "等差数列",
      "递推数列",
      "充要条件"
    ],
    "snippet": "An arithmetic sequence T has first term a and common difference d, where a and d are non-zero integers. Property P is: For some positive integer …"
  },
  {
    "id": "2020-P2-Q15",
    "year": "2020",
    "paper": 2,
    "qNum": 15,
    "paperPage": 17,
    "workedPage": 18,
    "answer": "D",
    "topic": "trigonometry",
    "secondaryTopic": "sequences",
    "reasoning": "logic",
    "tags": [
      "三角函数",
      "递推数列",
      "充要条件"
    ],
    "snippet": "Which one of the following is a necessary and sufficient condition for n ∑ k =1 to be true?"
  },
  {
    "id": "2020-P2-Q16",
    "year": "2020",
    "paper": 2,
    "qNum": 16,
    "paperPage": 18,
    "workedPage": 19,
    "answer": "D",
    "topic": "integration",
    "reasoning": "proof_error",
    "tags": [
      "定积分",
      "递推数列",
      "多项式"
    ],
    "snippet": "The Fundamental Theorem of Calculus (FTC) tells us that for any polynomial f: d x (∫ x 0 f( t ) d t = f( x )"
  },
  {
    "id": "2020-P2-Q17",
    "year": "2020",
    "paper": 2,
    "qNum": 17,
    "paperPage": 19,
    "workedPage": 20,
    "answer": "E",
    "topic": "number_stats",
    "reasoning": "reasoning_app",
    "tags": [
      "单调性",
      "递推数列",
      "统计量"
    ],
    "snippet": "A set of six distinct integers is split into two sets of three. The first set of three integers has a mean of 10 and a median of 8. The second se…"
  },
  {
    "id": "2020-P2-Q18",
    "year": "2020",
    "paper": 2,
    "qNum": 18,
    "paperPage": 20,
    "workedPage": 21,
    "answer": "G",
    "topic": "algebra",
    "reasoning": "proof_strategy",
    "tags": [
      "递推数列",
      "二次函数与判别式",
      "多项式"
    ],
    "snippet": "In this question, f( x ) = ax + bx + cx + d and g( x ) = px + qx + rx + s are cubic polynomials. If f ( x ) − g ( x ) > 0 for every real x, which…"
  },
  {
    "id": "2020-P2-Q19",
    "year": "2020",
    "paper": 2,
    "qNum": 19,
    "paperPage": 21,
    "workedPage": 22,
    "answer": "E",
    "topic": "geometry",
    "reasoning": "reasoning_app",
    "tags": [
      "递推数列"
    ],
    "snippet": "Nine people are sitting in the squares of a 3 by 3 grid, one in each square, as shown. Two people are called neighbours if they are sitting in sq…"
  },
  {
    "id": "2020-P2-Q20",
    "year": "2020",
    "paper": 2,
    "qNum": 20,
    "paperPage": 22,
    "workedPage": 24,
    "answer": "C",
    "topic": "geometry",
    "reasoning": "logic",
    "tags": [
      "递推数列",
      "平面几何",
      "充要条件"
    ],
    "snippet": "x is a real number and f is a function. Given that exactly one of the following statements is true, which one is it?"
  },
  {
    "id": "2019-P1-Q1",
    "year": "2019",
    "paper": 1,
    "qNum": 1,
    "paperPage": 3,
    "workedPage": 3,
    "answer": "A",
    "topic": "differentiation",
    "tags": [
      "驻点与极值",
      "递推数列",
      "二次函数与判别式"
    ],
    "snippet": "f( x ) is a quadratic function in x. The graph of y = f( x ) passes through the point (1, − 1) and has a turning point at ( − 1, 3). Find an expr…"
  },
  {
    "id": "2019-P1-Q2",
    "year": "2019",
    "paper": 1,
    "qNum": 2,
    "paperPage": 4,
    "workedPage": 4,
    "answer": "A",
    "topic": "sequences",
    "secondaryTopic": "algebra",
    "tags": [
      "递推数列",
      "二次函数与判别式",
      "函数图像"
    ],
    "snippet": "Find the complete set of values of the real constant k for which the expression + kx + 2 x + 1 − 2 k is positive for all real values of x."
  },
  {
    "id": "2019-P1-Q3",
    "year": "2019",
    "paper": 1,
    "qNum": 3,
    "paperPage": 5,
    "workedPage": 5,
    "answer": "E",
    "topic": "sequences",
    "tags": [
      "二项式展开",
      "递推数列"
    ],
    "snippet": "Find the coefficient of x in the expression: (1 + x ) + (1 + x ) + (1 + x ) + (1 + x ) + · · · + (1 + x ) + (1 + x )"
  },
  {
    "id": "2019-P1-Q4",
    "year": "2019",
    "paper": 1,
    "qNum": 4,
    "paperPage": 6,
    "workedPage": 6,
    "answer": "C",
    "topic": "sequences",
    "tags": [
      "递推数列"
    ],
    "snippet": "The sequence x n is given by: x 1 = 10 x n +1 = √ x n for n ≥ 1 What is the value of x 100? [Note that a b c means a ( b c ) ]"
  },
  {
    "id": "2019-P1-Q5",
    "year": "2019",
    "paper": 1,
    "qNum": 5,
    "paperPage": 7,
    "workedPage": 7,
    "answer": "E",
    "topic": "sequences",
    "tags": [
      "等比数列",
      "递推数列"
    ],
    "snippet": "S is a geometric sequence. The sum of the first 6 terms of S is equal to 9 times the sum of the first 3 terms of S. The 7 th term of S is 360. Fi…"
  },
  {
    "id": "2019-P1-Q6",
    "year": "2019",
    "paper": 1,
    "qNum": 6,
    "paperPage": 8,
    "workedPage": 8,
    "answer": "C",
    "topic": "coordinate",
    "tags": [
      "切线",
      "递推数列",
      "圆"
    ],
    "snippet": "The circles with equations ( x + 4) + ( y + 1) = 64 and ( x − 8) + ( y − 4) = r where r > 0 have exactly one point in common. Find the difference…"
  },
  {
    "id": "2019-P1-Q7",
    "year": "2019",
    "paper": 1,
    "qNum": 7,
    "paperPage": 9,
    "workedPage": 9,
    "answer": "F",
    "topic": "differentiation",
    "tags": [
      "递推数列",
      "直线与斜率"
    ],
    "snippet": "A curve has equation y = (2 q − x )(2 qx + 3) The gradient of the curve at x = − 1 is a function of q. Find the value of q which minimises the gr…"
  },
  {
    "id": "2019-P1-Q8",
    "year": "2019",
    "paper": 1,
    "qNum": 8,
    "paperPage": 10,
    "workedPage": 10,
    "answer": "E",
    "topic": "integration",
    "tags": [
      "梯形法则",
      "定积分",
      "曲线围成面积"
    ],
    "snippet": "The function f is such that 0 < f( x ) < 1 for 0 ≤ x ≤ 1. The trapezium rule with n equal intervals is used to estimate ∫ 1 0 f( x ) d x and prod…"
  },
  {
    "id": "2019-P1-Q9",
    "year": "2019",
    "paper": 1,
    "qNum": 9,
    "paperPage": 11,
    "workedPage": 11,
    "answer": "D",
    "topic": "integration",
    "tags": [
      "定积分",
      "曲线围成面积",
      "递推数列"
    ],
    "snippet": "p is a positive constant. Find the area enclosed between the curves y = p x and x = p 3 p 2 − 2 p 2 3 p 2 − p p 4 p 4 3 p 3 − 2 p 4 3 p − p G 2 p…"
  },
  {
    "id": "2019-P1-Q10",
    "year": "2019",
    "paper": 1,
    "qNum": 10,
    "paperPage": 12,
    "workedPage": 12,
    "answer": "F",
    "topic": "integration",
    "tags": [
      "定积分",
      "递推数列"
    ],
    "snippet": "Evaluate ∫ 3 − 1 | x | (1 − x ) d x A B − C 16 D − E 11 F −"
  },
  {
    "id": "2019-P1-Q11",
    "year": "2019",
    "paper": 1,
    "qNum": 11,
    "paperPage": 13,
    "workedPage": 13,
    "answer": "H",
    "topic": "exp_log",
    "tags": [
      "对数",
      "递推数列",
      "二次函数与判别式"
    ],
    "snippet": "Find the sum of the real values of x that satisfy the simultaneous equations: log 3 ( xy ) = 1 (log 3 x )(log 3 y ) = − 3 B 1 C 3 D 3 E 9 1 F 9 G…"
  },
  {
    "id": "2019-P1-Q12",
    "year": "2019",
    "paper": 1,
    "qNum": 12,
    "paperPage": 14,
    "workedPage": 14,
    "answer": "C",
    "topic": "integration",
    "tags": [
      "递推数列"
    ],
    "snippet": "It is given that d V d t = 24 π ( t − 1) (1 + √ t ) for t ≥ 1 and V = 7 when t = 1. Find the value of V when t = 9."
  },
  {
    "id": "2019-P1-Q13",
    "year": "2019",
    "paper": 1,
    "qNum": 13,
    "paperPage": 15,
    "workedPage": 15,
    "answer": "B",
    "topic": "trigonometry",
    "tags": [
      "三角函数",
      "递推数列",
      "二次函数与判别式"
    ],
    "snippet": "Find the maximum value of sin x − 4 × 2 sin x + 17 for real x. E 65 F There is no maximum value."
  },
  {
    "id": "2019-P1-Q14",
    "year": "2019",
    "paper": 1,
    "qNum": 14,
    "paperPage": 16,
    "workedPage": 16,
    "answer": "B",
    "topic": "trigonometry",
    "secondaryTopic": "algebra",
    "tags": [
      "三角函数",
      "递推数列",
      "联立方程"
    ],
    "snippet": "x satisfies the simultaneous equations sin 2 x + √ 3 cos 2 x = − 1 and √ 3 sin 2 x − cos 2 x = where 0 ◦ ≤ x ≤ 360 ◦. Find the sum of the possibl…"
  },
  {
    "id": "2019-P1-Q15",
    "year": "2019",
    "paper": 1,
    "qNum": 15,
    "paperPage": 17,
    "workedPage": 17,
    "answer": "A",
    "topic": "exp_log",
    "tags": [
      "对数",
      "递推数列",
      "二次函数与判别式"
    ],
    "snippet": "Find the real non-zero solution to the equation 2 (9 x ) 8 (3 x )"
  },
  {
    "id": "2019-P1-Q16",
    "year": "2019",
    "paper": 1,
    "qNum": 16,
    "paperPage": 18,
    "workedPage": 18,
    "answer": "C",
    "topic": "integration",
    "tags": [
      "定积分",
      "曲线围成面积",
      "递推数列"
    ],
    "snippet": "Given that ∫ 1 f( x ) d x + 5 ∫ 2 f( x ) d x = 14 and ∫ 1 f( x + 1) d x = 6 find the value of ∫ 2 f( x ) d x"
  },
  {
    "id": "2019-P1-Q17",
    "year": "2019",
    "paper": 1,
    "qNum": 17,
    "paperPage": 19,
    "workedPage": 19,
    "answer": "C",
    "topic": "trigonometry",
    "secondaryTopic": "graphs",
    "tags": [
      "三角函数",
      "递推数列",
      "不等式"
    ],
    "snippet": "Find the fraction of the interval 0 ≤ θ ≤ π for which the inequality sin(2 θ ) − ) ( sin θ − cos θ ≥ 0 is satisfied. E 7 G 5"
  },
  {
    "id": "2019-P1-Q18",
    "year": "2019",
    "paper": 1,
    "qNum": 18,
    "paperPage": 20,
    "workedPage": 20,
    "answer": "B",
    "topic": "coordinate",
    "tags": [
      "法线",
      "递推数列",
      "直线与斜率"
    ],
    "snippet": "Find the shortest distance between the curve y = x + 4 and the line y = 2 x − 2."
  },
  {
    "id": "2019-P1-Q19",
    "year": "2019",
    "paper": 1,
    "qNum": 19,
    "paperPage": 21,
    "workedPage": 22,
    "answer": "C",
    "topic": "trigonometry",
    "tags": [
      "三角函数",
      "递推数列"
    ],
    "snippet": "Find the value of 90 ∑ k =0 sin(10 + 90 k ) ◦"
  },
  {
    "id": "2019-P1-Q20",
    "year": "2019",
    "paper": 1,
    "qNum": 20,
    "paperPage": 22,
    "workedPage": 23,
    "answer": "E",
    "topic": "differentiation",
    "tags": [
      "驻点与极值",
      "多项式"
    ],
    "snippet": "What is the complete range of values of k for which the curves with equations y = x − 12 x y = k − ( x − 2) intersect at three distinct points, o…"
  },
  {
    "id": "2019-P2-Q1",
    "year": "2019",
    "paper": 2,
    "qNum": 1,
    "paperPage": 3,
    "workedPage": 3,
    "answer": "E",
    "topic": "sequences",
    "reasoning": "reasoning_app",
    "tags": [
      "二项式展开",
      "递推数列"
    ],
    "snippet": "Find the coefficient of the x term in the expansion of x ( 2 x + ) 6"
  },
  {
    "id": "2019-P2-Q2",
    "year": "2019",
    "paper": 2,
    "qNum": 2,
    "paperPage": 4,
    "workedPage": 4,
    "answer": "C",
    "topic": "algebra",
    "reasoning": "reasoning_app",
    "tags": [
      "递推数列"
    ],
    "snippet": "(2 x + 1) and ( x − 2) are factors of 2 x + px + q. What is the value of 2 p + q?"
  },
  {
    "id": "2019-P2-Q3",
    "year": "2019",
    "paper": 2,
    "qNum": 3,
    "paperPage": 5,
    "workedPage": 5,
    "answer": "A",
    "topic": "algebra",
    "reasoning": "proof_strategy",
    "tags": [
      "递推数列"
    ],
    "snippet": "a, b and c are real numbers. Given that ab = ac, which of the following statements must be true? I a = 0 II b = 0 or c = 0 III b = c"
  },
  {
    "id": "2019-P2-Q4",
    "year": "2019",
    "paper": 2,
    "qNum": 4,
    "paperPage": 6,
    "workedPage": 6,
    "answer": "D",
    "topic": "number_stats",
    "reasoning": "proof_strategy",
    "tags": [
      "递推数列",
      "数论与整除",
      "反例证伪"
    ],
    "snippet": "Consider the following conjecture: If N is a positive integer that consists of the digit 1 followed by an odd number of 0 digits and then a final…"
  },
  {
    "id": "2019-P2-Q5",
    "year": "2019",
    "paper": 2,
    "qNum": 5,
    "paperPage": 7,
    "workedPage": 7,
    "answer": "B",
    "topic": "number_stats",
    "reasoning": "logic",
    "tags": [
      "递推数列",
      "数论与整除",
      "充要条件"
    ],
    "snippet": "Consider the following statement about the positive integers a, b and n: ( ∗ ): ab is divisible by n The condition ‘either a or b is divisible by…"
  },
  {
    "id": "2019-P2-Q6",
    "year": "2019",
    "paper": 2,
    "qNum": 6,
    "paperPage": 8,
    "workedPage": 8,
    "answer": "D",
    "topic": "trigonometry",
    "reasoning": "proof_error",
    "tags": [
      "三角函数",
      "递推数列",
      "证明步骤找错"
    ],
    "snippet": "A student attempts to solve the equation cos x + sin x tan x = 2 sin x − 1 in the range 0 ≤ x ≤ 2 π. The student’s attempt is as follows: cos x +…"
  },
  {
    "id": "2019-P2-Q7",
    "year": "2019",
    "paper": 2,
    "qNum": 7,
    "paperPage": 9,
    "workedPage": 9,
    "answer": "B",
    "topic": "number_stats",
    "reasoning": "proof_strategy",
    "tags": [
      "递推数列",
      "统计量",
      "反例证伪"
    ],
    "snippet": "For which one of the following statements can the fact that 12 + 16 = 20 be used to produce a counterexample?"
  },
  {
    "id": "2019-P2-Q8",
    "year": "2019",
    "paper": 2,
    "qNum": 8,
    "paperPage": 10,
    "workedPage": 10,
    "answer": "E",
    "topic": "algebra",
    "reasoning": "proof_strategy",
    "tags": [
      "递推数列",
      "不等式"
    ],
    "snippet": "a, b and c are real numbers with a < b < c < 0 Which of the following statements must be true? I ac < ab < a 2 II b ( c + a ) > 0 >"
  },
  {
    "id": "2019-P2-Q9",
    "year": "2019",
    "paper": 2,
    "qNum": 9,
    "paperPage": 11,
    "workedPage": 11,
    "answer": "D",
    "topic": "algebra",
    "reasoning": "reasoning_app",
    "tags": [
      "递推数列"
    ],
    "snippet": "A large circular table has 40 chairs round it. What is the smallest number of people who can be sitting at the table already such that the next p…"
  },
  {
    "id": "2019-P2-Q10",
    "year": "2019",
    "paper": 2,
    "qNum": 10,
    "paperPage": 12,
    "workedPage": 12,
    "answer": "A",
    "topic": "geometry",
    "reasoning": "logic",
    "tags": [
      "递推数列",
      "函数图像",
      "统计量"
    ],
    "snippet": "P QRS is a quadrilateral, labelled anticlockwise. Which one of the following is a necessary but not sufficient condition for P QRS to be a parall…"
  },
  {
    "id": "2019-P2-Q11",
    "year": "2019",
    "paper": 2,
    "qNum": 11,
    "paperPage": 13,
    "workedPage": 14,
    "answer": "A",
    "topic": "sequences",
    "reasoning": "proof_strategy",
    "tags": [
      "等差数列",
      "递推数列"
    ],
    "snippet": "An arithmetic series has n terms, all of which are integers. The sum of the series is 20. Which of the following statements must be true? I The f…"
  },
  {
    "id": "2019-P2-Q12",
    "year": "2019",
    "paper": 2,
    "qNum": 12,
    "paperPage": 14,
    "workedPage": 15,
    "answer": "F",
    "topic": "number_stats",
    "reasoning": "reasoning_app",
    "tags": [
      "递推数列",
      "概率"
    ],
    "snippet": "Most students in a large college study Mathematics. A teacher chooses three different students at random, one after the other. Consider these thr…"
  },
  {
    "id": "2019-P2-Q13",
    "year": "2019",
    "paper": 2,
    "qNum": 13,
    "paperPage": 15,
    "workedPage": 16,
    "answer": "D",
    "topic": "integration",
    "reasoning": "reasoning_app",
    "tags": [
      "梯形法则",
      "定积分",
      "三角函数"
    ],
    "snippet": "A student approximates the integral ∫ b a sin x d x using the trapezium rule with 4 strips. The resulting approximation is an overestimate. Which…"
  },
  {
    "id": "2019-P2-Q14",
    "year": "2019",
    "paper": 2,
    "qNum": 14,
    "paperPage": 16,
    "workedPage": 18,
    "answer": "B",
    "topic": "algebra",
    "reasoning": "logic",
    "tags": [
      "单调性",
      "递推数列",
      "二次函数与判别式"
    ],
    "snippet": "Consider the following statements about the polynomial p( x ), where a < b: I p( a ) ≤ p( b ) II p ′ ( a ) ≤ p ′ ( b ) III p ′′ ( a ) ≤ p ′′ ( b …"
  },
  {
    "id": "2019-P2-Q15",
    "year": "2019",
    "paper": 2,
    "qNum": 15,
    "paperPage": 17,
    "workedPage": 19,
    "answer": "B",
    "topic": "exp_log",
    "reasoning": "reasoning_app",
    "tags": [
      "对数",
      "递推数列",
      "联立方程"
    ],
    "snippet": "The numbers a, b and c are each greater than 1. The following logarithms are all to the same base: log( ab c ) = 7 log( a ) = 11 log( a ) = 15 Wh…"
  },
  {
    "id": "2019-P2-Q16",
    "year": "2019",
    "paper": 2,
    "qNum": 16,
    "paperPage": 18,
    "workedPage": 20,
    "answer": "F",
    "topic": "algebra",
    "reasoning": "reasoning_app",
    "tags": [
      "递推数列",
      "二次函数与判别式",
      "不等式"
    ],
    "snippet": "The graph of the quadratic y = px + qx + p where p > 0, intersects the x -axis at two distinct points. In which one of the following graphs does …"
  },
  {
    "id": "2019-P2-Q17",
    "year": "2019",
    "paper": 2,
    "qNum": 17,
    "paperPage": 19,
    "workedPage": 21,
    "answer": "D",
    "topic": "algebra",
    "reasoning": "logic",
    "tags": [
      "递推数列",
      "充要条件"
    ],
    "snippet": "A multiple-choice test question offered the following four options relating to a certain statement:"
  },
  {
    "id": "2019-P2-Q18",
    "year": "2019",
    "paper": 2,
    "qNum": 18,
    "paperPage": 20,
    "workedPage": 22,
    "answer": "E",
    "topic": "graphs",
    "reasoning": "proof_strategy",
    "tags": [
      "递推数列",
      "不等式",
      "图像变换"
    ],
    "snippet": "Consider the following inequality: ( ∗ ): a | x | + 1 ≤ | x − 2 | where a is a real constant. Which one of the following describes the complete s…"
  },
  {
    "id": "2019-P2-Q19",
    "year": "2019",
    "paper": 2,
    "qNum": 19,
    "paperPage": 21,
    "workedPage": 24,
    "answer": "E",
    "topic": "algebra",
    "reasoning": "reasoning_app",
    "tags": [
      "递推数列"
    ],
    "snippet": "Find the value of the expression √ 8 − 4 √ 2 + 1 + √ 9 − 12 √ 2 + 8 26 − 16 B 4 2 − 4 C − 2 D 4 − 4 E 2 26 − 4 G 1"
  },
  {
    "id": "2019-P2-Q20",
    "year": "2019",
    "paper": 2,
    "qNum": 20,
    "paperPage": 22,
    "workedPage": 25,
    "answer": "B",
    "topic": "graphs",
    "reasoning": "logic",
    "tags": [
      "三角函数",
      "递推数列",
      "图像变换"
    ],
    "snippet": "When the graph of the function y = f( x ), defined on the real numbers, is reflected in the y -axis and then translated by 2 units in the negativ…"
  },
  {
    "id": "2018-P1-Q1",
    "year": "2018",
    "paper": 1,
    "qNum": 1,
    "paperPage": 3,
    "workedPage": 4,
    "answer": "D",
    "topic": "integration",
    "tags": [
      "定积分",
      "递推数列"
    ],
    "snippet": "Find the value of ∫ 4 3 − 2 x x √ x d x"
  },
  {
    "id": "2018-P1-Q2",
    "year": "2018",
    "paper": 1,
    "qNum": 2,
    "paperPage": 4,
    "workedPage": 5,
    "answer": "C",
    "topic": "sequences",
    "tags": [
      "等差数列",
      "递推数列"
    ],
    "snippet": "An arithmetic progression has first term a and common difference d. The sum of the first 5 terms is equal to the sum of the first 8 terms. Which …"
  },
  {
    "id": "2018-P1-Q3",
    "year": "2018",
    "paper": 1,
    "qNum": 3,
    "paperPage": 5,
    "workedPage": 6,
    "answer": "E",
    "topic": "coordinate",
    "tags": [
      "递推数列",
      "圆",
      "函数图像"
    ],
    "snippet": "Find the shortest distance between the two circles with equations: ( x + 2) 2 + ( y − 3) 2 = 18 ( x − 7) + ( y + 6) = 2"
  },
  {
    "id": "2018-P1-Q4",
    "year": "2018",
    "paper": 1,
    "qNum": 4,
    "paperPage": 6,
    "workedPage": 7,
    "answer": "G",
    "topic": "algebra",
    "tags": [
      "递推数列",
      "二次函数与判别式",
      "联立方程"
    ],
    "snippet": "Consider the simultaneous equations 3 x + 2 xy = 4 x + y = a where a is a real constant. Find the complete set of values of a for which the equat…"
  },
  {
    "id": "2018-P1-Q5",
    "year": "2018",
    "paper": 1,
    "qNum": 5,
    "paperPage": 7,
    "workedPage": 8,
    "answer": "D",
    "topic": "algebra",
    "tags": [
      "递推数列",
      "因式与余式定理"
    ],
    "snippet": "The function f is defined by f( x ) = x + ax + bx + c. a, b and c take the values 1, 2 and 3 with no two of them being equal and not necessarily …"
  },
  {
    "id": "2018-P1-Q6",
    "year": "2018",
    "paper": 1,
    "qNum": 6,
    "paperPage": 8,
    "workedPage": 9,
    "answer": "E",
    "topic": "trigonometry",
    "tags": [
      "三角函数",
      "递推数列",
      "函数图像"
    ],
    "snippet": "Find the number of solutions of the equation x sin 2 x = cos 2 x with 0 ≤ x ≤ 2 π."
  },
  {
    "id": "2018-P1-Q7",
    "year": "2018",
    "paper": 1,
    "qNum": 7,
    "paperPage": 9,
    "workedPage": 10,
    "answer": "A",
    "topic": "algebra",
    "tags": [
      "二项式展开",
      "递推数列"
    ],
    "snippet": "The non-zero constant k is chosen so that the coefficients of x in the expansions of (1 + kx 2 ) 7 and ( k + x ) 10 are equal. What is the value …"
  },
  {
    "id": "2018-P1-Q8",
    "year": "2018",
    "paper": 1,
    "qNum": 8,
    "paperPage": 10,
    "workedPage": 11,
    "answer": "D",
    "topic": "sequences",
    "tags": [
      "等比数列",
      "递推数列",
      "联立方程"
    ],
    "snippet": "The sum to infinity of a geometric progression is 6. The sum to infinity of the squares of each term in the progression is 12. Find the sum to in…"
  },
  {
    "id": "2018-P1-Q9",
    "year": "2018",
    "paper": 1,
    "qNum": 9,
    "paperPage": 11,
    "workedPage": 12,
    "answer": "B",
    "topic": "differentiation",
    "secondaryTopic": "algebra",
    "tags": [
      "驻点与极值",
      "递推数列",
      "多项式"
    ],
    "snippet": "Find the complete set of values of the constant c for which the cubic equation 2 x 3 − 3 x 2 − 12 x + c = 0 has three distinct real solutions."
  },
  {
    "id": "2018-P1-Q10",
    "year": "2018",
    "paper": 1,
    "qNum": 10,
    "paperPage": 12,
    "workedPage": 13,
    "answer": "E",
    "topic": "algebra",
    "tags": [
      "递推数列",
      "不等式"
    ],
    "snippet": "x and y satisfy | 2 − x | ≤ 6 and | y + 2 | ≤ 4. What is the greatest possible value of | xy |?"
  },
  {
    "id": "2018-P1-Q11",
    "year": "2018",
    "paper": 1,
    "qNum": 11,
    "paperPage": 13,
    "workedPage": 14,
    "answer": "C",
    "topic": "differentiation",
    "tags": [
      "切线",
      "法线",
      "递推数列"
    ],
    "snippet": "The line y = mx + 5, where m > 0, is normal to the curve y = 10 − x at the point ( p, q ). What is the value of p? B − C 3 D − 3 F −"
  },
  {
    "id": "2018-P1-Q12",
    "year": "2018",
    "paper": 1,
    "qNum": 12,
    "paperPage": 14,
    "workedPage": 15,
    "answer": "F",
    "topic": "integration",
    "tags": [
      "定积分",
      "曲线围成面积",
      "递推数列"
    ],
    "snippet": "A curve has equation y = f( x ), where f( x ) = x ( x − p )( x − q )( r − x ) with 0 < p < q < r. You are given that: ∫ r f( x ) d x = 0 ∫ q f( x…"
  },
  {
    "id": "2018-P1-Q13",
    "year": "2018",
    "paper": 1,
    "qNum": 13,
    "paperPage": 15,
    "workedPage": 16,
    "answer": "C",
    "topic": "differentiation",
    "tags": [
      "驻点与极值",
      "单调性",
      "递推数列"
    ],
    "snippet": "The function f( x ) has derivative f ′ ( x ). The diagram below shows the graph of y = f ′ ( x ). Which point corresponds to a local minimum of f…"
  },
  {
    "id": "2018-P1-Q14",
    "year": "2018",
    "paper": 1,
    "qNum": 14,
    "paperPage": 16,
    "workedPage": 17,
    "answer": "B",
    "topic": "exp_log",
    "tags": [
      "对数",
      "递推数列"
    ],
    "snippet": "The line y = mx + 4 passes through the points (3, log 2 p ) and (log 2 p, 4). What are the possible values of p?"
  },
  {
    "id": "2018-P1-Q15",
    "year": "2018",
    "paper": 1,
    "qNum": 15,
    "paperPage": 17,
    "workedPage": 18,
    "answer": "E",
    "topic": "exp_log",
    "tags": [
      "对数",
      "递推数列"
    ],
    "snippet": "Find the sum of the real solutions of the equation: x − ( √ 3) x +4 + 20 = 0"
  },
  {
    "id": "2018-P1-Q16",
    "year": "2018",
    "paper": 1,
    "qNum": 16,
    "paperPage": 18,
    "workedPage": 19,
    "answer": "F",
    "topic": "differentiation",
    "secondaryTopic": "algebra",
    "tags": [
      "驻点与极值",
      "递推数列",
      "二次函数与判别式"
    ],
    "snippet": "The curve C has equation y = x + bx + 2, where b ≥ 0. Find the value of b that minimises the distance between the origin and the stationary point…"
  },
  {
    "id": "2018-P1-Q17",
    "year": "2018",
    "paper": 1,
    "qNum": 17,
    "paperPage": 19,
    "workedPage": 20,
    "answer": "A",
    "topic": "number_stats",
    "tags": [
      "递推数列",
      "统计量"
    ],
    "snippet": "There are two sets of data: the mean of the first set is 15, and the mean of the second set is 20. One of the pieces of data from the first set i…"
  },
  {
    "id": "2018-P1-Q18",
    "year": "2018",
    "paper": 1,
    "qNum": 18,
    "paperPage": 20,
    "workedPage": 21,
    "answer": "B",
    "topic": "trigonometry",
    "tags": [
      "三角函数",
      "递推数列"
    ],
    "snippet": "What is the smallest positive value of a for which the line x = a is a line of symmetry of the graph of y = sin (2 x − 4 π 3 )?"
  },
  {
    "id": "2018-P1-Q19",
    "year": "2018",
    "paper": 1,
    "qNum": 19,
    "paperPage": 21,
    "workedPage": 22,
    "answer": "D",
    "topic": "trigonometry",
    "secondaryTopic": "geometry",
    "tags": [
      "三角函数",
      "正余弦定理",
      "扇形与弧长"
    ],
    "snippet": "A triangle ABC is to be drawn with AB = 10cm, BC = 7cm and the angle at A equal to θ, where θ is a certain specified angle. Of the two possible t…"
  },
  {
    "id": "2018-P1-Q20",
    "year": "2018",
    "paper": 1,
    "qNum": 20,
    "paperPage": 22,
    "workedPage": 24,
    "answer": "E",
    "topic": "trigonometry",
    "tags": [
      "三角函数",
      "等差数列",
      "递推数列"
    ],
    "snippet": "Find the value of sin ◦ + sin ◦ + sin ◦ + sin ◦ + · · · + sin ◦ + sin ◦ + sin ◦ + sin ◦"
  },
  {
    "id": "2018-P2-Q1",
    "year": "2018",
    "paper": 2,
    "qNum": 1,
    "paperPage": 3,
    "workedPage": 3,
    "answer": "C",
    "topic": "differentiation",
    "reasoning": "reasoning_app",
    "tags": [
      "递推数列"
    ],
    "snippet": "The function f is given, for x > 0, by f( x ) = x 3 − 4 x √ x Find the value of f ′ (4)."
  },
  {
    "id": "2018-P2-Q2",
    "year": "2018",
    "paper": 2,
    "qNum": 2,
    "paperPage": 4,
    "workedPage": 4,
    "answer": "B",
    "topic": "algebra",
    "reasoning": "reasoning_app",
    "tags": [
      "二项式展开",
      "递推数列"
    ],
    "snippet": "Find the value of the constant term in the expansion of ( x − x 2 ) 12"
  },
  {
    "id": "2018-P2-Q3",
    "year": "2018",
    "paper": 2,
    "qNum": 3,
    "paperPage": 5,
    "workedPage": 5,
    "answer": "F",
    "topic": "algebra",
    "reasoning": "proof_strategy",
    "tags": [
      "递推数列",
      "反例证伪"
    ],
    "snippet": "Consider the following statement:"
  },
  {
    "id": "2018-P2-Q4",
    "year": "2018",
    "paper": 2,
    "qNum": 4,
    "paperPage": 6,
    "workedPage": 6,
    "answer": "D",
    "topic": "trigonometry",
    "reasoning": "reasoning_app",
    "tags": [
      "三角函数",
      "递推数列",
      "函数图像"
    ],
    "snippet": "The non-zero real number c is such that the equation cos x = c has two solutions for 0 < x < 2 π. How many solutions of the equation cos 2 2 x = …"
  },
  {
    "id": "2018-P2-Q5",
    "year": "2018",
    "paper": 2,
    "qNum": 5,
    "paperPage": 7,
    "workedPage": 7,
    "answer": "A",
    "topic": "geometry",
    "reasoning": "proof_strategy",
    "tags": [
      "递推数列",
      "函数图像",
      "反例证伪"
    ],
    "snippet": "The two diagonals of the quadrilateral Q are perpendicular. Consider the following statements: I One of the diagonals of Q is a line of symmetry …"
  },
  {
    "id": "2018-P2-Q6",
    "year": "2018",
    "paper": 2,
    "qNum": 6,
    "paperPage": 8,
    "workedPage": 8,
    "answer": "C",
    "topic": "differentiation",
    "reasoning": "proof_strategy",
    "tags": [
      "单调性",
      "递推数列",
      "反例证伪"
    ],
    "snippet": "Which one of the following functions provides a counterexample to the statement: if f ′ ( x ) > 0 for all real x, then f( x ) > 0 for all real x."
  },
  {
    "id": "2018-P2-Q7",
    "year": "2018",
    "paper": 2,
    "qNum": 7,
    "paperPage": 9,
    "workedPage": 9,
    "answer": "B",
    "topic": "sequences",
    "reasoning": "reasoning_app",
    "tags": [
      "等差数列",
      "递推数列"
    ],
    "snippet": "Sequence 1 is an arithmetic progression with first term 11 and common difference 3. Sequence 2 is an arithmetic progression with first term 2 and…"
  },
  {
    "id": "2018-P2-Q8",
    "year": "2018",
    "paper": 2,
    "qNum": 8,
    "paperPage": 10,
    "workedPage": 10,
    "answer": "D",
    "topic": "number_stats",
    "secondaryTopic": "sequences",
    "reasoning": "reasoning_app",
    "tags": [
      "递推数列",
      "统计量"
    ],
    "snippet": "The diagram shows an example of a mountain profile. upstroke: downstroke: This consists of upstrokes which go upwards from left to right, and dow…"
  },
  {
    "id": "2018-P2-Q9",
    "year": "2018",
    "paper": 2,
    "qNum": 9,
    "paperPage": 11,
    "workedPage": 11,
    "answer": "F",
    "topic": "algebra",
    "reasoning": "proof_error",
    "tags": [
      "递推数列",
      "证明步骤找错"
    ],
    "snippet": "Consider the following attempt to solve the equation 4 x √ 2 x − 1 = 10 x − 5: 4 x 2 x − 1 = 10 x − 5 4 x 2 x − 1 = 5(2 x − 1) 16 x (2 x − 1) = 2…"
  },
  {
    "id": "2018-P2-Q10",
    "year": "2018",
    "paper": 2,
    "qNum": 10,
    "paperPage": 12,
    "workedPage": 12,
    "answer": "B",
    "topic": "algebra",
    "reasoning": "logic",
    "tags": [
      "递推数列",
      "二次函数与判别式",
      "函数图像"
    ],
    "snippet": "The function f( x ) is defined for all real numbers. Consider the following three conditions, where a is a real constant: I f( a − x ) = f( a + x…"
  },
  {
    "id": "2018-P2-Q11",
    "year": "2018",
    "paper": 2,
    "qNum": 11,
    "paperPage": 13,
    "workedPage": 13,
    "answer": "A",
    "topic": "coordinate",
    "reasoning": "logic",
    "tags": [
      "递推数列",
      "直线与斜率",
      "函数图像"
    ],
    "snippet": "Consider the equation 2 x = mx + c, where m and c are real constants. Which of the following statements is/are true? I The equation has a negativ…"
  },
  {
    "id": "2018-P2-Q12",
    "year": "2018",
    "paper": 2,
    "qNum": 12,
    "paperPage": 14,
    "workedPage": 14,
    "answer": "F",
    "topic": "number_stats",
    "reasoning": "logic",
    "tags": [
      "递推数列",
      "数论与整除",
      "逆否与否定命题"
    ],
    "snippet": "Consider the following statement: For any positive integer N there is a positive integer K such that N ( Km + 1) − 1 is not prime for any positiv…"
  },
  {
    "id": "2018-P2-Q13",
    "year": "2018",
    "paper": 2,
    "qNum": 13,
    "paperPage": 15,
    "workedPage": 15,
    "answer": "F",
    "topic": "trigonometry",
    "reasoning": "proof_error",
    "tags": [
      "三角函数",
      "递推数列",
      "不等式"
    ],
    "snippet": "The following is an attempted proof of the conjecture: if tan θ > 0, then sin θ + cos θ > 1. Suppose tan θ > 0, so in particular cos θ \u0004 = 0. Sin…"
  },
  {
    "id": "2018-P2-Q14",
    "year": "2018",
    "paper": 2,
    "qNum": 14,
    "paperPage": 16,
    "workedPage": 17,
    "answer": "E",
    "topic": "coordinate",
    "reasoning": "reasoning_app",
    "tags": [
      "切线",
      "三角函数",
      "递推数列"
    ],
    "snippet": "In the triangle P QR, P R = 2, QR = p and ∠ RP Q = 30 ◦. What is the set of all the values of p for which this information uniquely determines th…"
  },
  {
    "id": "2018-P2-Q15",
    "year": "2018",
    "paper": 2,
    "qNum": 15,
    "paperPage": 17,
    "workedPage": 18,
    "answer": "G",
    "topic": "differentiation",
    "reasoning": "reasoning_app",
    "tags": [
      "驻点与极值",
      "递推数列",
      "图像变换"
    ],
    "snippet": "It is given that f( x ) = x + 3 qx + 2, where q is a real constant. The equation f( x ) = 0 has 3 distinct real roots. Which of the following sta…"
  },
  {
    "id": "2018-P2-Q16",
    "year": "2018",
    "paper": 2,
    "qNum": 16,
    "paperPage": 18,
    "workedPage": 19,
    "answer": "F",
    "topic": "sequences",
    "reasoning": "proof_strategy",
    "tags": [
      "等差数列",
      "递推数列",
      "统计量"
    ],
    "snippet": "In this question, x 1, x 2, x 3,... is an arithmetic progression, all of whose terms are integers. Let n be a positive integer. If the median of …"
  },
  {
    "id": "2018-P2-Q17",
    "year": "2018",
    "paper": 2,
    "qNum": 17,
    "paperPage": 19,
    "workedPage": 20,
    "answer": "C",
    "topic": "number_stats",
    "reasoning": "logic",
    "tags": [
      "递推数列",
      "统计量",
      "数论与整除"
    ],
    "snippet": "A positive integer is called a squaresum if and only if it can be written as the sum of the squares of two integers. For example, 61 and 9 are bo…"
  },
  {
    "id": "2018-P2-Q18",
    "year": "2018",
    "paper": 2,
    "qNum": 18,
    "paperPage": 20,
    "workedPage": 21,
    "answer": "C",
    "topic": "algebra",
    "secondaryTopic": "differentiation",
    "reasoning": "logic",
    "tags": [
      "驻点与极值",
      "递推数列",
      "二次函数与判别式"
    ],
    "snippet": "f( x ) is a polynomial function defined for all real x. Which of the following is a necessary condition for the inequality f( a ) + f( b ) ≥ f a …"
  },
  {
    "id": "2018-P2-Q19",
    "year": "2018",
    "paper": 2,
    "qNum": 19,
    "paperPage": 21,
    "workedPage": 23,
    "answer": "C",
    "topic": "algebra",
    "reasoning": "reasoning_app",
    "tags": [
      "递推数列",
      "不等式"
    ],
    "snippet": "Three real numbers x, y and z satisfy x > y > z > 1. Which one of the following statements must be true? z +1 2 x > + 2 2 y B 2 > + 3 3 y 2 × 5 5…"
  },
  {
    "id": "2018-P2-Q20",
    "year": "2018",
    "paper": 2,
    "qNum": 20,
    "paperPage": 22,
    "workedPage": 24,
    "answer": "B",
    "topic": "differentiation",
    "reasoning": "reasoning_app",
    "tags": [
      "单调性",
      "函数图像"
    ],
    "snippet": "It is given that the equation √ x + p + √ x = p has at least one real solution for x, where p is a real constant. What is the complete set of pos…"
  },
  {
    "id": "2017-P1-Q1",
    "year": "2017",
    "paper": 1,
    "qNum": 1,
    "paperPage": 3,
    "workedPage": 4,
    "answer": "C",
    "topic": "integration",
    "tags": [
      "微分方程",
      "递推数列"
    ],
    "snippet": "We are given the derivative of y, and we want to find y itself, so we need to integrate. We start by expanding the fraction: d y d x"
  },
  {
    "id": "2017-P1-Q2",
    "year": "2017",
    "paper": 1,
    "qNum": 2,
    "paperPage": 4,
    "workedPage": 5,
    "answer": "C",
    "topic": "differentiation",
    "tags": [
      "递推数列"
    ],
    "snippet": "We expand the brackets, writing everything as powers of x: f( x ) = ( x"
  },
  {
    "id": "2017-P1-Q3",
    "year": "2017",
    "paper": 1,
    "qNum": 3,
    "paperPage": 5,
    "workedPage": 6,
    "answer": "A",
    "topic": "geometry",
    "tags": [
      "递推数列",
      "直线与斜率",
      "函数图像"
    ],
    "snippet": "It is always worth drawing a sketch for questions like this, to ensure that we know what area is being referred to. The line l has a negative gra…"
  },
  {
    "id": "2017-P1-Q4",
    "year": "2017",
    "paper": 1,
    "qNum": 4,
    "paperPage": 6,
    "workedPage": 7,
    "answer": "B",
    "topic": "algebra",
    "tags": [
      "递推数列",
      "多项式",
      "因式与余式定理"
    ],
    "snippet": "We are dividing a polynomial by a linear expression and asking for the remainder, so it would make sense to use the remainder theorem: if the pol…"
  },
  {
    "id": "2017-P1-Q5",
    "year": "2017",
    "paper": 1,
    "qNum": 5,
    "paperPage": 7,
    "workedPage": 8,
    "answer": "C",
    "topic": "algebra",
    "tags": [
      "递推数列",
      "二次函数与判别式",
      "不等式"
    ],
    "snippet": "Commentary: The start of this seems like a fairly standard question: find the values of x which satisfy a pair of inequalities. The options offer…"
  },
  {
    "id": "2017-P1-Q6",
    "year": "2017",
    "paper": 1,
    "qNum": 6,
    "paperPage": 8,
    "workedPage": 9,
    "answer": "B",
    "topic": "coordinate",
    "secondaryTopic": "geometry",
    "tags": [
      "切线",
      "递推数列",
      "圆"
    ],
    "snippet": "This calls for a sketch. The circle x 2 + y 2 = 144 is centred on the origin and has radius 12: x y 0 12 20"
  },
  {
    "id": "2017-P1-Q7",
    "year": "2017",
    "paper": 1,
    "qNum": 7,
    "paperPage": 9,
    "workedPage": 11,
    "answer": "B",
    "topic": "sequences",
    "tags": [
      "等差数列",
      "等比数列",
      "递推数列"
    ],
    "snippet": "Let the common difference of the arithmetic progression be d and the common ratio of the geometric progression be r. Then we can write the first …"
  },
  {
    "id": "2017-P1-Q8",
    "year": "2017",
    "paper": 1,
    "qNum": 8,
    "paperPage": 10,
    "workedPage": 12,
    "answer": "A",
    "topic": "trigonometry",
    "tags": [
      "三角函数",
      "递推数列",
      "不等式"
    ],
    "snippet": "Multiplying out the brackets does not look like a particularly useful approach (what would we do with the terms cos x and sin x cos x in the same…"
  },
  {
    "id": "2017-P1-Q9",
    "year": "2017",
    "paper": 1,
    "qNum": 9,
    "paperPage": 11,
    "workedPage": 13,
    "answer": "F",
    "topic": "coordinate",
    "secondaryTopic": "geometry",
    "tags": [
      "三角函数",
      "递推数列",
      "圆"
    ],
    "snippet": "We clearly need to work out the radius of the circle to get anywhere on this problem. We can do this by completing the square. The equation of th…"
  },
  {
    "id": "2017-P1-Q10",
    "year": "2017",
    "paper": 1,
    "qNum": 10,
    "paperPage": 12,
    "workedPage": 14,
    "answer": "E",
    "topic": "differentiation",
    "tags": [
      "切线",
      "法线",
      "递推数列"
    ],
    "snippet": "The gradient of the tangent at x is f ′ ( x ) = − 6 p 2 + 6 px − 3 x 2. Note that p is a constant, and so p 3 differentiates to 0. The gradient o…"
  },
  {
    "id": "2017-P1-Q11",
    "year": "2017",
    "paper": 1,
    "qNum": 11,
    "paperPage": 13,
    "workedPage": 15,
    "answer": "A",
    "topic": "algebra",
    "tags": [
      "递推数列"
    ],
    "snippet": "We have x 1 = 7, x 2 = 3, x 3 = 1. It is not at all clear what the pattern here is, so we calculate the next few terms: x 4 = 23 × 1 − 53"
  },
  {
    "id": "2017-P1-Q12",
    "year": "2017",
    "paper": 1,
    "qNum": 12,
    "paperPage": 14,
    "workedPage": 16,
    "answer": "B",
    "topic": "integration",
    "tags": [
      "定积分",
      "曲线围成面积",
      "递推数列"
    ],
    "snippet": "We have ∫ 4 2 f( x ) d x = A, and the question asks about ∫"
  },
  {
    "id": "2017-P1-Q13",
    "year": "2017",
    "paper": 1,
    "qNum": 13,
    "paperPage": 15,
    "workedPage": 17,
    "answer": "C",
    "topic": "sequences",
    "tags": [
      "递推数列"
    ],
    "snippet": "The term in x 4 is ( 5 ) a ( bx ) 4 = 5 ab 4 x 4, so the coefficient of x 4 is 5 ab 4"
  },
  {
    "id": "2017-P1-Q14",
    "year": "2017",
    "paper": 1,
    "qNum": 14,
    "paperPage": 16,
    "workedPage": 18,
    "answer": "F",
    "topic": "exp_log",
    "tags": [
      "对数",
      "递推数列",
      "联立方程"
    ],
    "snippet": "The equations involve 2 x and 2 2 x = (2 x ) 2, so we write a = 2 x; likewise we write b = 2 y, and so our equations become: a + 3 b = 3 a 2 − 9 …"
  },
  {
    "id": "2017-P1-Q15",
    "year": "2017",
    "paper": 1,
    "qNum": 15,
    "paperPage": 17,
    "workedPage": 19,
    "answer": "B",
    "topic": "integration",
    "tags": [
      "梯形法则",
      "曲线围成面积",
      "递推数列"
    ],
    "snippet": "We can either proceed by sketching the graph or by using a general theorem about the trapezium rule. We start with sketching. The simplest case o…"
  },
  {
    "id": "2017-P1-Q16",
    "year": "2017",
    "paper": 1,
    "qNum": 16,
    "paperPage": 18,
    "workedPage": 21,
    "answer": "E",
    "topic": "differentiation",
    "tags": [
      "单调性",
      "递推数列",
      "函数图像"
    ],
    "snippet": "In this question, we consider a function to be increasing when f ′ ( x ) ≥ 0, and decreasing when f( x ) ≤ 0. Commentary: The classification of i…"
  },
  {
    "id": "2017-P1-Q17",
    "year": "2017",
    "paper": 1,
    "qNum": 17,
    "paperPage": 19,
    "workedPage": 22,
    "answer": "D",
    "topic": "sequences",
    "secondaryTopic": "integration",
    "tags": [
      "定积分",
      "等差数列",
      "递推数列"
    ],
    "snippet": "It seems that we need to calculate F( n ) before we can find G( n ). We could do this either using integration or geometry. We start with an inte…"
  },
  {
    "id": "2017-P1-Q18",
    "year": "2017",
    "paper": 1,
    "qNum": 18,
    "paperPage": 20,
    "workedPage": 23,
    "answer": "A",
    "topic": "exp_log",
    "secondaryTopic": "graphs",
    "tags": [
      "对数",
      "递推数列",
      "图像变换"
    ],
    "snippet": "We can do this algebraically. A translation of the graph of y = f( x ) by 2 units in the positive y -direction gives the graph of y = f( x ) + 2 …"
  },
  {
    "id": "2017-P1-Q19",
    "year": "2017",
    "paper": 1,
    "qNum": 19,
    "paperPage": 21,
    "workedPage": 24,
    "answer": "D",
    "topic": "algebra",
    "tags": [
      "递推数列",
      "二次函数与判别式",
      "不等式"
    ],
    "snippet": "We can sketch the graph of y = x 2 + bx + c. It intersects the x -axis at p and q, and intersects the y -axis at c < 0. So the graph must look li…"
  },
  {
    "id": "2017-P1-Q20",
    "year": "2017",
    "paper": 1,
    "qNum": 20,
    "paperPage": 22,
    "workedPage": 25,
    "answer": "E",
    "topic": "trigonometry",
    "tags": [
      "三角函数",
      "正余弦定理",
      "递推数列"
    ],
    "snippet": "It would be really helpful to sketch this triangle so that we don’t get confused! We will write θ for the angle ∠ P RQ. a + 2 d a"
  },
  {
    "id": "2017-P2-Q1",
    "year": "2017",
    "paper": 2,
    "qNum": 1,
    "paperPage": 3,
    "workedPage": 4,
    "answer": "A",
    "topic": "differentiation",
    "reasoning": "reasoning_app",
    "tags": [
      "递推数列"
    ],
    "snippet": "We first expand the brackets and split up the fraction: y = (1 − 3 x ) 2 2 x"
  },
  {
    "id": "2017-P2-Q2",
    "year": "2017",
    "paper": 2,
    "qNum": 2,
    "paperPage": 4,
    "workedPage": 5,
    "answer": "E",
    "topic": "geometry",
    "reasoning": "reasoning_app",
    "tags": [
      "递推数列",
      "直线与斜率",
      "函数图像"
    ],
    "snippet": "A quick sketch (not drawn to scale) may help us here. x y P (0, 6)"
  },
  {
    "id": "2017-P2-Q3",
    "year": "2017",
    "paper": 2,
    "qNum": 3,
    "paperPage": 5,
    "workedPage": 6,
    "answer": "G",
    "topic": "sequences",
    "reasoning": "reasoning_app",
    "tags": [
      "等比数列",
      "递推数列",
      "根式化简"
    ],
    "snippet": "The first term is a = 2 √ 3 and the common ratio is r. So the fourth term is ar 3 = 2 √"
  },
  {
    "id": "2017-P2-Q4",
    "year": "2017",
    "paper": 2,
    "qNum": 4,
    "paperPage": 6,
    "workedPage": 7,
    "answer": "B",
    "topic": "trigonometry",
    "reasoning": "reasoning_app",
    "tags": [
      "三角函数",
      "递推数列"
    ],
    "snippet": "Let’s run through every step of the argument with care. The first step is ‘tan x = √ 3 so x = 60 ◦ ’. We should first check that x = 60 ◦ is a so…"
  },
  {
    "id": "2017-P2-Q5",
    "year": "2017",
    "paper": 2,
    "qNum": 5,
    "paperPage": 7,
    "workedPage": 8,
    "answer": "B",
    "topic": "number_stats",
    "reasoning": "proof_strategy",
    "tags": [
      "递推数列",
      "数论与整除",
      "反例证伪"
    ],
    "snippet": "We note from the context of the statements that 91 = 7 × 13 shows that 91 is not prime. It also shows that 91 is a multiple of 7 and a multiple o…"
  },
  {
    "id": "2017-P2-Q6",
    "year": "2017",
    "paper": 2,
    "qNum": 6,
    "paperPage": 8,
    "workedPage": 9,
    "answer": "A",
    "topic": "integration",
    "reasoning": "reasoning_app",
    "tags": [
      "定积分",
      "递推数列"
    ],
    "snippet": "We calculate the first few values of u n in the hope that this will show a clear pattern. We have u 0 = 1 u 1 ="
  },
  {
    "id": "2017-P2-Q7",
    "year": "2017",
    "paper": 2,
    "qNum": 7,
    "paperPage": 9,
    "workedPage": 10,
    "answer": "E",
    "topic": "exp_log",
    "reasoning": "reasoning_app",
    "tags": [
      "对数",
      "指数函数",
      "递推数列"
    ],
    "snippet": "The graph of y = f( x ) looks like an exponential graph, so all of the four given statements certainly seem plausible. One approach to this quest…"
  },
  {
    "id": "2017-P2-Q8",
    "year": "2017",
    "paper": 2,
    "qNum": 8,
    "paperPage": 10,
    "workedPage": 11,
    "answer": "E",
    "topic": "exp_log",
    "reasoning": "reasoning_app",
    "tags": [
      "三角函数",
      "对数",
      "二项式展开"
    ],
    "snippet": "We can start by estimating or calculating the values. A 2 < log 2 7 < 3, since log 2 4 = 2 and log 2 8 = 3 B (2 − 3 + 2 − 2 ) − 1 = ( 8 +"
  },
  {
    "id": "2017-P2-Q9",
    "year": "2017",
    "paper": 2,
    "qNum": 9,
    "paperPage": 11,
    "workedPage": 12,
    "answer": "D",
    "topic": "number_stats",
    "reasoning": "proof_error",
    "tags": [
      "递推数列",
      "数论与整除",
      "证明步骤找错"
    ],
    "snippet": "Commentary: This is Fermat’s Last Theorem for the case n = 3; it was first proven by Euler in the 18th century. The attempted proof here, though,…"
  },
  {
    "id": "2017-P2-Q10",
    "year": "2017",
    "paper": 2,
    "qNum": 10,
    "paperPage": 12,
    "workedPage": 13,
    "answer": "D",
    "topic": "integration",
    "reasoning": "logic",
    "tags": [
      "定积分",
      "递推数列",
      "二次函数与判别式"
    ],
    "snippet": "To show that a condition is sufficient, we need to show that if the condition is satisfied, then ∫ 3 1 f( x ) d x = 0 Note that it is not enough …"
  },
  {
    "id": "2017-P2-Q11",
    "year": "2017",
    "paper": 2,
    "qNum": 11,
    "paperPage": 13,
    "workedPage": 14,
    "answer": "B",
    "topic": "integration",
    "reasoning": "reasoning_app",
    "tags": [
      "定积分",
      "曲线围成面积",
      "单调性"
    ],
    "snippet": "We can approach this question algebraically or graphically. We start with an algebraic approach. We first note that f( x ) > 0 for all x > 0 as f…"
  },
  {
    "id": "2017-P2-Q12",
    "year": "2017",
    "paper": 2,
    "qNum": 12,
    "paperPage": 14,
    "workedPage": 15,
    "answer": "C",
    "topic": "trigonometry",
    "secondaryTopic": "graphs",
    "reasoning": "reasoning_app",
    "tags": [
      "单调性",
      "三角函数",
      "递推数列"
    ],
    "snippet": "We clearly need to sketch the graph of y = tan x onto the given sketch. This graph has asymptotes at x = ± π 2, and passes through the points ( π…"
  },
  {
    "id": "2017-P2-Q13",
    "year": "2017",
    "paper": 2,
    "qNum": 13,
    "paperPage": 15,
    "workedPage": 16,
    "answer": "B",
    "topic": "algebra",
    "reasoning": "reasoning_app",
    "tags": [
      "递推数列"
    ],
    "snippet": "One way to think about this is to write it as a column addition. If we write a × 10 − 3 as 0. 00 a 1 a 2..., where a = a 1.a 2 a 3... (as a decim…"
  },
  {
    "id": "2017-P2-Q14",
    "year": "2017",
    "paper": 2,
    "qNum": 14,
    "paperPage": 16,
    "workedPage": 17,
    "answer": "F",
    "topic": "algebra",
    "secondaryTopic": "graphs",
    "reasoning": "reasoning_app",
    "tags": [
      "递推数列",
      "二次函数与判别式"
    ],
    "snippet": "We can complete the square for the original quadratic: x 2 − 2 bx + c = ( x − b ) 2 − b 2 + c so the vertex P is at ( b, c − b 2 ). The graph giv…"
  },
  {
    "id": "2017-P2-Q15",
    "year": "2017",
    "paper": 2,
    "qNum": 15,
    "paperPage": 17,
    "workedPage": 18,
    "answer": "D",
    "topic": "algebra",
    "reasoning": "reasoning_app",
    "tags": [
      "递推数列"
    ],
    "snippet": "From the question, it seems that we are expected to work out the first few values of the functions f( n ) and g( n ), and to look for a pattern. …"
  },
  {
    "id": "2017-P2-Q16",
    "year": "2017",
    "paper": 2,
    "qNum": 16,
    "paperPage": 18,
    "workedPage": 19,
    "answer": "C",
    "topic": "differentiation",
    "reasoning": "proof_strategy",
    "tags": [
      "递推数列",
      "反例证伪"
    ],
    "snippet": "For a function to be a counterexample to ( ∗ ), it must be the case that f( x ) is an integer for every integer x, but for which f ′ ( x ) is not…"
  },
  {
    "id": "2017-P2-Q17",
    "year": "2017",
    "paper": 2,
    "qNum": 17,
    "paperPage": 19,
    "workedPage": 20,
    "answer": "F",
    "topic": "number_stats",
    "reasoning": "logic",
    "tags": [
      "递推数列",
      "数论与整除",
      "充要条件"
    ],
    "snippet": "We begin with the original statement with S replaced by T: T is stapled if and only if for every whole number a which is in T, there exists a pri…"
  },
  {
    "id": "2017-P2-Q18",
    "year": "2017",
    "paper": 2,
    "qNum": 18,
    "paperPage": 20,
    "workedPage": 21,
    "answer": "B",
    "topic": "exp_log",
    "secondaryTopic": "algebra",
    "reasoning": "proof_error",
    "tags": [
      "单调性",
      "对数",
      "递推数列"
    ],
    "snippet": "We could first check to see whether the answer makes sense. If we substitute n = 1 into the original equation, we get 1 4 < ("
  },
  {
    "id": "2017-P2-Q19",
    "year": "2017",
    "paper": 2,
    "qNum": 19,
    "paperPage": 21,
    "workedPage": 23,
    "answer": "E",
    "topic": "differentiation",
    "secondaryTopic": "algebra",
    "reasoning": "logic",
    "tags": [
      "驻点与极值",
      "递推数列",
      "多项式"
    ],
    "snippet": "We recall that a ‘ sufficient condition’ means that if the condition holds, then the equation has exactly one real root. We can start by sketchin…"
  },
  {
    "id": "2017-P2-Q20",
    "year": "2017",
    "paper": 2,
    "qNum": 20,
    "paperPage": 22,
    "workedPage": 24,
    "answer": "B",
    "topic": "geometry",
    "reasoning": "reasoning_app",
    "tags": [
      "递推数列",
      "平面几何"
    ],
    "snippet": "We can write this out in a grid to see what the current state of knowledge is. Position 1 2 3 4 5 Tried a b c d e"
  },
  {
    "id": "2016-P1-Q1",
    "year": "2016",
    "paper": 1,
    "qNum": 1,
    "paperPage": 3,
    "workedPage": 4,
    "answer": "H",
    "topic": "algebra",
    "tags": [
      "代数变形"
    ],
    "snippet": "We expand ( ax + b ) 3 and compare with the given expansion. ( ax + b ) = a x"
  },
  {
    "id": "2016-P1-Q2",
    "year": "2016",
    "paper": 1,
    "qNum": 2,
    "paperPage": 3,
    "workedPage": 5,
    "answer": "E",
    "topic": "algebra",
    "tags": [
      "二次函数与判别式",
      "多项式",
      "因式与余式定理"
    ],
    "snippet": "We can use the factor theorem to find the value of a; alternatively we can just divide by ( x + 2) and deduce a that way, as we will need to divi…"
  },
  {
    "id": "2016-P1-Q3",
    "year": "2016",
    "paper": 1,
    "qNum": 3,
    "paperPage": 4,
    "workedPage": 6,
    "answer": "C",
    "topic": "differentiation",
    "tags": [
      "法线",
      "直线与斜率"
    ],
    "snippet": "We need to find the gradient of the curve at (1, 2). We have y = 2 x − 2 and so d y d x = − 4 x − 3. At x = 1, this gives"
  },
  {
    "id": "2016-P1-Q4",
    "year": "2016",
    "paper": 1,
    "qNum": 4,
    "paperPage": 4,
    "workedPage": 7,
    "answer": "B",
    "topic": "sequences",
    "tags": [
      "递推数列"
    ],
    "snippet": "Commentary: This looks quite scary! It is unlikely that you have ever seen a sequence looking like this, so a sensible thing to do is to work out…"
  },
  {
    "id": "2016-P1-Q5",
    "year": "2016",
    "paper": 1,
    "qNum": 5,
    "paperPage": 5,
    "workedPage": 8,
    "answer": "C",
    "topic": "integration",
    "tags": [
      "定积分",
      "曲线围成面积",
      "函数图像"
    ],
    "snippet": "To answer this question, it is worth drawing a sketch. The graph is of y = x 2 − 1 = ( x + 1)( x − 1), so the parabola intersects the x -axis at …"
  },
  {
    "id": "2016-P1-Q6",
    "year": "2016",
    "paper": 1,
    "qNum": 6,
    "paperPage": 5,
    "workedPage": 9,
    "answer": "C",
    "topic": "number_stats",
    "tags": [
      "立体几何"
    ],
    "snippet": "We can either work in fractions or percentages. This solution works in fractions. The fraction of red paint in P is 3 10 and in Q is 1 5. Let the…"
  },
  {
    "id": "2016-P1-Q7",
    "year": "2016",
    "paper": 1,
    "qNum": 7,
    "paperPage": 6,
    "workedPage": 10,
    "answer": "B",
    "topic": "number_stats",
    "tags": [
      "概率"
    ],
    "snippet": "There are two factors for each member: whether the member is a man or woman, and whether the member plays tennis or cricket. We can either displa…"
  },
  {
    "id": "2016-P1-Q8",
    "year": "2016",
    "paper": 1,
    "qNum": 8,
    "paperPage": 6,
    "workedPage": 11,
    "answer": "F",
    "topic": "trigonometry",
    "tags": [
      "三角函数",
      "二次函数与判别式"
    ],
    "snippet": "We note that the only angle involved is 2 x, and 0 ◦ 6 x 6 360 ◦ gives 0 ◦ 6 2 x 6 720 ◦. We start by writing everything in terms of sin 2 x, giv…"
  },
  {
    "id": "2016-P1-Q9",
    "year": "2016",
    "paper": 1,
    "qNum": 9,
    "paperPage": 7,
    "workedPage": 12,
    "answer": "D",
    "topic": "coordinate",
    "tags": [
      "圆",
      "图像变换"
    ],
    "snippet": "The initial circle looks like this: x y (3, 3)"
  },
  {
    "id": "2016-P1-Q10",
    "year": "2016",
    "paper": 1,
    "qNum": 10,
    "paperPage": 7,
    "workedPage": 13,
    "answer": "E",
    "topic": "trigonometry",
    "tags": [
      "三角函数",
      "函数图像"
    ],
    "snippet": "We can rearrange this equation as tan x = x. (We note that x = 0 is not a solution of the original equation x tan x = 1, so we can divide by x wi…"
  },
  {
    "id": "2016-P1-Q11",
    "year": "2016",
    "paper": 1,
    "qNum": 11,
    "paperPage": 8,
    "workedPage": 14,
    "answer": "E",
    "topic": "exp_log",
    "tags": [
      "对数",
      "二次函数与判别式"
    ],
    "snippet": "This is a quadratic in 2 2 x, so we write y = 2 2 x and solve for y. The quadratic becomes y 2 + 12 = 8 y as 4 2 x = (2 2 ) 2 x = 2 4 x = (2 2 x …"
  },
  {
    "id": "2016-P1-Q12",
    "year": "2016",
    "paper": 1,
    "qNum": 12,
    "paperPage": 9,
    "workedPage": 15,
    "answer": "E",
    "topic": "geometry",
    "secondaryTopic": "coordinate",
    "tags": [
      "圆",
      "立体几何"
    ],
    "snippet": "Let the radius of the cylinder be r. Then the diagram is as follows (with all measurements in cm), where we have drawn in two extra lines: 5 h r"
  },
  {
    "id": "2016-P1-Q13",
    "year": "2016",
    "paper": 1,
    "qNum": 13,
    "paperPage": 10,
    "workedPage": 16,
    "answer": "C",
    "topic": "differentiation",
    "tags": [
      "驻点与极值",
      "函数图像"
    ],
    "snippet": "Commentary: This is not something that you will have learnt how to do, and in general, this is a very difficult problem indeed. But we can use th…"
  },
  {
    "id": "2016-P1-Q14",
    "year": "2016",
    "paper": 1,
    "qNum": 14,
    "paperPage": 10,
    "workedPage": 17,
    "answer": "D",
    "topic": "sequences",
    "tags": [
      "等比数列",
      "递推数列"
    ],
    "snippet": "Let us write out the first few terms of the three sequences explicitly. Let the common ratio of T be R and the common ratio of U be r. term 1 2 3…"
  },
  {
    "id": "2016-P1-Q15",
    "year": "2016",
    "paper": 1,
    "qNum": 15,
    "paperPage": 11,
    "workedPage": 18,
    "answer": "C",
    "topic": "differentiation",
    "tags": [
      "直线与斜率"
    ],
    "snippet": "We start by expanding the brackets to get y = (2 x + a )( x 2 − 4 ax + 4 a 2 ) = 2 x 3 − 7 ax 2 + 4 a 2 x + 8 a 3 so the derivative is given by d…"
  },
  {
    "id": "2016-P1-Q16",
    "year": "2016",
    "paper": 1,
    "qNum": 16,
    "paperPage": 11,
    "workedPage": 19,
    "answer": "C",
    "topic": "exp_log",
    "secondaryTopic": "algebra",
    "tags": [
      "对数",
      "二次函数与判别式",
      "联立方程"
    ],
    "snippet": "The first equation involves the sum of two logarithms, so we can rewrite it as: log 10 (2( y − 1)) = log 10 x 2 and so 2( y − 1) = x 2. The secon…"
  },
  {
    "id": "2016-P1-Q17",
    "year": "2016",
    "paper": 1,
    "qNum": 17,
    "paperPage": 12,
    "workedPage": 20,
    "answer": "D",
    "topic": "trigonometry",
    "tags": [
      "三角函数"
    ],
    "snippet": "The formula for y is the product of two factors, namely 1 + 2 cos x and cos 2 x. The whole expression is negative when one of the two factors is …"
  },
  {
    "id": "2016-P1-Q18",
    "year": "2016",
    "paper": 1,
    "qNum": 18,
    "paperPage": 12,
    "workedPage": 21,
    "answer": "A",
    "topic": "differentiation",
    "tags": [
      "单调性",
      "证明步骤找错"
    ],
    "snippet": "This requires us to first differentiate the function. We therefore write y = 1 − x 3 √"
  },
  {
    "id": "2016-P1-Q19",
    "year": "2016",
    "paper": 1,
    "qNum": 19,
    "paperPage": 13,
    "workedPage": 22,
    "answer": "B",
    "topic": "sequences",
    "tags": [
      "二项式展开"
    ],
    "snippet": "We expand the first expression up to powers of x 3 to find its coefficient. We can think of the first expression as (1 + (2 x + 3 x 2 )) 6 and us…"
  },
  {
    "id": "2016-P1-Q20",
    "year": "2016",
    "paper": 1,
    "qNum": 20,
    "paperPage": 14,
    "workedPage": 23,
    "answer": "D",
    "topic": "geometry",
    "tags": [
      "三角函数",
      "递推数列",
      "平面几何"
    ],
    "snippet": "Let us label the midpoint of OR as T, so that we can refer to it. We first observe that since all the edges of the pyramid are of length 20 m, th…"
  },
  {
    "id": "2016-P2-Q1",
    "year": "2016",
    "paper": 2,
    "qNum": 1,
    "paperPage": 3,
    "workedPage": 4,
    "answer": "A",
    "topic": "integration",
    "reasoning": "reasoning_app",
    "tags": [
      "定积分",
      "二项式展开"
    ],
    "snippet": "We begin by expanding the brackets, either using the binomial theorem or by multiplying them out by hand, to get ∫ 2 ("
  },
  {
    "id": "2016-P2-Q2",
    "year": "2016",
    "paper": 2,
    "qNum": 2,
    "paperPage": 3,
    "workedPage": 5,
    "answer": "B",
    "topic": "differentiation",
    "reasoning": "reasoning_app",
    "tags": [
      "微分应用"
    ],
    "snippet": "We begin by expanding the brackets and simplifying the powers of x: f( x ) = 2 x 3 + 10 x x"
  },
  {
    "id": "2016-P2-Q3",
    "year": "2016",
    "paper": 2,
    "qNum": 3,
    "paperPage": 4,
    "workedPage": 6,
    "answer": "D",
    "topic": "trigonometry",
    "reasoning": "reasoning_app",
    "tags": [
      "三角函数"
    ],
    "snippet": "We use the identity sin x + cos 2 x = 1 to write the equation in terms of sin x: 8 sin 2 x + 4 cos 2 x = 4 sin 2 x + 4 = 7 so 4 sin"
  },
  {
    "id": "2016-P2-Q4",
    "year": "2016",
    "paper": 2,
    "qNum": 4,
    "paperPage": 4,
    "workedPage": 7,
    "answer": "C",
    "topic": "algebra",
    "reasoning": "reasoning_app",
    "tags": [
      "代数变形"
    ],
    "snippet": "We work through the possibilities systematically. • Urn P’s statement is true, so the urns each contain one or four balls. As Urn Q has a false s…"
  },
  {
    "id": "2016-P2-Q5",
    "year": "2016",
    "paper": 2,
    "qNum": 5,
    "paperPage": 5,
    "workedPage": 8,
    "answer": "C",
    "topic": "number_stats",
    "reasoning": "proof_strategy",
    "tags": [
      "数论与整除",
      "反例证伪"
    ],
    "snippet": "We can rewrite the statement ( ∗ ) in the form If a whole number n is 1 less or 5 less than a multiple of 6, then n is prime. A counterexample to…"
  },
  {
    "id": "2016-P2-Q6",
    "year": "2016",
    "paper": 2,
    "qNum": 6,
    "paperPage": 6,
    "workedPage": 9,
    "answer": "C",
    "topic": "sequences",
    "reasoning": "reasoning_app",
    "tags": [
      "等比数列"
    ],
    "snippet": "We work out the first few functions in the sequence to find a pattern. f 1 ( x ) = x 10 f 2 ( x ) = x (10 x ) = 10 x"
  },
  {
    "id": "2016-P2-Q7",
    "year": "2016",
    "paper": 2,
    "qNum": 7,
    "paperPage": 7,
    "workedPage": 10,
    "answer": "C",
    "topic": "exp_log",
    "reasoning": "reasoning_app",
    "tags": [
      "对数"
    ],
    "snippet": "The proof certainly begins with (1): Let x = log a b and y = log a c. We are then given a choice of writing d in various ways (line (2), (3) or (…"
  },
  {
    "id": "2016-P2-Q8",
    "year": "2016",
    "paper": 2,
    "qNum": 8,
    "paperPage": 8,
    "workedPage": 11,
    "answer": "B",
    "topic": "algebra",
    "reasoning": "proof_strategy",
    "tags": [
      "不等式",
      "函数图像",
      "反例证伪"
    ],
    "snippet": "A useful way to approach this question is to sketch the graph of these inequalities; we shade the invalid regions. (You might find it helpful to …"
  },
  {
    "id": "2016-P2-Q9",
    "year": "2016",
    "paper": 2,
    "qNum": 9,
    "paperPage": 9,
    "workedPage": 12,
    "answer": "D",
    "topic": "trigonometry",
    "secondaryTopic": "geometry",
    "reasoning": "reasoning_app",
    "tags": [
      "三角函数"
    ],
    "snippet": "We work through the conditions in the order given. We recall three relevant conditions for these two triangles to be congruent: • side-side-side …"
  },
  {
    "id": "2016-P2-Q10",
    "year": "2016",
    "paper": 2,
    "qNum": 10,
    "paperPage": 10,
    "workedPage": 13,
    "answer": "E",
    "topic": "differentiation",
    "reasoning": "logic",
    "tags": [
      "单调性",
      "不等式",
      "充要条件"
    ],
    "snippet": "A key point in this question is that x and y are permitted to be positive or negative. To show that a condition is not sufficient, we need to fin…"
  },
  {
    "id": "2016-P2-Q11",
    "year": "2016",
    "paper": 2,
    "qNum": 11,
    "paperPage": 11,
    "workedPage": 14,
    "answer": "D",
    "topic": "integration",
    "secondaryTopic": "graphs",
    "reasoning": "proof_strategy",
    "tags": [
      "定积分",
      "驻点与极值",
      "多项式"
    ],
    "snippet": "We know that the polynomial intersects the x -axis at x = − p and x = p only. It may touch the x -axis at those points or it may cross it – we ar…"
  },
  {
    "id": "2016-P2-Q12",
    "year": "2016",
    "paper": 2,
    "qNum": 12,
    "paperPage": 12,
    "workedPage": 15,
    "answer": "F",
    "topic": "algebra",
    "reasoning": "reasoning_app",
    "tags": [
      "代数变形"
    ],
    "snippet": "The formula for S n in terms of a and d is S n = 2 n (2 a + ( n − 1) d ). Substituting n = 8 and n = 6 gives S 8 = 4(2 a + 7 d )"
  },
  {
    "id": "2016-P2-Q13",
    "year": "2016",
    "paper": 2,
    "qNum": 13,
    "paperPage": 13,
    "workedPage": 16,
    "answer": "E",
    "topic": "algebra",
    "reasoning": "logic",
    "tags": [
      "逆否与否定命题"
    ],
    "snippet": "Working through the lines of the argument one at a time: 1. This looks like it might be the contrapositive of the statement we are aiming to prov…"
  },
  {
    "id": "2016-P2-Q14",
    "year": "2016",
    "paper": 2,
    "qNum": 14,
    "paperPage": 14,
    "workedPage": 17,
    "answer": "B",
    "topic": "differentiation",
    "secondaryTopic": "algebra",
    "reasoning": "reasoning_app",
    "tags": [
      "驻点与极值",
      "切线",
      "二次函数与判别式"
    ],
    "snippet": "The number of solutions to f( x ) = 1 is the number of times the graph of y = f( x ) intersects with the line y = 1, and similarly for the other …"
  },
  {
    "id": "2016-P2-Q15",
    "year": "2016",
    "paper": 2,
    "qNum": 15,
    "paperPage": 14,
    "workedPage": 20,
    "answer": "D",
    "topic": "algebra",
    "reasoning": "logic",
    "tags": [
      "二次函数与判别式",
      "不等式",
      "充要条件"
    ],
    "snippet": "We start by finding the roots of f( x ) = 0. They are given by the quadratic formula, and are r 1, r 2 = 2 p ± √"
  },
  {
    "id": "2016-P2-Q16",
    "year": "2016",
    "paper": 2,
    "qNum": 16,
    "paperPage": 15,
    "workedPage": 21,
    "answer": "C",
    "topic": "geometry",
    "reasoning": "reasoning_app",
    "tags": [
      "几何性质"
    ],
    "snippet": "There are several pairs of similar triangles in this diagram. We note that SU X and SP Q are similar, RXT and RP Q are similar, and XSR and XQP a…"
  },
  {
    "id": "2016-P2-Q17",
    "year": "2016",
    "paper": 2,
    "qNum": 17,
    "paperPage": 16,
    "workedPage": 22,
    "answer": "H",
    "topic": "trigonometry",
    "secondaryTopic": "graphs",
    "reasoning": "reasoning_app",
    "tags": [
      "三角函数",
      "直线与斜率",
      "图像变换"
    ],
    "snippet": "The graph of y = 3 sin x + 2 is the standard sine graph stretched vertically by a factor of 3 and then translated in the y -direction by 2. It th…"
  },
  {
    "id": "2016-P2-Q18",
    "year": "2016",
    "paper": 2,
    "qNum": 18,
    "paperPage": 17,
    "workedPage": 23,
    "answer": "D",
    "topic": "integration",
    "secondaryTopic": "differentiation",
    "reasoning": "proof_strategy",
    "tags": [
      "定积分",
      "曲线围成面积",
      "驻点与极值"
    ],
    "snippet": "For a function to be a counterexample to this ‘if’ statement, the first condition (the antecedent) must be true but the second condition (the con…"
  },
  {
    "id": "2016-P2-Q19",
    "year": "2016",
    "paper": 2,
    "qNum": 19,
    "paperPage": 18,
    "workedPage": 24,
    "answer": "F",
    "topic": "algebra",
    "reasoning": "reasoning_app",
    "tags": [
      "代数变形"
    ],
    "snippet": "We first note that the object fits within a 3 × 3 cube. We begin with the plan view of the object: all of the cubes must be within three layers f…"
  },
  {
    "id": "2016-P2-Q20",
    "year": "2016",
    "paper": 2,
    "qNum": 20,
    "paperPage": 19,
    "workedPage": 25,
    "answer": "E",
    "topic": "geometry",
    "reasoning": "reasoning_app",
    "tags": [
      "递推数列",
      "平面几何"
    ],
    "snippet": "We can find the interior angle of a regular polygon with n sides as follows. The exterior angle is 360 ◦ n, so the interior angle is 180 ◦ − 360 …"
  },
  {
    "id": "Specimen-P1-Q1",
    "year": "Specimen",
    "paper": 1,
    "qNum": 1,
    "paperPage": 3,
    "workedPage": 4,
    "answer": "D",
    "topic": "algebra",
    "tags": [
      "递推数列",
      "二次函数与判别式",
      "联立方程"
    ],
    "snippet": "We can rearrange the first equation to x = 3 y − 1. Substituting this into the second equation gives 3(3 y − 1) 2 − 7(3 y − 1) y = 5"
  },
  {
    "id": "Specimen-P1-Q2",
    "year": "Specimen",
    "paper": 1,
    "qNum": 2,
    "paperPage": 3,
    "workedPage": 5,
    "answer": "D",
    "topic": "trigonometry",
    "tags": [
      "三角函数",
      "递推数列",
      "二次函数与判别式"
    ],
    "snippet": "We rewrite sin θ as 1 − cos 2 θ to give 1 − cos 2 θ + 3 cos θ = 3. This is now a quadratic in u = cos θ, giving"
  },
  {
    "id": "Specimen-P1-Q3",
    "year": "Specimen",
    "paper": 1,
    "qNum": 3,
    "paperPage": 4,
    "workedPage": 6,
    "answer": "B",
    "topic": "coordinate",
    "tags": [
      "递推数列",
      "垂直平分线",
      "直线与斜率"
    ],
    "snippet": "We find the equation of the perpendicular bisector first, and then find the x -coordinate of this line when y = 0. The midpoint of the line segme…"
  },
  {
    "id": "Specimen-P1-Q4",
    "year": "Specimen",
    "paper": 1,
    "qNum": 4,
    "paperPage": 4,
    "workedPage": 7,
    "answer": "E",
    "topic": "algebra",
    "tags": [
      "递推数列",
      "不等式"
    ],
    "snippet": "We can factorise the given inequality to give ( x + 1)( x − 1)( x − 2) > 0. The function f( x ) = ( x + 1)( x − 1)( x − 2) is zero when x = − 1, …"
  },
  {
    "id": "Specimen-P1-Q5",
    "year": "Specimen",
    "paper": 1,
    "qNum": 5,
    "paperPage": 5,
    "workedPage": 8,
    "answer": "D",
    "topic": "exp_log",
    "tags": [
      "对数",
      "递推数列"
    ],
    "snippet": "y = − log 10 (1 − x ) ⇐⇒ − y = log 10 (1 − x ) negate ⇐⇒ 10 − y"
  },
  {
    "id": "Specimen-P1-Q6",
    "year": "Specimen",
    "paper": 1,
    "qNum": 6,
    "paperPage": 5,
    "workedPage": 9,
    "answer": "D",
    "topic": "algebra",
    "tags": [
      "递推数列",
      "二次函数与判别式",
      "多项式"
    ],
    "snippet": "Since x + 2 is a factor, substituting x = − 2 into the polynomial must yield zero by the factor theorem: ( − 2) + 4 c ( − 2)"
  },
  {
    "id": "Specimen-P1-Q7",
    "year": "Specimen",
    "paper": 1,
    "qNum": 7,
    "paperPage": 6,
    "workedPage": 10,
    "answer": "C",
    "topic": "number_stats",
    "tags": [
      "递推数列",
      "概率",
      "逆否与否定命题"
    ],
    "snippet": "We could do this using a tree diagram, but it would have 3 × 3 branches, which is somewhat unwieldly in a short test. Here are two alternative ap…"
  },
  {
    "id": "Specimen-P1-Q8",
    "year": "Specimen",
    "paper": 1,
    "qNum": 8,
    "paperPage": 7,
    "workedPage": 11,
    "answer": "F",
    "topic": "exp_log",
    "tags": [
      "对数",
      "递推数列"
    ],
    "snippet": "The options all involve logarithm to base 10, so we start by taking logarithms of the given equation. This gives log 10 ( a x"
  },
  {
    "id": "Specimen-P1-Q9",
    "year": "Specimen",
    "paper": 1,
    "qNum": 9,
    "paperPage": 7,
    "workedPage": 12,
    "answer": "A",
    "topic": "algebra",
    "tags": [
      "递推数列",
      "二次函数与判别式"
    ],
    "snippet": "The roots of the equation, using the quadratic formula, are x = 11 ± √"
  },
  {
    "id": "Specimen-P1-Q10",
    "year": "Specimen",
    "paper": 1,
    "qNum": 10,
    "paperPage": 8,
    "workedPage": 13,
    "answer": "D",
    "topic": "graphs",
    "secondaryTopic": "trigonometry",
    "tags": [
      "三角函数",
      "递推数列",
      "图像变换"
    ],
    "snippet": "When the graph is reflected in the line y = 1, we obtain the following: x y 0 π 2 π − π − 2 π"
  },
  {
    "id": "Specimen-P1-Q11",
    "year": "Specimen",
    "paper": 1,
    "qNum": 11,
    "paperPage": 8,
    "workedPage": 14,
    "answer": "E",
    "topic": "exp_log",
    "secondaryTopic": "number_stats",
    "tags": [
      "对数",
      "递推数列"
    ],
    "snippet": "Writing y = 2 x, the equation becomes y 2 − 8 y +15 = 0, which factorises to give ( y − 3)( y − 5) = 0. Thus y = 3 or y = 5, so 2 x = 3 or 2 x = …"
  },
  {
    "id": "Specimen-P1-Q12",
    "year": "Specimen",
    "paper": 1,
    "qNum": 12,
    "paperPage": 9,
    "workedPage": 15,
    "answer": "D",
    "topic": "geometry",
    "tags": [
      "三角函数",
      "递推数列",
      "平面几何"
    ],
    "snippet": "The volume of the prism is the length times the cross-sectional area, so we need to work out the area of the equilateral triangle: A B C"
  },
  {
    "id": "Specimen-P1-Q13",
    "year": "Specimen",
    "paper": 1,
    "qNum": 13,
    "paperPage": 9,
    "workedPage": 16,
    "answer": "C",
    "topic": "differentiation",
    "tags": [
      "驻点与极值",
      "递推数列"
    ],
    "snippet": "We can determine the answer to this question by locating the stationary points of the function f( x ) = x 4 − 4 x 3 + 4 x 2 − 10. We have f ′"
  },
  {
    "id": "Specimen-P1-Q14",
    "year": "Specimen",
    "paper": 1,
    "qNum": 14,
    "paperPage": 10,
    "workedPage": 17,
    "answer": "D",
    "topic": "exp_log",
    "tags": [
      "对数",
      "递推数列",
      "直线与斜率"
    ],
    "snippet": "If the graph is a straight line, then we must have (log y ) = m (log x ) + c for some m and c; this is just the usual straight-line equation with…"
  },
  {
    "id": "Specimen-P1-Q15",
    "year": "Specimen",
    "paper": 1,
    "qNum": 15,
    "paperPage": 10,
    "workedPage": 18,
    "answer": "A",
    "topic": "integration",
    "secondaryTopic": "differentiation",
    "tags": [
      "定积分",
      "驻点与极值",
      "递推数列"
    ],
    "snippet": "We start by evaluating the integral to obtain ∫ 1 ( x − a ) 2 d x = ∫ 1"
  },
  {
    "id": "Specimen-P1-Q16",
    "year": "Specimen",
    "paper": 1,
    "qNum": 16,
    "paperPage": 11,
    "workedPage": 19,
    "answer": "E",
    "topic": "number_stats",
    "tags": [
      "递推数列",
      "数论与整除",
      "充要条件"
    ],
    "snippet": "We begin by simplifying this expression; we write each term as a product of prime powers to obtain: 10 c − 2 d × 20 2 c + d 8 c × 125 c + d ="
  },
  {
    "id": "Specimen-P1-Q17",
    "year": "Specimen",
    "paper": 1,
    "qNum": 17,
    "paperPage": 11,
    "workedPage": 20,
    "answer": "D",
    "topic": "algebra",
    "tags": [
      "递推数列",
      "二次函数与判别式"
    ],
    "snippet": "The quadratic equation can be written as ax 2 + ( a − 2) x − 2 = 0, which has discriminant ( a − 2) 2 − 4 a ( − 2) = a 2 − 4 a + 4 + 8 a = a 2 + …"
  },
  {
    "id": "Specimen-P1-Q18",
    "year": "Specimen",
    "paper": 1,
    "qNum": 18,
    "paperPage": 12,
    "workedPage": 21,
    "answer": "B",
    "topic": "trigonometry",
    "secondaryTopic": "graphs",
    "tags": [
      "切线",
      "三角函数",
      "递推数列"
    ],
    "snippet": "We first consider each of the inequalities separately. A sketch of the graph of y = tan x for 0 6 x 6 π is as follows: x y"
  },
  {
    "id": "Specimen-P1-Q19",
    "year": "Specimen",
    "paper": 1,
    "qNum": 19,
    "paperPage": 12,
    "workedPage": 22,
    "answer": "D",
    "topic": "sequences",
    "tags": [
      "等差数列",
      "等比数列",
      "递推数列"
    ],
    "snippet": "The first four terms are 4, 4 r, 4 r 2 and 4 r 3. We are also given that 4, 4 r and 4 r 3 are three successive terms of an arithmetic series. We …"
  },
  {
    "id": "Specimen-P1-Q20",
    "year": "Specimen",
    "paper": 1,
    "qNum": 20,
    "paperPage": 13,
    "workedPage": 23,
    "answer": "G",
    "topic": "sequences",
    "tags": [
      "二项式展开",
      "递推数列",
      "平面几何"
    ],
    "snippet": "We expand each of the terms up to the term in x 2 using the binomial theorem: (1 + 2 x + 3 x 2 ) 6 = 1 + 6(2 x + 3 x 2 ) + 15(2 x + 3 x 2 ) 2 + ·…"
  },
  {
    "id": "Specimen-P2-Q1",
    "year": "Specimen",
    "paper": 2,
    "qNum": 1,
    "paperPage": 3,
    "workedPage": 4,
    "answer": "B",
    "topic": "coordinate",
    "reasoning": "reasoning_app",
    "tags": [
      "圆"
    ],
    "snippet": "We first divide by 2 to get x 2 + y 2 +..., then complete the square for x and y: 2 x + 2 y − 8 x + 12 y + 15 = 0"
  },
  {
    "id": "Specimen-P2-Q2",
    "year": "Specimen",
    "paper": 2,
    "qNum": 2,
    "paperPage": 3,
    "workedPage": 5,
    "answer": "B",
    "topic": "differentiation",
    "reasoning": "reasoning_app",
    "tags": [
      "直线与斜率"
    ],
    "snippet": "We expand the brackets and divide through by the denominator to write everything as a single power of x: y = (3 x − 2) 2"
  },
  {
    "id": "Specimen-P2-Q3",
    "year": "Specimen",
    "paper": 2,
    "qNum": 3,
    "paperPage": 4,
    "workedPage": 6,
    "answer": "C",
    "topic": "algebra",
    "reasoning": "proof_error",
    "tags": [
      "二项式展开",
      "充要条件",
      "证明步骤找错"
    ],
    "snippet": "We can determine whether x = − 4 and/or x = − 1 are solutions by substituting them back into the original equation. Substituting x = − 4 gives √"
  },
  {
    "id": "Specimen-P2-Q4",
    "year": "Specimen",
    "paper": 2,
    "qNum": 4,
    "paperPage": 5,
    "workedPage": 7,
    "answer": "A",
    "topic": "number_stats",
    "reasoning": "logic",
    "tags": [
      "反例证伪"
    ],
    "snippet": "The statement is a ‘for all’ statement, and can be expressed as a conditional statement: For every card, if it has a vowel on its front, then it …"
  },
  {
    "id": "Specimen-P2-Q5",
    "year": "Specimen",
    "paper": 2,
    "qNum": 5,
    "paperPage": 5,
    "workedPage": 8,
    "answer": "A",
    "topic": "exp_log",
    "reasoning": "reasoning_app",
    "tags": [
      "对数"
    ],
    "snippet": "The target log 3 2 suggests that we want to take logarithms of both sides of the given approxi- mation to base 3, giving log 3 2 ≈ log 3 3"
  },
  {
    "id": "Specimen-P2-Q6",
    "year": "Specimen",
    "paper": 2,
    "qNum": 6,
    "paperPage": 6,
    "workedPage": 9,
    "answer": "F",
    "topic": "number_stats",
    "reasoning": "reasoning_app",
    "tags": [
      "数值推理"
    ],
    "snippet": "The area of the rectangle is height times width, so height = area width"
  },
  {
    "id": "Specimen-P2-Q7",
    "year": "Specimen",
    "paper": 2,
    "qNum": 7,
    "paperPage": 7,
    "workedPage": 10,
    "answer": "C",
    "topic": "graphs",
    "reasoning": "reasoning_app",
    "tags": [
      "函数图像"
    ],
    "snippet": "A simple way to decide between the four given options is to determine which of the points (1, 0), ( − 1, 0), (0, 1) and (0, − 1) lie on the graph…"
  },
  {
    "id": "Specimen-P2-Q8",
    "year": "Specimen",
    "paper": 2,
    "qNum": 8,
    "paperPage": 8,
    "workedPage": 11,
    "answer": "C",
    "topic": "number_stats",
    "reasoning": "logic",
    "tags": [
      "充要条件"
    ],
    "snippet": "We could start by trying a few examples to get a feeling for the statement. • n = 0 gives 0 + 1 + 2 + 3 = 6, so ( ∗ ) is true in this case. • n =…"
  },
  {
    "id": "Specimen-P2-Q9",
    "year": "Specimen",
    "paper": 2,
    "qNum": 9,
    "paperPage": 8,
    "workedPage": 12,
    "answer": "E",
    "topic": "algebra",
    "reasoning": "logic",
    "tags": [
      "逆否与否定命题"
    ],
    "snippet": "If a statement is false, then its negation is true. The negation of ‘for all x, P’ is ‘there exists x such that not P’. So in this case, a negati…"
  },
  {
    "id": "Specimen-P2-Q10",
    "year": "Specimen",
    "paper": 2,
    "qNum": 10,
    "paperPage": 9,
    "workedPage": 13,
    "answer": "E",
    "topic": "graphs",
    "secondaryTopic": "exp_log",
    "reasoning": "reasoning_app",
    "tags": [
      "对数",
      "函数图像"
    ],
    "snippet": "We can start by finding the value of y when x is close to 1. When x = 1. 1, say, y = log 1. 1 2, which is equivalent to 1. 1 y = 2. Now 1. 1 2 = …"
  },
  {
    "id": "Specimen-P2-Q11",
    "year": "Specimen",
    "paper": 2,
    "qNum": 11,
    "paperPage": 10,
    "workedPage": 14,
    "answer": "D",
    "topic": "exp_log",
    "secondaryTopic": "trigonometry",
    "reasoning": "reasoning_app",
    "tags": [
      "三角函数",
      "对数"
    ],
    "snippet": "We work out or approximate all five numbers. A tan ( 3 π"
  },
  {
    "id": "Specimen-P2-Q12",
    "year": "Specimen",
    "paper": 2,
    "qNum": 12,
    "paperPage": 10,
    "workedPage": 15,
    "answer": "A",
    "topic": "algebra",
    "reasoning": "reasoning_app",
    "tags": [
      "多项式",
      "因式与余式定理"
    ],
    "snippet": "This is an application of the remainder theorem. If we divide p ( x ) by ( x − 1), we get a quotient q ( x ) and a remainder r. We can write this…"
  },
  {
    "id": "Specimen-P2-Q13",
    "year": "Specimen",
    "paper": 2,
    "qNum": 13,
    "paperPage": 11,
    "workedPage": 16,
    "answer": "C",
    "topic": "number_stats",
    "reasoning": "reasoning_app",
    "tags": [
      "统计量"
    ],
    "snippet": "Let us indicate the runners by their initials, and write A > B to mean that A beat B. We are given F > G, H > L, L > G and R > G, which combine t…"
  },
  {
    "id": "Specimen-P2-Q14",
    "year": "Specimen",
    "paper": 2,
    "qNum": 14,
    "paperPage": 11,
    "workedPage": 17,
    "answer": "B",
    "topic": "differentiation",
    "secondaryTopic": "algebra",
    "reasoning": "reasoning_app",
    "tags": [
      "驻点与极值",
      "多项式"
    ],
    "snippet": "We can work out the locations of the local maxima and minima by solving d y d x = 0. We have d y"
  },
  {
    "id": "Specimen-P2-Q15",
    "year": "Specimen",
    "paper": 2,
    "qNum": 15,
    "paperPage": 12,
    "workedPage": 19,
    "answer": "E",
    "topic": "algebra",
    "reasoning": "reasoning_app",
    "tags": [
      "递推数列",
      "不等式"
    ],
    "snippet": "1 If we multiply the original inequality a > b by − 1, we obtain − a 6 − b, since multiplying by a negative number reverses the inequality. This …"
  },
  {
    "id": "Specimen-P2-Q16",
    "year": "Specimen",
    "paper": 2,
    "qNum": 16,
    "paperPage": 12,
    "workedPage": 20,
    "answer": "A",
    "topic": "sequences",
    "reasoning": "reasoning_app",
    "tags": [
      "等差数列",
      "等比数列"
    ],
    "snippet": "We start by calculating the first few terms of the sequence: a 1 = 2 a 2 = 2 + ( − 1) = 1"
  },
  {
    "id": "Specimen-P2-Q17",
    "year": "Specimen",
    "paper": 2,
    "qNum": 17,
    "paperPage": 13,
    "workedPage": 21,
    "answer": "E",
    "topic": "algebra",
    "reasoning": "logic",
    "tags": [
      "充要条件",
      "逆否与否定命题"
    ],
    "snippet": "We are being asked to negate the statement ‘ n is an S -number’, that is, to negate the statement for every factor m of n with m > 1, the number …"
  },
  {
    "id": "Specimen-P2-Q18",
    "year": "Specimen",
    "paper": 2,
    "qNum": 18,
    "paperPage": 14,
    "workedPage": 22,
    "answer": "E",
    "topic": "number_stats",
    "reasoning": "reasoning_app",
    "tags": [
      "单调性",
      "统计量"
    ],
    "snippet": "We can approach this algebraically or just by reasoning about numbers. We begin with an algebraic approach. Let the five numbers be, in increasin…"
  },
  {
    "id": "Specimen-P2-Q19",
    "year": "Specimen",
    "paper": 2,
    "qNum": 19,
    "paperPage": 15,
    "workedPage": 23,
    "answer": "B",
    "topic": "algebra",
    "reasoning": "reasoning_app",
    "tags": [
      "代数变形"
    ],
    "snippet": "The first equation can be rewritten as f( x ) = x 3 + ax 2 − bx − c = 0 (1) and the second equation as g( x ) = x 3 − ax 2 − bx + c = 0. (2)"
  },
  {
    "id": "Specimen-P2-Q20",
    "year": "Specimen",
    "paper": 2,
    "qNum": 20,
    "paperPage": 16,
    "workedPage": 24,
    "answer": "D",
    "topic": "exp_log",
    "secondaryTopic": "number_stats",
    "reasoning": "logic",
    "tags": [
      "递推数列",
      "平面几何"
    ],
    "snippet": "For ease of explanation, we say ‘Mr X is true/false’ as a shorthand for ‘Mr X’s statement is true/false’. Of these statements, Ms Q and Mr T give…"
  }
];

export function getQuestionSource(q: TmuaQuestion): QuestionSource {
  return q.source ?? 'tmua';
}

export function getQuestionPdfUrl(q: TmuaQuestion): string {
  if (q.customPaperUrl) return q.customPaperUrl;
  const set = PAPER_SET_MAP[q.year];
  const base = q.paper === 1 ? set.p1 : set.p2;
  return `${base}#page=${q.paperPage}`;
}

export function getWorkedPdfUrl(q: TmuaQuestion): string {
  if (q.source && q.source !== 'tmua') {
    return q.customWorkedUrl ?? '';
  }
  const set = PAPER_SET_MAP[q.year];
  const base = q.paper === 1 ? set.w1 : set.w2;
  return `${base}#page=${q.workedPage}`;
}

export function getAnswerKeyPdfUrl(q: TmuaQuestion): string {
  if (q.source && q.source !== 'tmua') {
    return q.customAnswerKeyUrl ?? '';
  }
  return PAPER_SET_MAP[q.year].keys;
}

export function getQuestionPreview(q: TmuaQuestion): string {
  return LATEX_PREVIEWS[q.id] ?? q.snippet;
}

export function formatQuestionId(q: TmuaQuestion): string {
  const src = getQuestionSource(q);
  if (src === 'esat') {
    const mod = q.esatModule ?? (q.paper === 1 ? 'M1' : 'M2');
    const exam = q.esatExam ?? (mod === 'M1' ? 'NSAA' : 'ENGAA');
    return `ESAT ${mod} (${exam}) · ${q.year} - Q${String(q.qNum).padStart(2, '0')}`;
  }
  if (src === 'weixun') {
    return `唯寻 · ${q.weixunLabel ?? q.id}`;
  }
  const yearLabel = q.year === 'Specimen' ? 'Specimen' : q.year;
  return `${yearLabel} - P${q.paper} - Q${String(q.qNum).padStart(2, '0')}`;
}


