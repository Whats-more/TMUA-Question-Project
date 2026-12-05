import { useState, useEffect, useRef } from 'react';
import {
  ExternalLink,
  Copy,
  Check,
  X,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Code2,
  History,
  RotateCcw,
  Trash2,
  ArrowUpRight,
  CheckCircle2,
  GitCompare,
} from 'lucide-react';
import {
  TmuaQuestion,
  TOPIC_MAP,
  REASONING_MAP,
  getQuestionPdfUrl,
  getWorkedPdfUrl,
  getAnswerKeyPdfUrl,
  getQuestionPreview,
  getQuestionSource,
  formatQuestionId,
} from '../data/tmuaData';
import { AnswerVersion, formatTimestamp } from '../hooks/useAnswerHistory';
import { MathText } from './MathText';

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'] as const;

interface InlineQuestionDrawerProps {
  question: TmuaQuestion;
  versions: AnswerVersion[];
  onSaveAnswer: (
    questionId: string,
    answer: string,
    options?: { note?: string; restoredFrom?: number }
  ) => { saved: boolean; version?: AnswerVersion; reason?: 'empty' | 'unchanged' };
  onDeleteVersion: (questionId: string, versionId: string) => void;
  onClearHistory: (questionId: string) => void;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}

function extractLeadingOption(text: string): string | null {
  const trimmed = text.trim();
  const match = trimmed.match(/^([A-H])(?:\b|[\s.,，。:：;；)）\-]|$)/i);
  return match ? match[1].toUpperCase() : null;
}

