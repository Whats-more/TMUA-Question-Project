import { useMemo } from 'react';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import {
  PAPER_SETS,
  TMUA_QUESTIONS,
  OFFICIAL_RESOURCES,
  YearId,
} from '../data/tmuaData';
import {
  ESAT_PAPER_SETS,
  ESAT_QUESTIONS,
  ESAT_OFFICIAL_RESOURCES,
} from '../data/esatData';
import {
  WEIXUN_MC_SETS,
  WEIXUN_HW_SETS,
  WEIXUN_QUESTIONS,
} from '../data/weixunData';
import { SourceToggleState } from '../data/questionSources';
import { AnswerVersion } from '../hooks/useAnswerHistory';
import { SourceToggleBar } from './SourceToggleBar';

interface OfficialPapersViewProps {
  histories: Record<string, AnswerVersion[]>;
  toggles: SourceToggleState;
  onToggleEsat: () => void;
  onToggleWeixun: () => void;
}

export function OfficialPapersView({
  histories,
  toggles,
  onToggleEsat,
  onToggleWeixun,
}: OfficialPapersViewProps) {
  const tmuaYearStats = useMemo(() => {
    const map = new Map<YearId, { total: number; answered: number }>();
    for (const q of TMUA_QUESTIONS) {
      const cur = map.get(q.year) ?? { total: 0, answered: 0 };
      cur.total++;
      if (histories[q.id]?.length > 0) cur.answered++;
      map.set(q.year, cur);
    }
    return map;
  }, [histories]);

  const esatYearStats = useMemo(() => {
    const map = new Map<string, { total: number; answered: number }>();
    for (const q of ESAT_QUESTIONS) {
      const cur = map.get(q.year) ?? { total: 0, answered: 0 };
      cur.total++;
      if (histories[q.id]?.length > 0) cur.answered++;
      map.set(q.year, cur);
    }
    return map;
  }, [histories]);

  const weixunSetStats = useMemo(() => {
    const map = new Map<string, { total: number; answered: number }>();
    for (const q of WEIXUN_QUESTIONS) {
      const key = q.weixunSetKey ?? '';
      const cur = map.get(key) ?? { total: 0, answered: 0 };
      cur.total++;
      if (histories[q.id]?.length > 0) cur.answered++;
      map.set(key, cur);
    }
    return map;
  }, [histories]);

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <div className="space-y-4">
        <header className="pb-5 border-b border-slate-200">
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
            历年官方原卷与讲义 PDF 索引
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-600">
            <span>默认展示 UAT-UK 官网 TMUA 2016–2023 及 Early Specimen 全部 9 套（45 份 PDF）</span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <a
              href={OFFICIAL_RESOURCES.specification}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#1D4ED8] hover:underline whitespace-nowrap shrink-0"
            >
              <span>TMUA 官方考试大纲 PDF</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </header>

        <SourceToggleBar
          toggles={toggles}
          onToggleEsat={onToggleEsat}
          onToggleWeixun={onToggleWeixun}
        />
      </div>

      {/* Section 1: Official TMUA Papers (Always visible) */}
      <section>
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-lg font-bold text-slate-950">
            01. UAT-UK TMUA 历年官方原卷（2016–2023 &amp; Specimen）
          </h2>
          <span className="font-mono text-xs text-slate-500 tabular-nums">
            共 360 题 · 45 份 PDF
          </span>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-slate-600 font-medium">
                <th className="py-3 px-4 whitespace-nowrap">年份套卷</th>
                <th className="py-3 px-4 whitespace-nowrap">已答进度</th>
                <th className="py-3 px-4 whitespace-nowrap">原题 PDF</th>
                <th className="py-3 px-4 whitespace-nowrap">官方详解 PDF</th>
                <th className="py-3 px-4 whitespace-nowrap">答案表</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/80">
              {PAPER_SETS.map((set) => {
                const st = tmuaYearStats.get(set.year) ?? { total: 40, answered: 0 };
                return (
                  <tr key={set.year} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-4 whitespace-nowrap">
                      <div className="font-semibold text-slate-900">{set.label}</div>
                      <div className="text-xs text-slate-500">{set.enLabel}</div>
                    </td>
                    <td className="py-3 px-4 font-mono text-xs tabular-nums whitespace-nowrap">
                      <span
                        className={
                          st.answered > 0
                            ? 'text-emerald-700 font-medium'
                            : 'text-slate-500'
                        }
                      >
                        {st.answered} / {st.total}
                      </span>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <div className="flex items-center gap-3 text-xs">
                        <a
                          href={set.p1}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 text-[#1D4ED8] hover:underline"
                        >
                          <span>Paper 1</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                        <span aria-hidden="true" className="text-slate-300">·</span>
                        <a
                          href={set.p2}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 text-[#1D4ED8] hover:underline"
                        >
                          <span>Paper 2</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      </div>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <div className="flex items-center gap-3 text-xs">
                        <a
                          href={set.w1}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 text-slate-700 hover:text-slate-950 hover:underline"
                        >
                          <span>P1 详解</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                        <span aria-hidden="true" className="text-slate-300">·</span>
                        <a
                          href={set.w2}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 text-slate-700 hover:text-slate-950 hover:underline"
                        >
                          <span>P2 详解</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      </div>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap text-xs">
                      <a
                        href={set.keys}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 text-slate-700 hover:text-slate-950 hover:underline"
                      >
                        <span>Answer Keys</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 2: Official ESAT Pure Math Papers (Only when toggled ON) */}
      {toggles.includeEsat && (
        <section>
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-950">
                02. UAT-UK ESAT 官方纯数学真题（NSAA Part A + ENGAA Part B, 2016–2023）
              </h2>
              <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                <span>仅收录去重后的纯数学题（已剔除物理/化学/生物题）</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <a
                  href={ESAT_OFFICIAL_RESOURCES.math1Guide}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 text-[#1D4ED8] hover:underline whitespace-nowrap shrink-0"
                >
                  <span>ESAT Math 1 官方大纲 PDF</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <a
                  href={ESAT_OFFICIAL_RESOURCES.math2Notes}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 text-[#1D4ED8] hover:underline whitespace-nowrap shrink-0"
                >
                  <span>ESAT Math 2 数学讲义 PDF</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
            <span className="font-mono text-xs text-slate-500 tabular-nums shrink-0">
              共 {ESAT_QUESTIONS.length} 道纯数学题
            </span>
          </div>

          <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80 text-slate-600 font-medium">
                  <th className="py-3 px-4 whitespace-nowrap">年份</th>
                  <th className="py-3 px-4 whitespace-nowrap">已答进度</th>
                  <th className="py-3 px-4 whitespace-nowrap">Math 1 (NSAA Part A)</th>
                  <th className="py-3 px-4 whitespace-nowrap">Math 2 (ENGAA Part B 奇数题)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80">
                {ESAT_PAPER_SETS.map((set) => {
                  const st = esatYearStats.get(set.year) ?? {
                    total: set.math1Count + set.math2Count,
                    answered: 0,
                  };
                  return (
                    <tr key={set.year} className="hover:bg-slate-50/60 transition-colors">
                      <td className="py-3 px-4 whitespace-nowrap">
                        <div className="font-semibold text-slate-900">{set.label}</div>
                        <div className="font-mono text-[11px] text-slate-500 tabular-nums">
                          M1 {set.math1Count} 题 · M2 {set.math2Count} 题
                        </div>
                      </td>
                      <td className="py-3 px-4 font-mono text-xs tabular-nums whitespace-nowrap">
                        <span
                          className={
                            st.answered > 0
                              ? 'text-emerald-700 font-medium'
                              : 'text-slate-500'
                          }
                        >
                          {st.answered} / {st.total}
                        </span>
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <div className="flex items-center gap-3 text-xs">
                          <a
                            href={set.nsaaQp}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 text-[#1D4ED8] hover:underline"
                          >
                            <span>NSAA 原题</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </a>
                          <span aria-hidden="true" className="text-slate-300">·</span>
                          <a
                            href={set.nsaaAk}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 text-slate-700 hover:text-slate-950 hover:underline"
                          >
                            <span>答案表</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </a>
                        </div>
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <div className="flex items-center gap-3 text-xs">
                          <a
                            href={set.engaaQp}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 text-[#1D4ED8] hover:underline"
                          >
                            <span>ENGAA 原题</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </a>
                          <span aria-hidden="true" className="text-slate-300">·</span>
                          <a
                            href={set.engaaAk}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 text-slate-700 hover:text-slate-950 hover:underline"
                          >
                            <span>答案表</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </a>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Section 3: 唯寻 Mock & Camp HW PDFs (Only when toggled ON) */}
      {toggles.includeWeixun && (
        <section className="space-y-6">
          <div>
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-slate-950">
                {toggles.includeEsat ? '03.' : '02.'} 唯寻专题模拟题（MC 1–9，含手写详解）
              </h2>
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                9 套专题 · 144 题 · 18 份本地 PDF
              </span>
            </div>

            <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/80 text-slate-600 font-medium">
                    <th className="py-3 px-4 whitespace-nowrap">专题模块</th>
                    <th className="py-3 px-4 whitespace-nowrap">已答进度</th>
                    <th className="py-3 px-4 whitespace-nowrap">原题 PDF</th>
                    <th className="py-3 px-4 whitespace-nowrap">手写详解 PDF</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80">
                  {WEIXUN_MC_SETS.map((set) => {
                    const st = weixunSetStats.get(set.key) ?? {
                      total: set.questionCount,
                      answered: 0,
                    };
                    return (
                      <tr key={set.key} className="hover:bg-slate-50/60 transition-colors">
                        <td className="py-3 px-4 whitespace-nowrap">
                          <div className="font-semibold text-slate-900">{set.zh}</div>
                          <div className="text-xs text-slate-500">{set.en}</div>
                        </td>
                        <td className="py-3 px-4 font-mono text-xs tabular-nums whitespace-nowrap">
                          <span
                            className={
                              st.answered > 0
                                ? 'text-emerald-700 font-medium'
                                : 'text-slate-500'
                            }
                          >
                            {st.answered} / {st.total}
                          </span>
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap text-xs">
                          <a
                            href={set.qPdf}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 text-[#1D4ED8] hover:underline"
                          >
                            <span>{set.key} 原题</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </a>
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap text-xs">
                          <a
                            href={set.aPdf}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 text-slate-700 hover:text-slate-950 hover:underline"
                          >
                            <span>{set.key} 手写解析</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </a>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h3 className="font-display text-base font-bold text-slate-950">
                  唯寻 Camp 营地作业（Day 1–Day 10 HW）
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  大纲已自动剔除与官网 TMUA 重复的 97 题，仅将 39 道 MAT 拓展题并入知识点大纲；下方可直接打开全部 8 份原始作业 PDF。
                </p>
              </div>
              <span className="font-mono text-xs text-slate-500 tabular-nums shrink-0">
                8 份 PDF · 39 道 MAT 拓展题
              </span>
            </div>

            <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/80 text-slate-600 font-medium">
                    <th className="py-3 px-4 whitespace-nowrap">营地作业</th>
                    <th className="py-3 px-4 whitespace-nowrap">总页数</th>
                    <th className="py-3 px-4 whitespace-nowrap">新增 MAT 拓展题进度</th>
                    <th className="py-3 px-4 whitespace-nowrap">原始作业 PDF</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80">
                  {WEIXUN_HW_SETS.map((hw) => {
                    const st = weixunSetStats.get(hw.key) ?? {
                      total: hw.matCount,
                      answered: 0,
                    };
                    return (
                      <tr key={hw.key} className="hover:bg-slate-50/60 transition-colors">
                        <td className="py-3 px-4 font-semibold text-slate-900 whitespace-nowrap">
                          {hw.label}
                        </td>
                        <td className="py-3 px-4 font-mono text-xs text-slate-500 tabular-nums whitespace-nowrap">
                          {hw.totalPages} 页
                        </td>
                        <td className="py-3 px-4 font-mono text-xs tabular-nums whitespace-nowrap">
                          {hw.matCount > 0 ? (
                            <span
                              className={
                                st.answered > 0
                                  ? 'text-emerald-700 font-medium'
                                  : 'text-slate-500'
                              }
                            >
                              {st.answered} / {st.total}
                            </span>
                          ) : (
                            <span className="text-slate-400">全为 TMUA 真题</span>
                          )}
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap text-xs">
                          <a
                            href={hw.pdf}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 text-[#1D4ED8] hover:underline"
                          >
                            <span>打开 {hw.key}_HW.pdf</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </a>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
