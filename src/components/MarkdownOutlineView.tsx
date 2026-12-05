import { useState, useMemo, useEffect } from 'react';
import {
  Search,
  ChevronDown,
  ChevronRight,
  Check,
  ChevronsUpDown,
  X,
} from 'lucide-react';
import {
  PAPER_SETS,
  TmuaQuestion,
  YearId,
  QuestionSource,
  getQuestionPreview,
  getQuestionSource,
} from '../data/tmuaData';
import {
  SourceToggleState,
  getActiveQuestions,
} from '../data/questionSources';
import {
  OutlineMajorSection,
  buildTopicOutline,
  buildReasoningOutline,
  formatShortQuestionLabel,
} from '../data/markdownOutline';
import { AnswerVersion } from '../hooks/useAnswerHistory';
import { InlineQuestionDrawer } from './InlineQuestionDrawer';
import { SourceToggleBar } from './SourceToggleBar';

export type OutlineMode = 'topic' | 'reasoning';
type PaperFilter = 'all' | 1 | 2;
type StatusFilter = 'all' | 'answered' | 'unanswered';
type SourceFilter = 'all' | QuestionSource;

interface MarkdownOutlineViewProps {
  mode: OutlineMode;
  toggles: SourceToggleState;
  onToggleEsat: () => void;
  onToggleWeixun: () => void;
  histories: Record<string, AnswerVersion[]>;
  expandedQuestionId: string | null;
  onExpandQuestion: (questionId: string | null) => void;
  onSaveAnswer: (
    questionId: string,
    answer: string,
    options?: { note?: string; restoredFrom?: number }
  ) => { saved: boolean; version?: AnswerVersion; reason?: 'empty' | 'unchanged' };
  onDeleteVersion: (questionId: string, versionId: string) => void;
  onClearHistory: (questionId: string) => void;
}

