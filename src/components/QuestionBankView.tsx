import { useState, useMemo } from 'react';
import {
  Search,
  ExternalLink,
  BookOpen,
  Bookmark,
  CheckCircle2,
  Circle,
  Eye,
  EyeOff,
  RotateCcw,
  FileText,
} from 'lucide-react';
import {
  TMUA_QUESTIONS,
  PAPER_SETS,
  TOPICS,
  TOPIC_MAP,
  REASONING_TYPES,
  REASONING_MAP,
  TmuaQuestion,
  YearId,
  TopicId,
  ReasoningId,
  getQuestionPdfUrl,
  getWorkedPdfUrl,
  getQuestionPreview,
  formatQuestionId,
} from '../data/tmuaData';
import { StudyState } from '../hooks/useStudyState';
import { PdfViewMode } from './PdfInspectorPane';
import { MathText } from './MathText';

export interface BankFilters {
  search: string;
  paper: 'all' | 1 | 2;
  year: 'all' | YearId;
  topic: 'all' | TopicId;
  reasoning: 'all' | ReasoningId;
  status: 'all' | 'todo' | 'done' | 'bookmarked';
  sortBy: 'year_desc' | 'q_asc' | 'q_desc';
}

export const INITIAL_FILTERS: BankFilters = {
  search: '',
  paper: 'all',
  year: 'all',
  topic: 'all',
  reasoning: 'all',
  status: 'all',
  sortBy: 'year_desc',
};

interface QuestionBankViewProps {
  filters: BankFilters;
  onFiltersChange: (next: BankFilters) => void;
  studyState: StudyState;
  selectedQuestionId: string | null;
  onSelectQuestion: (q: TmuaQuestion, mode?: PdfViewMode, filteredList?: TmuaQuestion[]) => void;
  onToggleCompleted: (id: string) => void;
  onToggleBookmarked: (id: string) => void;
}

const YEAR_ORDER: Record<YearId, number> = {
  '2023': 9,
  '2022': 8,
  '2021': 7,
  '2020': 6,
  '2019': 5,
  '2018': 4,
  '2017': 3,
  '2016': 2,
  Specimen: 1,
};