export function InlineQuestionDrawer({
  question,
  versions,
  onSaveAnswer,
  onDeleteVersion,
  onClearHistory,
  onClose,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}: InlineQuestionDrawerProps) {
  const latestVersion = versions.length > 0 ? versions[versions.length - 1] : null;
  const nextVersionNumber = latestVersion ? latestVersion.version + 1 : 1;

  const [draft, setDraft] = useState<string>(latestVersion?.answer ?? '');
  const [versionNote, setVersionNote] = useState<string>('');
  const [showLatexSource, setShowLatexSource] = useState(false);
  const [copiedLatex, setCopiedLatex] = useState(false);
  const [showOfficialAnswer, setShowOfficialAnswer] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'info' | 'error'; text: string } | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const [showCompare, setShowCompare] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);

  // Sync draft when switching to another question
  useEffect(() => {
    const latest = versions.length > 0 ? versions[versions.length - 1] : null;
    setDraft(latest?.answer ?? '');
    setVersionNote('');
    setShowLatexSource(false);
    setCopiedLatex(false);
    setShowOfficialAnswer(false);
    setFeedback(null);
    setConfirmClear(false);
    setShowCompare(false);
  }, [question.id]);

  // Keep drawer softly scrolled into view when newly opened
  useEffect(() => {
    if (drawerRef.current) {
      const rect = drawerRef.current.getBoundingClientRect();
      if (rect.top < 72 || rect.bottom > window.innerHeight) {
        drawerRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  }, [question.id]);

  const source = getQuestionSource(question);
  const latexContent = getQuestionPreview(question);
  const paperUrl = getQuestionPdfUrl(question);
  const workedUrl = getWorkedPdfUrl(question);
  const keysUrl = getAnswerKeyPdfUrl(question);
  const hasSingleLetterAnswer = /^[A-H]$/.test(question.answer);

  const topic = TOPIC_MAP[question.topic];
  const secondaryTopic = question.secondaryTopic ? TOPIC_MAP[question.secondaryTopic] : null;
  const reasoning = question.reasoning ? REASONING_MAP[question.reasoning] : null;

  const selectedOption = extractLeadingOption(draft);
  const hasMathInDraft = /\$[^$\n]+?\$|\$\$[\s\S]+?\$\$/.test(draft);

  const handlePickOption = (letter: string) => {
    setFeedback(null);
    const trimmed = draft.trim();
    if (!trimmed) {
      setDraft(letter);
      return;
    }
    const existingOpt = extractLeadingOption(trimmed);
    if (existingOpt === letter) {
      // Already chosen this option; keep as is or allow focusing
      return;
    }
    if (existingOpt) {
      const replaced = trimmed.replace(/^[A-H](?=\b|[\s.,，。:：;；)）\-]|$)/i, letter);
      setDraft(replaced);
    } else {
      setDraft(`${letter} — ${trimmed}`);
    }
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const result = onSaveAnswer(question.id, draft, { note: versionNote });
    if (result.saved && result.version) {
      setVersionNote('');
      setFeedback({
        type: 'success',
        text: `已保存为 v${result.version.version}（题目标记已更新为已作答）`,
      });
    } else if (result.reason === 'unchanged') {
      setFeedback({
        type: 'info',
        text: '当前答案与最新版本完全一致，修改内容或备注后可生成新版本。',
      });
    } else {
      setFeedback({
        type: 'error',
        text: '请先输入答案选项或解题内容。',
      });
    }
  };

  const handleRestoreVersion = (v: AnswerVersion) => {
    const result = onSaveAnswer(question.id, v.answer, {
      note: v.note ? `恢复 v${v.version}（${v.note}）` : undefined,
      restoredFrom: v.version,
    });
    if (result.saved && result.version) {
      setDraft(v.answer);
      setFeedback({
        type: 'success',
        text: `已将 v${v.version} 恢复为最新版本 v${result.version.version}`,
      });
    }
  };

  const handleLoadIntoEditor = (v: AnswerVersion) => {
    setDraft(v.answer);
    setVersionNote(`基于 v${v.version} 修改`);
    setFeedback({
      type: 'info',
      text: `已载入 v${v.version} 到编辑框，修改后点击保存即可生成 v${nextVersionNumber}`,
    });
    textareaRef.current?.focus();
  };

  const handleCopyLatex = async () => {
    try {
      await navigator.clipboard.writeText(latexContent);
      setCopiedLatex(true);
      window.setTimeout(() => setCopiedLatex(false), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const reversedVersions = [...versions].reverse();

  return (
    <div
      ref={drawerRef}
      role="region"
      aria-label={`${formatQuestionId(question)} 题目展开与作答区域`}
      className="mt-3 mb-4 rounded-lg border border-slate-200 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.05)] overflow-hidden"
    >
      {/* Top Meta Header — Zero-Pill, unboxed clean typography */}
      <div className="px-4 sm:px-5 py-3 bg-slate-50/80 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600 min-w-0">
          <span className="font-mono font-semibold text-sm text-slate-900 tabular-nums">
            {formatQuestionId(question)}
          </span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span>{topic.zh}</span>
          {secondaryTopic && (
            <>
              <span aria-hidden="true" className="text-slate-300">/</span>
              <span>{secondaryTopic.zh}</span>
            </>
          )}
          {reasoning && (
            <>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>{reasoning.zh}</span>
            </>
          )}
          {versions.length > 0 && (
            <>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="inline-flex items-center gap-1 text-emerald-700 font-medium tabular-nums">
                <CheckCircle2 className="w-3.5 h-3.5" />
                已作答（v{latestVersion?.version}）
              </span>
            </>
          )}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onPrev}
            disabled={!hasPrev}
            title="上一题"
            className="inline-flex items-center gap-1 px-2 py-1 text-xs text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 rounded disabled:opacity-35 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>上一题</span>
          </button>
          <button
            type="button"
            onClick={onNext}
            disabled={!hasNext}
            title="下一题"
            className="inline-flex items-center gap-1 px-2 py-1 text-xs text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 rounded disabled:opacity-35 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0"
          >
            <span>下一题</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
          <span aria-hidden="true" className="w-px h-3.5 bg-slate-200 mx-1" />
          <button
            type="button"
            onClick={onClose}
            aria-label="收起题目"
            className="inline-flex items-center gap-1 px-2 py-1 text-xs text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 rounded transition-colors whitespace-nowrap shrink-0"
          >
            <X className="w-3.5 h-3.5" />
            <span>收起</span>
          </button>
        </div>
      </div>

      {/* Section 1: LaTeX Question Display + Official PDF Links */}
      <div className="px-4 sm:px-5 py-4 border-b border-slate-200">
        <div className="text-[15px] leading-7 text-slate-900">
          <MathText text={latexContent} />
        </div>

        {showLatexSource && (
          <div className="mt-3 p-3 rounded-md bg-slate-50 border border-slate-200 font-mono text-xs text-slate-700 leading-relaxed whitespace-pre-wrap break-words select-all">
            {latexContent}
          </div>
        )}

        {/* Source-aware PDF Links + LaTeX Source Tools */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
            <a
              href={paperUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#1D4ED8] hover:text-[#1E40AF] underline decoration-[#1D4ED8]/40 underline-offset-4 hover:decoration-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
            >
              <span>
                {source === 'weixun'
                  ? `唯寻原题 PDF (p.${question.paperPage})`
                  : source === 'esat'
                    ? `ESAT 官网原题 PDF (p.${question.paperPage})`
                    : `官网原题 PDF (p.${question.paperPage})`}
              </span>
              <ExternalLink className="w-3 h-3" />
            </a>

            {workedUrl && (
              <a
                href={workedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-slate-700 hover:text-slate-950 underline decoration-slate-300 underline-offset-4 hover:decoration-slate-700 transition-colors whitespace-nowrap shrink-0"
              >
                <span>
                  {source === 'weixun'
                    ? `手写详解 PDF (p.${question.workedPage})`
                    : `官方详解 PDF (p.${question.workedPage})`}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}

            {keysUrl && (
              <a
                href={keysUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-950 underline decoration-slate-300 underline-offset-4 hover:decoration-slate-600 transition-colors whitespace-nowrap shrink-0"
              >
                <span>{source === 'esat' ? 'ESAT 官方答案表 PDF' : '答案速查 PDF'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => setShowLatexSource((v) => !v)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>{showLatexSource ? '隐藏源码' : 'LaTeX 源码'}</span>
            </button>

            <button
              type="button"
              onClick={handleCopyLatex}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              {copiedLatex ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">已复制</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>复制 LaTeX</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setShowOfficialAnswer((v) => !v)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              {showOfficialAnswer ? (
                <>
                  <EyeOff className="w-3.5 h-3.5" />
                  <span>隐藏参考答案</span>
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5" />
                  <span>查看参考答案</span>
                </>
              )}
            </button>
          </div>
        </div>

        {showOfficialAnswer && (
          <div className="mt-3 px-3 py-2 rounded-md bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-700">
            <div className="flex items-center gap-2">
              <span className="text-slate-500">
                {source === 'weixun' ? '参考答案：' : '官方答案键：'}
              </span>
              <span className="font-mono font-semibold text-sm text-slate-900">
                {question.answer}
              </span>
              {hasSingleLetterAnswer && latestVersion && extractLeadingOption(latestVersion.answer) && (
                <>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  {extractLeadingOption(latestVersion.answer) === question.answer ? (
                    <span className="text-emerald-700 font-medium">
                      最新作答 (v{latestVersion.version}) 与官方选项一致
                    </span>
                  ) : (
                    <span className="text-amber-700 font-medium">
                      最新作答 (v{latestVersion.version}) 为 {extractLeadingOption(latestVersion.answer)}，与官方选项不同
                    </span>
                  )}
                </>
              )}
            </div>
            {workedUrl ? (
              <a
                href={workedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1D4ED8] hover:underline whitespace-nowrap shrink-0"
              >
                {source === 'weixun' ? '打开手写详解 PDF 核对 →' : '打开官方详解核对步骤 →'}
              </a>
            ) : keysUrl ? (
              <a
                href={keysUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1D4ED8] hover:underline whitespace-nowrap shrink-0"
              >
                打开官方 Answer Key PDF →
              </a>
            ) : null}
          </div>
        )}
      </div>

      {/* Section 2: Answer Input & Version Recording */}
      <div className="px-4 sm:px-5 py-4 bg-slate-50/40">
        <form onSubmit={handleSubmit}>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <label
              htmlFor={`answer-input-${question.id}`}
              className="text-xs font-semibold text-slate-800"
            >
              输入答案与思路（自动保留版本记录）
            </label>

            {/* Quick TMUA Option Selector */}
            <div className="flex items-center gap-1" role="group" aria-label="快捷选择 TMUA 选项">
              <span className="text-[11px] text-slate-500 mr-1">快捷选项：</span>
              {OPTION_LETTERS.map((opt) => {
                const isSelected = selectedOption === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handlePickOption(opt)}
                    className={`w-7 h-7 text-xs font-mono font-medium rounded border transition-colors ${
                      isSelected
                        ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400 hover:text-slate-900'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          <textarea
            ref={textareaRef}
            id={`answer-input-${question.id}`}
            rows={3}
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value);
              if (feedback) setFeedback(null);
            }}
            onKeyDown={(e) => {
              if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
                e.preventDefault();
                handleSubmit();
              }
            }}
            placeholder="输入你的选项（如 A / F）、计算结果或解题思路，支持 $...$ LaTeX 公式（Ctrl/Cmd + Enter 保存新版本）"
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15 transition-colors resize-y"
          />

          {/* Live LaTeX Preview for Draft when user writes math */}
          {hasMathInDraft && (
            <div className="mt-2 px-3 py-2 rounded-md bg-white border border-slate-200 text-xs text-slate-700">
              <span className="text-slate-400 mr-2">公式预览：</span>
              <MathText text={draft} className="text-sm text-slate-900" />
            </div>
          )}

          <div className="mt-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <input
              type="text"
              value={versionNote}
              onChange={(e) => setVersionNote(e.target.value)}
              placeholder="版本备注（可选，例如：初做 / 复盘订正 / 几何解法）"
              className="flex-1 min-w-0 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15"
            />

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="submit"
                className="px-4 py-1.5 text-xs font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                保存为 v{nextVersionNumber}
              </button>
            </div>
          </div>

          {feedback && (
            <p
              className={`mt-2 text-xs ${
                feedback.type === 'success'
                  ? 'text-emerald-700'
                  : feedback.type === 'error'
                    ? 'text-rose-600'
                    : 'text-slate-600'
              }`}
            >
              {feedback.text}
            </p>
          )}
        </form>

        {/* Version History Timeline */}
        {versions.length > 0 && (
          <div className="mt-4 pt-3.5 border-t border-slate-200">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                <History className="w-3.5 h-3.5 text-slate-500" />
                <span>答案版本记录</span>
                <span className="font-mono font-normal text-slate-500 tabular-nums">
                  · 共 {versions.length} 版
                </span>
              </div>

              <div className="flex items-center gap-2 text-xs">
                {versions.length >= 2 && (
                  <button
                    type="button"
                    onClick={() => setShowCompare((v) => !v)}
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded transition-colors whitespace-nowrap shrink-0 ${
                      showCompare
                        ? 'bg-slate-200 text-slate-900 font-medium'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <GitCompare className="w-3.5 h-3.5" />
                    <span>{showCompare ? '退出版本对比' : '对比最新两版'}</span>
                  </button>
                )}

                {!confirmClear ? (
                  <button
                    type="button"
                    onClick={() => setConfirmClear(true)}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>清空记录</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <span className="text-rose-600">确认清空并恢复未答？</span>
                    <button
                      type="button"
                      onClick={() => {
                        onClearHistory(question.id);
                        setDraft('');
                        setConfirmClear(false);
                        setFeedback({ type: 'info', text: '已清空本题作答记录，标记恢复为未作答状态。' });
                      }}
                      className="px-2 py-0.5 rounded bg-rose-600 text-white hover:bg-rose-700 transition-colors whitespace-nowrap shrink-0"
                    >
                      确认
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmClear(false)}
                      className="px-2 py-0.5 rounded bg-slate-200 text-slate-700 hover:bg-slate-300 transition-colors whitespace-nowrap shrink-0"
                    >
                      取消
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Optional Side-by-Side Diff of Latest Two Versions */}
            {showCompare && versions.length >= 2 && (
              <div className="mb-3 grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 rounded-md bg-white border border-slate-200 text-xs">
                <div>
                  <div className="font-mono text-slate-500 mb-1 tabular-nums">
                    上一版本 · v{versions[versions.length - 2].version} ·{' '}
                    {formatTimestamp(versions[versions.length - 2].timestamp)}
                  </div>
                  <div className="text-slate-600 whitespace-pre-wrap break-words leading-relaxed bg-slate-50 p-2 rounded border border-slate-100">
                    <MathText text={versions[versions.length - 2].answer} />
                  </div>
                </div>
                <div>
                  <div className="font-mono text-emerald-700 font-medium mb-1 tabular-nums">
                    当前版本 · v{versions[versions.length - 1].version} ·{' '}
                    {formatTimestamp(versions[versions.length - 1].timestamp)}
                  </div>
                  <div className="text-slate-900 whitespace-pre-wrap break-words leading-relaxed bg-emerald-50/50 p-2 rounded border border-emerald-200/70">
                    <MathText text={versions[versions.length - 1].answer} />
                  </div>
                </div>
              </div>
            )}

            {/* Version List */}
            <ol className="divide-y divide-slate-200/80 border border-slate-200 rounded-md bg-white">
              {reversedVersions.map((v, idx) => {
                const isLatest = idx === 0;
                const verOption = extractLeadingOption(v.answer);
                return (
                  <li key={v.id} className="px-3.5 py-2.5 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono tabular-nums">
                        <span
                          className={
                            isLatest
                              ? 'font-semibold text-emerald-700'
                              : 'font-medium text-slate-700'
                          }
                        >
                          v{v.version}
                        </span>
                        {isLatest && (
                          <>
                            <span aria-hidden="true" className="text-slate-300">·</span>
                            <span className="font-sans text-emerald-700 font-medium">当前最新</span>
                          </>
                        )}
                        <span aria-hidden="true" className="text-slate-300">·</span>
                        <span className="text-slate-500">{formatTimestamp(v.timestamp)}</span>
                        {v.restoredFrom && (
                          <>
                            <span aria-hidden="true" className="text-slate-300">·</span>
                            <span className="font-sans text-slate-500">
                              恢复自 v{v.restoredFrom}
                            </span>
                          </>
                        )}
                        {v.note && (
                          <>
                            <span aria-hidden="true" className="text-slate-300">·</span>
                            <span className="font-sans text-slate-600">{v.note}</span>
                          </>
                        )}
                        {showOfficialAnswer && hasSingleLetterAnswer && verOption && (
                          <>
                            <span aria-hidden="true" className="text-slate-300">·</span>
                            <span
                              className={`font-sans font-medium ${
                                verOption === question.answer
                                  ? 'text-emerald-700'
                                  : 'text-amber-700'
                              }`}
                            >
                              {verOption === question.answer ? '✓ 正确' : `× 选 ${verOption}`}
                            </span>
                          </>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleLoadIntoEditor(v)}
                          className="text-slate-500 hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
                        >
                          载入编辑
                        </button>
                        {!isLatest && (
                          <button
                            type="button"
                            onClick={() => handleRestoreVersion(v)}
                            className="inline-flex items-center gap-0.5 text-slate-500 hover:text-emerald-700 transition-colors whitespace-nowrap shrink-0"
                          >
                            <RotateCcw className="w-3 h-3" />
                            <span>恢复为最新</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onDeleteVersion(question.id, v.id)}
                          aria-label={`删除版本 v${v.version}`}
                          className="text-slate-400 hover:text-rose-600 transition-colors whitespace-nowrap shrink-0"
                        >
                          删除
                        </button>
                      </div>
                    </div>

                    <div className="mt-1.5 text-sm text-slate-800 whitespace-pre-wrap break-words leading-relaxed">
                      <MathText text={v.answer} />
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        )}
      </div>
    </div>
  );
}
