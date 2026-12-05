import { useState, useEffect } from 'react';
import {
  ExternalLink,
  Copy,
  Check,
  X,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Bookmark,
  CheckCircle2,
  Circle,
  FileText,
} from 'lucide-react';
import {
  TmuaQuestion,
  TOPIC_MAP,
  REASONING_MAP,
  PAPER_SET_MAP,
  getQuestionPdfUrl,
  getWorkedPdfUrl,
  getAnswerKeyPdfUrl,
  getQuestionPreview,
  formatQuestionId,
} from '../data/tmuaData';
import { MathText } from './MathText';

export type PdfViewMode = 'paper' | 'worked' | 'keys';

interface PdfInspectorPaneProps {
  question: TmuaQuestion;
  mode: PdfViewMode;
  onModeChange: (mode: PdfViewMode) => void;
  onClose: () => void;
  isCompleted: boolean;
  isBookmarked: boolean;
  note: string;
  onToggleCompleted: () => void;
  onToggleBookmarked: () => void;
  onNoteChange: (val: string) => void;
  onPrev?: () => void;
  onNext?: () => void;
  hasPrev: boolean;
  hasNext: boolean;
  positionLabel?: string;
}

export function PdfInspectorPane({
  question,
  mode,
  onModeChange,
  onClose,
  isCompleted,
  isBookmarked,
  note,
  onToggleCompleted,
  onToggleBookmarked,
  onNoteChange,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
  positionLabel,
}: PdfInspectorPaneProps) {
  const [showAnswer, setShowAnswer] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setShowAnswer(false);
    setCopied(false);
  }, [question.id]);

  const paperUrl = getQuestionPdfUrl(question);
  const workedUrl = getWorkedPdfUrl(question);
  const keysUrl = getAnswerKeyPdfUrl(question);

  const activeUrl = mode === 'paper' ? paperUrl : mode === 'worked' ? workedUrl : keysUrl;
  const activePageLabel =
    mode === 'paper'
      ? `原题第 ${question.paperPage} 页`
      : mode === 'worked'
        ? `解析第 ${question.workedPage} 页`
        : '答案速查页';

  const topic = TOPIC_MAP[question.topic];
  const secondaryTopic = question.secondaryTopic ? TOPIC_MAP[question.secondaryTopic] : null;
  const reasoning = question.reasoning ? REASONING_MAP[question.reasoning] : null;
  const paperSet = PAPER_SET_MAP[question.year];

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(activeUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <aside
      aria-label="官网 PDF 定位预览"
      className="flex flex-col h-full bg-white border-l border-slate-200"
    >
      {/* Header row */}
      <div className="px-5 py-4 border-b border-slate-200 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-mono tabular-nums">
            <span className="font-semibold text-slate-900">
              {formatQuestionId(question)}
            </span>
            <span aria-hidden="true">·</span>
            <span>原题 p.{question.paperPage}</span>
            <span aria-hidden="true">·</span>
            <span>解析 p.{question.workedPage}</span>
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm text-slate-700">
            <span className="font-medium text-slate-900">{topic.zh}</span>
            {secondaryTopic && (
              <>
                <span aria-hidden="true" className="text-slate-300">/</span>
                <span>{secondaryTopic.zh}</span>
              </>
            )}
            {reasoning && (
              <>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="text-[#1D4ED8] font-medium">{reasoning.zh}</span>
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onPrev}
            disabled={!hasPrev}
            aria-label="上一题"
            title="上一题"
            className="p-2 rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-100 disabled:opacity-30 disabled:pointer-events-none transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          {positionLabel && (
            <span className="text-xs font-mono tabular-nums text-slate-500 px-1 whitespace-nowrap">
              {positionLabel}
            </span>
          )}
          <button
            type="button"
            onClick={onNext}
            disabled={!hasNext}
            aria-label="下一题"
            title="下一题"
            className="p-2 rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-100 disabled:opacity-30 disabled:pointer-events-none transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭预览面板"
            title="关闭预览面板"
            className="ml-1 p-2 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Proofread LaTeX Question Preview Strip */}
      <div className="px-5 py-3 border-b border-slate-200 bg-white text-[13px] text-slate-800 leading-relaxed">
        <MathText text={getQuestionPreview(question)} />
      </div>

      {/* Mode Switcher + External Deep Link Bar */}
      <div className="px-5 py-3 border-b border-slate-200 bg-[#F8FAFC] flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="PDF 文档切换"
          className="inline-flex items-center p-0.5 bg-slate-200/70 rounded-lg"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'paper'}
            onClick={() => onModeChange('paper')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              mode === 'paper'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            原题 p.{question.paperPage}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'worked'}
            onClick={() => onModeChange('worked')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              mode === 'worked'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            官方解析 p.{question.workedPage}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'keys'}
            onClick={() => onModeChange('keys')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              mode === 'keys'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            答案表
          </button>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#059669]" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? '已复制链接' : '复制定位链接'}</span>
          </button>
          <a
            href={activeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#1D4ED8] rounded-md hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
          >
            <span>官网 PDF 直达</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Embedded Official UAT-UK PDF Viewport */}
      <div className="flex-1 min-h-[380px] bg-slate-100 relative">
        <iframe
          key={activeUrl}
          src={activeUrl}
          title={`${paperSet.enLabel} Paper ${question.paper} Q${question.qNum} - ${activePageLabel}`}
          className="w-full h-full border-0"
        />
        <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-xs border border-slate-200 rounded-md px-3 py-1.5 text-xs text-slate-600 shadow-xs flex items-center gap-2">
          <FileText className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span>若浏览器未内嵌显示 PDF，请点击右上角「官网 PDF 直达」跳转至 {activePageLabel}</span>
        </div>
      </div>

      {/* Bottom Study Controls & Note Box */}
      <div className="px-5 py-4 border-t border-slate-200 bg-white space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleCompleted}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                isCompleted
                  ? 'bg-[#059669]/10 text-[#059669] border-[#059669]/30'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {isCompleted ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
              <span>{isCompleted ? '已完成' : '标记完成'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleBookmarked}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                isBookmarked
                  ? 'bg-[#D97706]/10 text-[#B45309] border-[#D97706]/30'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
              <span>{isBookmarked ? '已加入错题本' : '收藏错题'}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowAnswer((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 rounded-md hover:bg-slate-200/80 transition-colors whitespace-nowrap shrink-0"
          >
            {showAnswer ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>
              {showAnswer ? `官方答案：${question.answer}` : '查看官方答案'}
            </span>
          </button>
        </div>

        <div>
          <label htmlFor={`note-${question.id}`} className="sr-only">
            本题解题笔记
          </label>
          <textarea
            id={`note-${question.id}`}
            rows={2}
            value={note}
            onChange={(e) => onNoteChange(e.target.value)}
            placeholder="记录本题易错点、解题思路或公式总结（自动保存在本地浏览器）..."
            className="w-full px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 bg-[#F8FAFC] border border-slate-200 rounded-md focus:outline-none focus:border-[#1D4ED8] focus:bg-white transition-colors resize-none"
          />
        </div>
      </div>
    </aside>
  );
}
