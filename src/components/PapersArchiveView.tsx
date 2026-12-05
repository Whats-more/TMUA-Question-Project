import { ExternalLink, FileText, ArrowRight, BookOpen } from 'lucide-react';
import {
  PAPER_SETS,
  TMUA_QUESTIONS,
  OFFICIAL_RESOURCES,
  YearId,
} from '../data/tmuaData';
import { StudyState } from '../hooks/useStudyState';

interface PapersArchiveViewProps {
  studyState: StudyState;
  onJumpToYearFilter: (year: YearId, paper?: 'all' | 1 | 2) => void;
}

export function PapersArchiveView({
  studyState,
  onJumpToYearFilter,
}: PapersArchiveViewProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-[26px] font-semibold tracking-tight text-slate-900 text-balance">
            UAT-UK 官方历年原卷与解析 PDF 目录
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 max-w-2xl">
            所有链接均直连 UAT-UK 官方资源服务器（esat-tmua.ac.uk / uat-wp.s3.eu-west-2.amazonaws.com），涵盖全部 9 套真题与样卷共计 45 份官方 PDF。
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={OFFICIAL_RESOURCES.specification}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
          >
            <FileText className="w-3.5 h-3.5 text-slate-500" />
            <span>官方考纲 Specification PDF</span>
            <ExternalLink className="w-3 h-3 text-slate-400" />
          </a>
        </div>
      </div>

      {/* Official PDF Directory Table */}
      <div className="bg-white border border-slate-200 rounded-lg overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[780px]">
          <thead>
            <tr className="border-b border-slate-200 bg-[#F8FAFC] text-xs font-medium text-slate-600">
              <th className="py-3 px-4">试卷年份</th>
              <th className="py-3 px-4">Paper 1（知识应用）</th>
              <th className="py-3 px-4">Paper 2（数学推理）</th>
              <th className="py-3 px-4">官方答案表</th>
              <th className="py-3 px-4 text-right">刷题进度</th>
              <th className="py-3 px-4 text-right">分题检索</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-sm">
            {PAPER_SETS.map((set) => {
              const yearQs = TMUA_QUESTIONS.filter((q) => q.year === set.year);
              const doneCount = yearQs.filter((q) => studyState.completed[q.id]).length;

              return (
                <tr key={set.year} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-4 px-4 align-top">
                    <div className="font-semibold text-slate-900 font-display">{set.label}</div>
                    <div className="text-xs text-slate-500 font-mono mt-0.5">{set.enLabel}</div>
                  </td>

                  <td className="py-4 px-4 align-top">
                    <div className="flex flex-col gap-1.5 text-xs">
                      <a
                        href={set.p1}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-[#1D4ED8] hover:text-[#1E40AF] w-fit"
                      >
                        <span>Paper 1 原卷 PDF</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                      <a
                        href={set.w1}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-900 w-fit"
                      >
                        <BookOpen className="w-3 h-3 text-slate-400" />
                        <span>Paper 1 官方详尽解析</span>
                        <ExternalLink className="w-3 h-3 text-slate-400" />
                      </a>
                    </div>
                  </td>

                  <td className="py-4 px-4 align-top">
                    <div className="flex flex-col gap-1.5 text-xs">
                      <a
                        href={set.p2}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-[#1D4ED8] hover:text-[#1E40AF] w-fit"
                      >
                        <span>Paper 2 原卷 PDF</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                      <a
                        href={set.w2}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-900 w-fit"
                      >
                        <BookOpen className="w-3 h-3 text-slate-400" />
                        <span>Paper 2 官方详尽解析</span>
                        <ExternalLink className="w-3 h-3 text-slate-400" />
                      </a>
                    </div>
                  </td>

                  <td className="py-4 px-4 align-top">
                    <a
                      href={set.keys}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 hover:text-[#1D4ED8]"
                    >
                      <span>Answer Keys PDF</span>
                      <ExternalLink className="w-3 h-3 text-slate-400" />
                    </a>
                  </td>

                  <td className="py-4 px-4 align-top text-right font-mono tabular-nums text-xs">
                    <div className="font-medium text-slate-900">
                      {doneCount} / {yearQs.length}
                    </div>
                    <div className="mt-1.5 w-20 ml-auto h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#1D4ED8] transition-all"
                        style={{ width: `${(doneCount / yearQs.length) * 100}%` }}
                      />
                    </div>
                  </td>

                  <td className="py-4 px-4 align-top text-right">
                    <button
                      type="button"
                      onClick={() => onJumpToYearFilter(set.year)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:border-[#1D4ED8]/40 hover:text-[#1D4ED8] transition-colors whitespace-nowrap"
                    >
                      <span>查看 40 题分类</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
