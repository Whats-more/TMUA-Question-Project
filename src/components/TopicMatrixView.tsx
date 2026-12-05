import { useState, useMemo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  TMUA_QUESTIONS,
  PAPER_SETS,
  TOPICS,
  REASONING_TYPES,
  TmuaQuestion,
  TopicId,
  ReasoningId,
  YearId,
  formatQuestionId,
} from '../data/tmuaData';
import { StudyState } from '../hooks/useStudyState';
import { PdfViewMode } from './PdfInspectorPane';

interface TopicMatrixViewProps {
  studyState: StudyState;
  selectedQuestionId: string | null;
  onSelectQuestion: (q: TmuaQuestion, mode?: PdfViewMode, contextList?: TmuaQuestion[]) => void;
  onJumpToTopicFilter: (topic: TopicId, paper?: 'all' | 1 | 2) => void;
  onJumpToReasoningFilter: (reasoning: ReasoningId) => void;
}

export function TopicMatrixView({
  studyState,
  selectedQuestionId,
  onSelectQuestion,
  onJumpToTopicFilter,
  onJumpToReasoningFilter,
}: TopicMatrixViewProps) {
  const [paperScope, setPaperScope] = useState<'all' | 1 | 2>('all');
  const [matrixMode, setMatrixMode] = useState<'topic' | 'reasoning'>('topic');

  const years = useMemo(() => PAPER_SETS.map((s) => s.year), []);

  const scopedQuestions = useMemo(() => {
    if (matrixMode === 'reasoning') {
      return TMUA_QUESTIONS.filter((q) => q.paper === 2);
    }
    return paperScope === 'all'
      ? TMUA_QUESTIONS
      : TMUA_QUESTIONS.filter((q) => q.paper === paperScope);
  }, [paperScope, matrixMode]);

  // Build map: rowId -> year -> TmuaQuestion[]
  const matrixData = useMemo(() => {
    const map: Record<string, Record<YearId, TmuaQuestion[]>> = {};
    const rowIds =
      matrixMode === 'topic' ? TOPICS.map((t) => t.id) : REASONING_TYPES.map((r) => r.id);

    for (const rid of rowIds) {
      map[rid] = {} as Record<YearId, TmuaQuestion[]>;
      for (const yr of years) map[rid][yr] = [];
    }

    for (const q of scopedQuestions) {
      const key = matrixMode === 'topic' ? q.topic : q.reasoning;
      if (key && map[key]) {
        map[key][q.year].push(q);
      }
    }
    return map;
  }, [scopedQuestions, matrixMode, years]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-[26px] font-semibold tracking-tight text-slate-900 text-balance">
            考纲知识点 × 历年考频矩阵
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            按主考点统计每套真题的题号分布。点击任意题号即可在右侧直达官网 PDF 对应页面，点击左侧考点名可进入专题刷题。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="inline-flex items-center p-1 bg-slate-200/65 rounded-lg">
            <button
              type="button"
              onClick={() => setMatrixMode('topic')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                matrixMode === 'topic'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              10 大数学知识点
            </button>
            <button
              type="button"
              onClick={() => setMatrixMode('reasoning')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                matrixMode === 'reasoning'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Paper 2 推理题型
            </button>
          </div>

          {matrixMode === 'topic' && (
            <div className="inline-flex items-center p-1 bg-slate-200/65 rounded-lg">
              {(
                [
                  { id: 'all', label: '全部' },
                  { id: 1, label: 'Paper 1' },
                  { id: 2, label: 'Paper 2' },
                ] as const
              ).map((opt) => (
                <button
                  key={String(opt.id)}
                  type="button"
                  onClick={() => setPaperScope(opt.id)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    paperScope === opt.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Scrollable Matrix Table */}
      <div className="bg-white border border-slate-200 rounded-lg overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[860px]">
          <thead>
            <tr className="border-b border-slate-200 bg-[#F8FAFC] text-xs font-medium text-slate-600">
              <th className="py-3 px-4 w-48 sticky left-0 bg-[#F8FAFC] z-10 border-r border-slate-200">
                {matrixMode === 'topic' ? '知识点模块' : 'Paper 2 推理维度'}
              </th>
              <th className="py-3 px-3 text-right w-16 font-mono tabular-nums border-r border-slate-200">
                总计
              </th>
              {years.map((yr) => (
                <th key={yr} className="py-3 px-2.5 text-center font-mono tabular-nums">
                  {yr === 'Specimen' ? '样卷' : yr}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-xs">
            {(matrixMode === 'topic' ? TOPICS : REASONING_TYPES).map((row) => {
              const rowCells = matrixData[row.id];
              const rowAllQuestions = years.flatMap((yr) => rowCells[yr]);
              const totalCount = rowAllQuestions.length;

              return (
                <tr key={row.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3 px-4 sticky left-0 bg-white z-10 border-r border-slate-200 align-top">
                    <button
                      type="button"
                      onClick={() => {
                        if (matrixMode === 'topic') {
                          onJumpToTopicFilter(row.id as TopicId, paperScope);
                        } else {
                          onJumpToReasoningFilter(row.id as ReasoningId);
                        }
                      }}
                      className="group inline-flex items-center gap-1 font-medium text-slate-900 hover:text-[#1D4ED8] text-left transition-colors"
                    >
                      <span>{row.zh}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#1D4ED8] shrink-0" />
                    </button>
                    <div className="text-[11px] text-slate-500 mt-0.5">{row.en}</div>
                  </td>

                  <td className="py-3 px-3 text-right font-mono tabular-nums font-semibold text-slate-900 border-r border-slate-200 align-top">
                    {totalCount}
                  </td>

                  {years.map((yr) => {
                    const cellQs = rowCells[yr];
                    return (
                      <td
                        key={yr}
                        className="py-2.5 px-2 align-top text-center border-r last:border-r-0 border-slate-100"
                      >
                        {cellQs.length === 0 ? (
                          <span className="text-slate-300 font-mono">—</span>
                        ) : (
                          <div className="flex flex-wrap justify-center gap-1">
                            {cellQs.map((q) => {
                              const isSelected = selectedQuestionId === q.id;
                              const isDone = Boolean(studyState.completed[q.id]);
                              const label =
                                paperScope === 'all' && matrixMode === 'topic'
                                  ? `P${q.paper}-Q${String(q.qNum).padStart(2, '0')}`
                                  : `Q${String(q.qNum).padStart(2, '0')}`;
                              return (
                                <button
                                  key={q.id}
                                  type="button"
                                  onClick={() => onSelectQuestion(q, 'paper', rowAllQuestions)}
                                  title={`${formatQuestionId(q)}（原题 p.${q.paperPage}）`}
                                  className={`px-1.5 py-0.5 font-mono tabular-nums text-[11px] rounded-xs transition-colors whitespace-nowrap ${
                                    isSelected
                                      ? 'bg-[#1D4ED8] text-white font-semibold'
                                      : isDone
                                        ? 'bg-emerald-50 text-[#059669] hover:bg-emerald-100 font-medium'
                                        : 'bg-slate-100 text-slate-700 hover:bg-[#1D4ED8]/10 hover:text-[#1D4ED8]'
                                  }`}
                                >
                                  {label}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-slate-500">
        说明：绿色题号表示已标记完成的题目；点击任一题号将自动定位至 UAT-UK 官网原卷 PDF 对应页码。
      </p>
    </div>
  );
}