export function QuestionBankView({
  filters,
  onFiltersChange,
  studyState,
  selectedQuestionId,
  onSelectQuestion,
  onToggleCompleted,
  onToggleBookmarked,
}: QuestionBankViewProps) {
  const [revealAllAnswers, setRevealAllAnswers] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const hasActiveFilters =
    filters.search.trim() !== '' ||
    filters.paper !== 'all' ||
    filters.year !== 'all' ||
    filters.topic !== 'all' ||
    filters.reasoning !== 'all' ||
    filters.status !== 'all';

  // Base set filtered by paper + year + search + status (used to compute live topic counts)
  const baseFiltered = useMemo(() => {
    const query = filters.search.trim().toLowerCase();
    return TMUA_QUESTIONS.filter((q) => {
      if (filters.paper !== 'all' && q.paper !== filters.paper) return false;
      if (filters.year !== 'all' && q.year !== filters.year) return false;
      if (filters.status === 'done' && !studyState.completed[q.id]) return false;
      if (filters.status === 'todo' && studyState.completed[q.id]) return false;
      if (filters.status === 'bookmarked' && !studyState.bookmarked[q.id]) return false;
      if (query) {
        const topic = TOPIC_MAP[q.topic];
        const sec = q.secondaryTopic ? TOPIC_MAP[q.secondaryTopic] : null;
        const reasoning = q.reasoning ? REASONING_MAP[q.reasoning] : null;
        const note = studyState.notes[q.id] || '';
        const haystack = [
          q.id,
          formatQuestionId(q),
          `${q.year} p${q.paper} q${q.qNum}`,
          `paper ${q.paper}`,
          topic.zh,
          topic.en,
          sec?.zh || '',
          sec?.en || '',
          reasoning?.zh || '',
          reasoning?.en || '',
          q.tags.join(' '),
          getQuestionPreview(q),
          q.snippet,
          note,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  }, [filters.paper, filters.year, filters.status, filters.search, studyState]);

  // Topic counts within current paper/year/search/status scope
  const topicCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const q of baseFiltered) {
      if (filters.reasoning !== 'all' && q.reasoning !== filters.reasoning) continue;
      map[q.topic] = (map[q.topic] || 0) + 1;
      if (q.secondaryTopic) {
        map[q.secondaryTopic] = (map[q.secondaryTopic] || 0) + 1;
      }
    }
    return map;
  }, [baseFiltered, filters.reasoning]);

  // Reasoning counts within current paper/year/topic/search/status scope
  const reasoningCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const q of baseFiltered) {
      if (!q.reasoning) continue;
      if (filters.topic !== 'all' && q.topic !== filters.topic && q.secondaryTopic !== filters.topic) continue;
      map[q.reasoning] = (map[q.reasoning] || 0) + 1;
    }
    return map;
  }, [baseFiltered, filters.topic]);

  // Final filtered & sorted list
  const filteredQuestions = useMemo(() => {
    const list = baseFiltered.filter((q) => {
      if (filters.topic !== 'all' && q.topic !== filters.topic && q.secondaryTopic !== filters.topic) {
        return false;
      }
      if (filters.reasoning !== 'all' && q.reasoning !== filters.reasoning) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (filters.sortBy === 'q_asc') {
        return a.qNum - b.qNum || YEAR_ORDER[b.year] - YEAR_ORDER[a.year] || a.paper - b.paper;
      }
      if (filters.sortBy === 'q_desc') {
        return b.qNum - a.qNum || YEAR_ORDER[b.year] - YEAR_ORDER[a.year] || a.paper - b.paper;
      }
      return YEAR_ORDER[b.year] - YEAR_ORDER[a.year] || a.paper - b.paper || a.qNum - b.qNum;
    });
  }, [baseFiltered, filters.topic, filters.reasoning, filters.sortBy]);

  const completedInFiltered = useMemo(
    () => filteredQuestions.filter((q) => studyState.completed[q.id]).length,
    [filteredQuestions, studyState.completed]
  );

  const toggleSingleAnswer = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const activeTopicMeta = filters.topic !== 'all' ? TOPIC_MAP[filters.topic] : null;
  const activeReasoningMeta = filters.reasoning !== 'all' ? REASONING_MAP[filters.reasoning] : null;

  return (
    <div className="space-y-6">
      {/* Compact Editorial Intro & Search Row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-[26px] font-semibold tracking-tight text-slate-900 text-balance">
            UAT-UK TMUA 历年真题分类索引
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 max-w-2xl">
            完整收录 2016–2023 真题及早期样卷共 <span className="font-mono tabular-nums font-medium text-slate-900">360</span> 题，每道题均已校准官网原卷与官方解析 PDF 精确页码。
          </p>
        </div>

        {/* Search input */}
        <div className="relative w-full lg:w-80 shrink-0">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={filters.search}
            onChange={(e) => onFiltersChange({ ...filters, search: e.target.value })}
            placeholder="搜索题号、英文关键词或中文考点..."
            aria-label="搜索 TMUA 真题"
            className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#1D4ED8] transition-colors"
          />
        </div>
      </div>

      {/* Filter Panel */}
      <section aria-label="题目筛选条件" className="space-y-4">
        {/* Row 1: Paper Segmented Control + Year Selector */}
        <div className="flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label="按试卷筛选"
            className="inline-flex items-center p-1 bg-slate-200/65 rounded-lg"
          >
            {(
              [
                { id: 'all', label: '全部试卷' },
                { id: 1, label: 'Paper 1 知识应用' },
                { id: 2, label: 'Paper 2 数学推理' },
              ] as const
            ).map((opt) => (
              <button
                key={String(opt.id)}
                type="button"
                onClick={() =>
                  onFiltersChange({
                    ...filters,
                    paper: opt.id,
                    reasoning: opt.id === 1 ? 'all' : filters.reasoning,
                  })
                }
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  filters.paper === opt.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="h-5 w-px bg-slate-200 hidden sm:block" aria-hidden="true" />

          {/* Year selector buttons */}
          <div className="flex flex-wrap items-center gap-1" role="group" aria-label="按年份筛选">
            <button
              type="button"
              onClick={() => onFiltersChange({ ...filters, year: 'all' })}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                filters.year === 'all'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-900'
              }`}
            >
              全部年份
            </button>
            {PAPER_SETS.map((ps) => (
              <button
                key={ps.year}
                type="button"
                onClick={() => onFiltersChange({ ...filters, year: ps.year })}
                className={`px-2.5 py-1.5 text-xs font-mono tabular-nums font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  filters.year === ps.year
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-900'
                }`}
              >
                {ps.year === 'Specimen' ? '样卷' : ps.year}
              </button>
            ))}
          </div>
        </div>

        {/* Row 2: 10 Syllabus Topics */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-medium text-slate-700">考纲知识点分类（含主考点与交叉考点）</span>
            {activeTopicMeta && (
              <span className="hidden sm:inline text-slate-500 truncate max-w-md">
                {activeTopicMeta.en} — {activeTopicMeta.description}
              </span>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="按知识点筛选">
            <button
              type="button"
              onClick={() => onFiltersChange({ ...filters, topic: 'all' })}
              className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                filters.topic === 'all'
                  ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              全部考点
            </button>
            {TOPICS.map((t) => {
              const cnt = topicCounts[t.id] || 0;
              const active = filters.topic === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onFiltersChange({ ...filters, topic: active ? 'all' : t.id })}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                    active
                      ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <span>{t.zh}</span>
                  <span
                    className={`font-mono tabular-nums text-[11px] ${
                      active ? 'text-blue-100' : 'text-slate-400'
                    }`}
                  >
                    {cnt}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Row 3: Paper 2 Reasoning Categories (visible when Paper is All or 2) */}
        {filters.paper !== 1 && (
          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="font-medium text-slate-700">Paper 2 数学推理与证明专项</span>
              {activeReasoningMeta && (
                <span className="hidden sm:inline text-slate-500 truncate max-w-md">
                  {activeReasoningMeta.en} — {activeReasoningMeta.description}
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="按 Paper 2 推理题型筛选">
              <button
                type="button"
                onClick={() => onFiltersChange({ ...filters, reasoning: 'all' })}
                className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                  filters.reasoning === 'all'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                不限推理题型
              </button>
              {REASONING_TYPES.map((r) => {
                const cnt = reasoningCounts[r.id] || 0;
                const active = filters.reasoning === r.id;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() =>
                      onFiltersChange({
                        ...filters,
                        paper: active ? filters.paper : 2,
                        reasoning: active ? 'all' : r.id,
                      })
                    }
                    className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                      active
                        ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <span>{r.zh}</span>
                    <span
                      className={`font-mono tabular-nums text-[11px] ${
                        active ? 'text-blue-100' : 'text-slate-400'
                      }`}
                    >
                      {cnt}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Toolbar above Question Index */}
      <div className="flex flex-wrap items-center justify-between gap-3 py-3 border-y border-slate-200 text-xs">
        <div className="flex flex-wrap items-center gap-3 text-slate-600">
          <span className="font-mono tabular-nums text-slate-900 font-medium">
            共 {filteredQuestions.length} 题
          </span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span className="font-mono tabular-nums">
            已完成 {completedInFiltered} / {filteredQuestions.length}
          </span>
          {hasActiveFilters && (
            <>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <button
                type="button"
                onClick={() => onFiltersChange(INITIAL_FILTERS)}
                className="inline-flex items-center gap-1 text-[#1D4ED8] hover:text-[#1E40AF] font-medium whitespace-nowrap"
              >
                <RotateCcw className="w-3 h-3" />
                <span>重置筛选</span>
              </button>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Status Filter */}
          <div className="inline-flex items-center bg-slate-100 rounded-md p-0.5">
            {(
              [
                { id: 'all', label: '全部' },
                { id: 'todo', label: '未做' },
                { id: 'done', label: '已完成' },
                { id: 'bookmarked', label: '错题本' },
              ] as const
            ).map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => onFiltersChange({ ...filters, status: st.id })}
                className={`px-2.5 py-1 text-xs font-medium rounded-xs transition-colors whitespace-nowrap shrink-0 ${
                  filters.status === st.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>

          {/* Sort Select */}
          <label className="sr-only" htmlFor="sort-questions">
            排序方式
          </label>
          <select
            id="sort-questions"
            value={filters.sortBy}
            onChange={(e) =>
              onFiltersChange({ ...filters, sortBy: e.target.value as BankFilters['sortBy'] })
            }
            className="px-2.5 py-1.5 text-xs font-medium bg-white border border-slate-200 rounded-md text-slate-700 focus:outline-none focus:border-[#1D4ED8]"
          >
            <option value="year_desc">按年份倒序</option>
            <option value="q_asc">按题号由易到难 (Q1→Q20)</option>
            <option value="q_desc">按题号由难到易 (Q20→Q1)</option>
          </select>

          {/* Global Answer Reveal */}
          <button
            type="button"
            onClick={() => setRevealAllAnswers((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
          >
            {revealAllAnswers ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{revealAllAnswers ? '隐藏答案' : '显示全部答案'}</span>
          </button>
        </div>
      </div>

      {/* Question Index List (Zero-Pill Editorial Table Style) */}
      {filteredQuestions.length === 0 ? (
        <div className="py-16 text-center bg-white border border-slate-200 rounded-lg">
          <p className="text-sm font-medium text-slate-900">当前筛选条件下暂无匹配的 TMUA 真题</p>
          <p className="mt-1 text-xs text-slate-500">请尝试切换年份、知识点或清空搜索关键词。</p>
          <button
            type="button"
            onClick={() => onFiltersChange(INITIAL_FILTERS)}
            className="mt-4 px-4 py-2 text-xs font-medium text-white bg-[#1D4ED8] rounded-md hover:bg-[#1E40AF] transition-colors"
          >
            重置所有筛选条件
          </button>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-200 overflow-hidden">
          {filteredQuestions.map((q) => {
            const isSelected = selectedQuestionId === q.id;
            const isDone = Boolean(studyState.completed[q.id]);
            const isMarked = Boolean(studyState.bookmarked[q.id]);
            const hasNote = Boolean(studyState.notes[q.id]);
            const showAns = revealAllAnswers || Boolean(revealedIds[q.id]);

            const topicMeta = TOPIC_MAP[q.topic];
            const secondaryMeta = q.secondaryTopic ? TOPIC_MAP[q.secondaryTopic] : null;
            const reasoningMeta = q.reasoning ? REASONING_MAP[q.reasoning] : null;

            return (
              <article
                key={q.id}
                className={`group px-4 sm:px-5 py-4 transition-colors ${
                  isSelected ? 'bg-[#1D4ED8]/[0.04]' : 'hover:bg-slate-50/80'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  {/* Left: Checkbox + Question Metadata & Excerpt */}
                  <div className="flex items-start gap-3 min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() => onToggleCompleted(q.id)}
                      aria-label={isDone ? `取消标记 ${q.id} 为已完成` : `标记 ${q.id} 为已完成`}
                      title={isDone ? '已完成（点击取消）' : '标记已完成'}
                      className={`mt-0.5 p-1 rounded-md transition-colors shrink-0 ${
                        isDone
                          ? 'text-[#059669] hover:bg-emerald-50'
                          : 'text-slate-300 hover:text-slate-500 hover:bg-slate-100'
                      }`}
                    >
                      {isDone ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
                    </button>

                    <div className="min-w-0 flex-1">
                      {/* Top Metadata Line — strictly unboxed text with typographic separators */}
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                        <button
                          type="button"
                          onClick={() => onSelectQuestion(q, 'paper', filteredQuestions)}
                          className="font-mono tabular-nums font-semibold text-slate-900 hover:text-[#1D4ED8] transition-colors text-left whitespace-nowrap"
                        >
                          {formatQuestionId(q)}
                        </button>
                        <span aria-hidden="true" className="text-slate-300">/</span>
                        <span className="font-medium text-slate-800">{topicMeta.zh}</span>
                        {secondaryMeta && (
                          <>
                            <span aria-hidden="true" className="text-slate-300">+</span>
                            <span className="text-slate-600">{secondaryMeta.zh}</span>
                          </>
                        )}
                        {reasoningMeta && (
                          <>
                            <span aria-hidden="true" className="text-slate-300">·</span>
                            <span className="text-[#1D4ED8] font-medium">{reasoningMeta.zh}</span>
                          </>
                        )}
                        {q.tags.length > 0 && (
                          <>
                            <span aria-hidden="true" className="text-slate-300">·</span>
                            <span className="text-slate-500">{q.tags.join(' / ')}</span>
                          </>
                        )}
                        {isDone && (
                          <>
                            <span aria-hidden="true" className="text-slate-300">·</span>
                            <span className="text-[#059669] font-medium">已完成</span>
                          </>
                        )}
                        {hasNote && (
                          <>
                            <span aria-hidden="true" className="text-slate-300">·</span>
                            <span className="text-slate-500">有笔记</span>
                          </>
                        )}
                      </div>

                      {/* Proofread LaTeX Question Statement */}
                      <div
                        onClick={() => onSelectQuestion(q, 'paper', filteredQuestions)}
                        className="mt-2 text-sm text-slate-800 leading-relaxed cursor-pointer group-hover:text-slate-950 transition-colors"
                      >
                        <MathText text={getQuestionPreview(q)} />
                      </div>

                      {/* Bottom Quiet PDF Page Coordinates */}
                      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 font-mono tabular-nums">
                        <span>原卷第 {q.paperPage} 页</span>
                        <span aria-hidden="true" className="text-slate-300">·</span>
                        <span>解析第 {q.workedPage} 页</span>
                        <span aria-hidden="true" className="text-slate-300">·</span>
                        <button
                          type="button"
                          onClick={() => toggleSingleAnswer(q.id)}
                          className="font-sans text-slate-600 hover:text-slate-900 underline decoration-slate-300 underline-offset-2 transition-colors"
                        >
                          {showAns ? `官方答案：${q.answer}` : '核对答案'}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Right: Direct PDF Jump & Preview Actions */}
                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-1.5 shrink-0 pl-8 sm:pl-0">
                    <button
                      type="button"
                      onClick={() => onSelectQuestion(q, 'paper', filteredQuestions)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                        isSelected
                          ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-[#1D4ED8]/40 hover:text-[#1D4ED8]'
                      }`}
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>页内预览</span>
                    </button>

                    <a
                      href={getQuestionPdfUrl(q)}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`在新标签页打开 ${q.year} Paper ${q.paper} 原题 PDF 第 ${q.paperPage} 页`}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#1D4ED8] bg-[#1D4ED8]/[0.07] hover:bg-[#1D4ED8]/[0.14] rounded-md transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>官网原题</span>
                      <span className="font-mono tabular-nums">p.{q.paperPage}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>

                    <a
                      href={getWorkedPdfUrl(q)}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`在新标签页打开 ${q.year} Paper ${q.paper} 官方详尽解析 PDF 第 ${q.workedPage} 页`}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200/80 rounded-md transition-colors whitespace-nowrap shrink-0"
                    >
                      <BookOpen className="w-3 h-3" />
                      <span>解析</span>
                      <span className="font-mono tabular-nums">p.{q.workedPage}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => onToggleBookmarked(q.id)}
                      aria-label={isMarked ? `从错题本移除 ${q.id}` : `收藏 ${q.id} 到错题本`}
                      title={isMarked ? '已收藏（点击取消）' : '加入错题本'}
                      className={`p-1.5 rounded-md border transition-colors shrink-0 ${
                        isMarked
                          ? 'text-[#B45309] bg-[#D97706]/10 border-[#D97706]/30'
                          : 'text-slate-400 bg-white border-slate-200 hover:text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <Bookmark className={`w-3.5 h-3.5 ${isMarked ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