export function MarkdownOutlineView({
  mode,
  toggles,
  onToggleEsat,
  onToggleWeixun,
  histories,
  expandedQuestionId,
  onExpandQuestion,
  onSaveAnswer,
  onDeleteVersion,
  onClearHistory,
}: MarkdownOutlineViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [paperFilter, setPaperFilter] = useState<PaperFilter>('all');
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [yearFilter, setYearFilter] = useState<'all' | YearId>('all');
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});
  const [tocOpenMobile, setTocOpenMobile] = useState(false);

  const hasExtraSources = toggles.includeEsat || toggles.includeWeixun;

  // Reset sourceFilter if the selected source gets toggled off
  useEffect(() => {
    if (sourceFilter === 'esat' && !toggles.includeEsat) {
      setSourceFilter('all');
    }
    if (sourceFilter === 'weixun' && !toggles.includeWeixun) {
      setSourceFilter('all');
    }
  }, [sourceFilter, toggles.includeEsat, toggles.includeWeixun]);

  // Close expanded drawer on Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && expandedQuestionId) {
        // Only close if user is not actively typing in a textarea/input or let blur first
        const activeTag = document.activeElement?.tagName;
        if (activeTag === 'TEXTAREA' || activeTag === 'INPUT') {
          (document.activeElement as HTMLElement).blur();
          return;
        }
        onExpandQuestion(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expandedQuestionId, onExpandQuestion]);

  const baseQuestions = useMemo(() => {
    const active = getActiveQuestions(toggles);
    return mode === 'reasoning'
      ? active.filter((q) => Boolean(q.reasoning))
      : active;
  }, [mode, toggles]);

  const filteredQuestions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return baseQuestions.filter((q) => {
      const src = getQuestionSource(q);
      if (sourceFilter !== 'all' && src !== sourceFilter) {
        return false;
      }
      if (mode === 'topic' && paperFilter !== 'all' && q.paper !== paperFilter) {
        return false;
      }
      if (yearFilter !== 'all') {
        if (src === 'weixun') return false;
        if (q.year !== yearFilter) return false;
      }
      const isAnswered = Boolean(histories[q.id] && histories[q.id].length > 0);
      if (statusFilter === 'answered' && !isAnswered) return false;
      if (statusFilter === 'unanswered' && isAnswered) return false;

      if (query) {
        const shortLabel = formatShortQuestionLabel(q).toLowerCase();
        const fullId = q.id.toLowerCase();
        const preview = getQuestionPreview(q).toLowerCase();
        const tagsText = q.tags.join(' ').toLowerCase();
        const latestAns = histories[q.id]?.[histories[q.id].length - 1]?.answer.toLowerCase() ?? '';
        if (
          !shortLabel.includes(query) &&
          !fullId.includes(query) &&
          !preview.includes(query) &&
          !tagsText.includes(query) &&
          !latestAns.includes(query)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [baseQuestions, mode, sourceFilter, paperFilter, yearFilter, statusFilter, searchQuery, histories]);

  const sections: OutlineMajorSection[] = useMemo(() => {
    return mode === 'reasoning'
      ? buildReasoningOutline(filteredQuestions)
      : buildTopicOutline(filteredQuestions);
  }, [mode, filteredQuestions]);

  // Flat ordered queue of visible questions for Prev / Next navigation inside inline drawer
  const flatVisibleQueue: TmuaQuestion[] = useMemo(() => {
    const out: TmuaQuestion[] = [];
    for (const sec of sections) {
      for (const sub of sec.subSections) {
        for (const g of sub.groups) {
          for (const q of g.questions) {
            out.push(q);
          }
        }
      }
    }
    return out;
  }, [sections]);

  const expandedIndex = expandedQuestionId
    ? flatVisibleQueue.findIndex((q) => q.id === expandedQuestionId)
    : -1;

  const baseAnsweredCount = useMemo(
    () => baseQuestions.filter((q) => histories[q.id]?.length > 0).length,
    [baseQuestions, histories]
  );

  const totalBaseVersions = useMemo(
    () =>
      baseQuestions.reduce((acc, q) => acc + (histories[q.id]?.length ?? 0), 0),
    [baseQuestions, histories]
  );

  const progressPercent =
    baseQuestions.length > 0
      ? Math.round((baseAnsweredCount / baseQuestions.length) * 100)
      : 0;

  const toggleSectionCollapse = (sectionId: string) => {
    setCollapsedSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }));
  };

  const allCollapsed =
    sections.length > 0 && sections.every((s) => Boolean(collapsedSections[s.id]));

  const handleToggleAllSections = () => {
    if (allCollapsed) {
      setCollapsedSections({});
    } else {
      const next: Record<string, boolean> = {};
      for (const s of sections) next[s.id] = true;
      setCollapsedSections(next);
    }
  };

  const handleQuestionClick = (qId: string) => {
    if (expandedQuestionId === qId) {
      onExpandQuestion(null);
    } else {
      onExpandQuestion(qId);
    }
  };

  const scrollToAnchor = (id: string) => {
    // Ensure section is expanded if clicking TOC link
    setCollapsedSections((prev) => {
      if (!prev[id]) return prev;
      const next = { ...prev };
      delete next[id];
      return next;
    });
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
    setTocOpenMobile(false);
  };

  const hasActiveFilter =
    searchQuery.trim().length > 0 ||
    paperFilter !== 'all' ||
    sourceFilter !== 'all' ||
    statusFilter !== 'all' ||
    yearFilter !== 'all';

  const sourceSummaryLabel = useMemo(() => {
    if (mode === 'reasoning') {
      return toggles.includeWeixun
        ? 'UAT-UK 官网 TMUA Paper 2 + 唯寻逻辑与证明模拟'
        : 'UAT-UK 官网 TMUA 2016–2023 及 Early Specimen';
    }
    const parts = ['UAT-UK 官网 TMUA (2016–2023 & Specimen)'];
    if (toggles.includeEsat) parts.push('ESAT 纯数学 (NSAA / ENGAA)');
    if (toggles.includeWeixun) parts.push('唯寻模拟题与营地作业');
    return parts.join(' + ');
  }, [mode, toggles.includeEsat, toggles.includeWeixun]);

  return (
    <div className="flex items-start gap-8 lg:gap-10">
      {/* Desktop Sticky Markdown Outline Sidebar (TOC) */}
      <aside
        aria-label="文档目录"
        className="hidden lg:block w-64 shrink-0 sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pr-2 pb-8"
      >
        <div className="text-xs font-semibold text-slate-900 pb-2 mb-2 border-b border-slate-200 flex items-center justify-between">
          <span>文档目录</span>
          <span className="font-mono font-normal text-slate-500 tabular-nums">
            {baseAnsweredCount}/{baseQuestions.length}
          </span>
        </div>

        <nav className="space-y-2.5 text-xs">
          {sections.map((sec) => {
            const secAnswered = sec.subSections.reduce(
              (acc, sub) =>
                acc +
                sub.groups.reduce(
                  (gAcc, g) =>
                    gAcc +
                    g.questions.filter((q) => histories[q.id]?.length > 0).length,
                  0
                ),
              0
            );
            return (
              <div key={sec.id}>
                <button
                  type="button"
                  onClick={() => scrollToAnchor(sec.id)}
                  className="w-full text-left flex items-baseline justify-between gap-2 py-0.5 text-slate-800 hover:text-[#1D4ED8] font-medium transition-colors cursor-pointer"
                >
                  <span className="truncate">
                    {sec.index}. {sec.title}
                  </span>
                  <span
                    className={`font-mono text-[11px] tabular-nums shrink-0 ${
                      secAnswered > 0 ? 'text-emerald-700' : 'text-slate-400'
                    }`}
                  >
                    {secAnswered}/{sec.totalCount}
                  </span>
                </button>
                <ul className="mt-1 pl-3.5 space-y-1 border-l border-slate-200/80">
                  {sec.subSections.map((sub) => (
                    <li key={sub.id}>
                      <button
                        type="button"
                        onClick={() => scrollToAnchor(sub.id)}
                        className="w-full text-left text-[11px] text-slate-500 hover:text-slate-900 truncate py-0.5 transition-colors cursor-pointer"
                      >
                        {sub.code} {sub.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </nav>
      </aside>

      {/* Main Markdown Document Sheet */}
      <article className="flex-1 min-w-0 max-w-4xl">
        {/* Document H1 Header */}
        <header className="pb-5 border-b border-slate-200">
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 text-balance">
            {mode === 'topic'
              ? 'TMUA 历年真题知识点大纲'
              : 'TMUA Paper 2 逻辑与证明专题大纲'}
          </h1>

          <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-slate-600">
            <span>{sourceSummaryLabel}</span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="font-mono tabular-nums">
              共 {baseQuestions.length} 题
            </span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="font-mono tabular-nums text-emerald-700 font-medium">
              已作答 {baseAnsweredCount} 题 ({progressPercent}%)
            </span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="font-mono tabular-nums text-slate-500">
              累计 {totalBaseVersions} 条版本记录
            </span>
          </div>

          {/* Subtle progress rule */}
          <div className="mt-3 h-1 w-full bg-slate-200/80 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-600 transition-all duration-200"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Reading Legend — clean unboxed explanation */}
          <p className="mt-3 text-xs text-slate-500 leading-relaxed">
            点击任意题目即可在下方展开题干、原题 PDF 精确页码链接与作答框；点击其他题目自动收起当前题。
            <span className="inline-block ml-2">
              <span className="text-slate-900 underline decoration-slate-400 underline-offset-4">
                黑色下划线
              </span>
              <span className="mx-1">= 未作答，</span>
              <span className="text-emerald-700 underline decoration-emerald-500 underline-offset-4 font-medium">
                ✓ 绿色下划线
              </span>
              <span className="ml-1">= 已记录答案。</span>
            </span>
          </p>
        </header>

        {/* Source Extension Toggle Bar (Default: TMUA only; ESAT & 唯寻 opt-in) */}
        <div className="pt-4">
          <SourceToggleBar
            toggles={toggles}
            onToggleEsat={onToggleEsat}
            onToggleWeixun={onToggleWeixun}
          />
        </div>

        {/* Compact Filter Bar (Document-level, not in header) */}
        <div className="py-4 border-b border-slate-200/80 flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Search input */}
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="检索题号（如 2023 P1 Q5 / M1 2023 / MC1）、公式关键词或已答内容..."
                className="w-full pl-8 pr-8 py-1.5 text-xs bg-white border border-slate-200 rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="清空搜索"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Paper segmented filter (only in topic mode) */}
            {mode === 'topic' && (
              <div className="flex items-center gap-0.5 p-0.5 bg-slate-100 rounded-md border border-slate-200/80">
                {(
                  [
                    { id: 'all', label: '全部卷' },
                    { id: 1, label: 'Paper 1' },
                    { id: 2, label: 'Paper 2' },
                  ] as const
                ).map((item) => (
                  <button
                    key={String(item.id)}
                    type="button"
                    onClick={() => setPaperFilter(item.id)}
                    className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      paperFilter === item.id
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}

            {/* Answer status segmented filter */}
            <div className="flex items-center gap-0.5 p-0.5 bg-slate-100 rounded-md border border-slate-200/80">
              {(
                [
                  { id: 'all', label: '全部状态' },
                  { id: 'unanswered', label: '未作答' },
                  { id: 'answered', label: '已作答' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setStatusFilter(item.id)}
                  className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    statusFilter === item.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Source dropdown (only shown when ESAT or 唯寻 is enabled) */}
            {hasExtraSources && (
              <select
                aria-label="按题库来源筛选"
                value={sourceFilter}
                onChange={(e) => setSourceFilter(e.target.value as SourceFilter)}
                className="px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-md text-slate-700 focus:outline-none focus:border-[#1D4ED8] cursor-pointer"
              >
                <option value="all">全部已启来源</option>
                <option value="tmua">仅官网 TMUA</option>
                {toggles.includeEsat && mode === 'topic' && (
                  <option value="esat">仅 ESAT 纯数学</option>
                )}
                {toggles.includeWeixun && (
                  <option value="weixun">仅唯寻模拟题</option>
                )}
              </select>
            )}

            {/* Year dropdown */}
            <select
              aria-label="按年份筛选"
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value as 'all' | YearId)}
              className="px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-md text-slate-700 focus:outline-none focus:border-[#1D4ED8] cursor-pointer"
            >
              <option value="all">全部年份</option>
              {PAPER_SETS.map((p) => (
                <option key={p.year} value={p.year}>
                  {p.label}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={handleToggleAllSections}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs text-slate-600 hover:text-slate-900 bg-white border border-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ChevronsUpDown className="w-3.5 h-3.5" />
              <span>{allCollapsed ? '展开全部大类' : '折叠全部大类'}</span>
            </button>
          </div>

          {/* Mobile TOC Jump Bar + Filter summary */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <span className="font-mono tabular-nums">
                当前显示 {filteredQuestions.length} / {baseQuestions.length} 题
              </span>
              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setPaperFilter('all');
                    setSourceFilter('all');
                    setStatusFilter('all');
                    setYearFilter('all');
                  }}
                  className="text-[#1D4ED8] hover:underline whitespace-nowrap shrink-0"
                >
                  重置筛选
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setTocOpenMobile((v) => !v)}
              className="lg:hidden text-slate-700 hover:text-[#1D4ED8] font-medium whitespace-nowrap shrink-0"
            >
              {tocOpenMobile ? '收起目录' : '展开章节目录'}
            </button>
          </div>

          {tocOpenMobile && (
            <div className="lg:hidden p-3 rounded-md bg-white border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
              {sections.map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => scrollToAnchor(sec.id)}
                  className="text-left py-1 px-2 rounded hover:bg-slate-100 text-slate-800 flex items-center justify-between gap-2"
                >
                  <span className="truncate">
                    {sec.index}. {sec.title}
                  </span>
                  <span className="font-mono text-slate-400 tabular-nums shrink-0">
                    {sec.totalCount}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Empty State */}
        {sections.length === 0 && (
          <div className="py-16 text-center text-sm text-slate-500">
            <p>当前筛选条件下没有匹配的题目。</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setPaperFilter('all');
                setSourceFilter('all');
                setStatusFilter('all');
                setYearFilter('all');
              }}
              className="mt-3 px-4 py-1.5 text-xs font-medium text-[#1D4ED8] border border-[#1D4ED8]/30 rounded-md hover:bg-blue-50 transition-colors"
            >
              显示全部题目
            </button>
          </div>
        )}

        {/* Markdown-Style Knowledge Tree: H2 大标题 -> H3 小标题 -> H4 分组 -> 并列题目 */}
        <div className="mt-8 space-y-10">
          {sections.map((sec) => {
            const isCollapsed = Boolean(collapsedSections[sec.id]);
            const secAnswered = sec.subSections.reduce(
              (acc, sub) =>
                acc +
                sub.groups.reduce(
                  (gAcc, g) =>
                    gAcc +
                    g.questions.filter((q) => histories[q.id]?.length > 0).length,
                  0
                ),
              0
            );

            return (
              <section key={sec.id} id={sec.id} className="scroll-mt-20">
                {/* Level 1: 大标题 (Markdown H2 aesthetic) */}
                <div className="pb-2.5 border-b border-slate-200 flex items-baseline justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => toggleSectionCollapse(sec.id)}
                    className="group text-left flex items-baseline gap-2 min-w-0 cursor-pointer"
                  >
                    <span className="text-slate-400 group-hover:text-slate-700 transition-colors self-center">
                      {isCollapsed ? (
                        <ChevronRight className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </span>
                    <h2 className="font-display text-xl sm:text-[22px] font-bold tracking-tight text-slate-950 group-hover:text-[#1D4ED8] transition-colors">
                      {sec.index}. {sec.title}
                    </h2>
                    <span className="hidden sm:inline text-xs font-normal text-slate-500 truncate">
                      {sec.enTitle}
                    </span>
                  </button>

                  <div className="flex items-center gap-2 text-xs font-mono tabular-nums shrink-0">
                    {sec.specSection && (
                      <span className="hidden md:inline text-slate-400">
                        {sec.specSection}
                      </span>
                    )}
                    <span
                      className={
                        secAnswered > 0
                          ? 'text-emerald-700 font-medium'
                          : 'text-slate-500'
                      }
                    >
                      已答 {secAnswered}/{sec.totalCount}
                    </span>
                  </div>
                </div>

                {!isCollapsed && (
                  <div className="mt-3 pl-1 sm:pl-6 space-y-6">
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {sec.description}
                    </p>

                    {/* Level 2: 小标题 (Markdown H3 aesthetic) */}
                    {sec.subSections.map((sub) => {
                      const subAnswered = sub.groups.reduce(
                        (gAcc, g) =>
                          gAcc +
                          g.questions.filter((q) => histories[q.id]?.length > 0)
                            .length,
                        0
                      );

                      return (
                        <div key={sub.id} id={sub.id} className="scroll-mt-20">
                          <div className="flex items-baseline justify-between gap-3 mb-2">
                            <h3 className="font-display text-[15px] sm:text-base font-semibold text-slate-900">
                              <span className="font-mono text-slate-400 font-normal mr-2 tabular-nums">
                                {sub.code}
                              </span>
                              {sub.title}
                            </h3>
                            <span className="text-xs font-mono text-slate-400 tabular-nums shrink-0">
                              {subAnswered > 0 ? (
                                <span className="text-emerald-700">
                                  {subAnswered}/{sub.totalCount}
                                </span>
                              ) : (
                                `${sub.totalCount} 题`
                              )}
                            </span>
                          </div>

                          {/* Level 3: 分支 + 最后一级并列题目 */}
                          <div className="pl-3 sm:pl-5 space-y-3 border-l border-slate-200/90">
                            {sub.groups.map((group) => {
                              const activeQuestionInGroup = group.questions.find(
                                (q) => q.id === expandedQuestionId
                              );

                              return (
                                <div key={group.id}>
                                  {group.label && (
                                    <div className="text-xs font-medium text-slate-500 mb-1.5 flex items-center gap-1.5">
                                      <span
                                        aria-hidden="true"
                                        className="text-slate-400 select-none"
                                      >
                                        •
                                      </span>
                                      <span>{group.label}</span>
                                      <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                                        ({group.questions.length})
                                      </span>
                                    </div>
                                  )}

                                  {/* Last level: Parallel clickable questions (Markdown inline links style) */}
                                  <div className="pl-3 flex flex-wrap items-baseline gap-x-4 gap-y-2 leading-7">
                                    {group.questions.map((q) => {
                                      const qVersions = histories[q.id] ?? [];
                                      const isAnswered = qVersions.length > 0;
                                      const isExpanded = expandedQuestionId === q.id;
                                      const latestVerNum = isAnswered
                                        ? qVersions[qVersions.length - 1].version
                                        : 0;
                                      const qSrc = getQuestionSource(q);

                                      const unansweredClass =
                                        qSrc === 'esat'
                                          ? 'text-sky-900 hover:text-[#1D4ED8] underline decoration-sky-400/80 decoration-[1.5px] underline-offset-[5px] hover:decoration-[#1D4ED8]'
                                          : qSrc === 'weixun'
                                            ? 'text-amber-950 hover:text-[#1D4ED8] underline decoration-amber-400/90 decoration-[1.5px] underline-offset-[5px] hover:decoration-[#1D4ED8]'
                                            : 'text-slate-900 hover:text-[#1D4ED8] underline decoration-slate-400/90 decoration-[1.5px] underline-offset-[5px] hover:decoration-[#1D4ED8]';

                                      return (
                                        <button
                                          key={q.id}
                                          type="button"
                                          onClick={() => handleQuestionClick(q.id)}
                                          aria-expanded={isExpanded}
                                          className={`group inline-flex items-baseline gap-1 font-mono text-[13.5px] tabular-nums transition-colors rounded px-1 -mx-1 py-0.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40 ${
                                            isAnswered
                                              ? isExpanded
                                                ? 'bg-emerald-50 text-emerald-800 font-semibold underline decoration-emerald-600 decoration-2 underline-offset-[5px]'
                                                : 'text-emerald-700 hover:text-emerald-900 underline decoration-emerald-500/90 decoration-[1.5px] underline-offset-[5px] hover:decoration-emerald-700'
                                              : isExpanded
                                                ? 'bg-blue-50 text-[#1D4ED8] font-semibold underline decoration-[#1D4ED8] decoration-2 underline-offset-[5px]'
                                                : unansweredClass
                                          }`}
                                        >
                                          {isAnswered && (
                                            <Check
                                              className="w-3 h-3 text-emerald-600 self-center shrink-0"
                                              aria-label="已作答"
                                            />
                                          )}
                                          <span>{formatShortQuestionLabel(q)}</span>
                                          {isAnswered && (
                                            <span className="text-[11px] font-normal text-emerald-600/80 no-underline">
                                              v{latestVerNum}
                                            </span>
                                          )}
                                        </button>
                                      );
                                    })}
                                  </div>

                                  {/* Inline Expanded Question Panel right below this parallel group */}
                                  {activeQuestionInGroup && (
                                    <InlineQuestionDrawer
                                      question={activeQuestionInGroup}
                                      versions={histories[activeQuestionInGroup.id] ?? []}
                                      onSaveAnswer={onSaveAnswer}
                                      onDeleteVersion={onDeleteVersion}
                                      onClearHistory={onClearHistory}
                                      onClose={() => onExpandQuestion(null)}
                                      hasPrev={expandedIndex > 0}
                                      hasNext={
                                        expandedIndex >= 0 &&
                                        expandedIndex < flatVisibleQueue.length - 1
                                      }
                                      onPrev={() => {
                                        if (expandedIndex > 0) {
                                          onExpandQuestion(
                                            flatVisibleQueue[expandedIndex - 1].id
                                          );
                                        }
                                      }}
                                      onNext={() => {
                                        if (
                                          expandedIndex >= 0 &&
                                          expandedIndex < flatVisibleQueue.length - 1
                                        ) {
                                          onExpandQuestion(
                                            flatVisibleQueue[expandedIndex + 1].id
                                          );
                                        }
                                      }}
                                    />
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </article>
    </div>
  );
}
