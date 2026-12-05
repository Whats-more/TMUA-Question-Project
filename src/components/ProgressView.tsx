import { useState, useMemo, useRef } from 'react';
import {
  ExternalLink,
  FileText,
  Bookmark,
  Download,
  Upload,
  Trash2,
  Check,
} from 'lucide-react';
import {
  TMUA_QUESTIONS,
  TOPICS,
  TOPIC_MAP,
  REASONING_MAP,
  TmuaQuestion,
  getQuestionPdfUrl,
  getWorkedPdfUrl,
  getQuestionPreview,
  formatQuestionId,
} from '../data/tmuaData';
import { StudyState } from '../hooks/useStudyState';
import { PdfViewMode } from './PdfInspectorPane';
import { MathText } from './MathText';

interface ProgressViewProps {
  studyState: StudyState;
  selectedQuestionId: string | null;
  onSelectQuestion: (q: TmuaQuestion, mode?: PdfViewMode, contextList?: TmuaQuestion[]) => void;
  onToggleBookmarked: (id: string) => void;
  onImportState: (jsonText: string) => boolean;
  onResetAll: () => void;
}

export function ProgressView({
  studyState,
  selectedQuestionId,
  onSelectQuestion,
  onToggleBookmarked,
  onImportState,
  onResetAll,
}: ProgressViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [importFeedback, setImportFeedback] = useState<'idle' | 'ok' | 'error'>('idle');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const stats = useMemo(() => {
    const total = TMUA_QUESTIONS.length;
    const done = TMUA_QUESTIONS.filter((q) => studyState.completed[q.id]).length;
    const p1Done = TMUA_QUESTIONS.filter((q) => q.paper === 1 && studyState.completed[q.id]).length;
    const p2Done = TMUA_QUESTIONS.filter((q) => q.paper === 2 && studyState.completed[q.id]).length;
    const bookmarkedList = TMUA_QUESTIONS.filter((q) => studyState.bookmarked[q.id]);
    const notedList = TMUA_QUESTIONS.filter((q) => Boolean(studyState.notes[q.id]));

    const byTopic = TOPICS.map((t) => {
      const qs = TMUA_QUESTIONS.filter((q) => q.topic === t.id);
      const completed = qs.filter((q) => studyState.completed[q.id]).length;
      const marked = qs.filter((q) => studyState.bookmarked[q.id]).length;
      return {
        ...t,
        total: qs.length,
        completed,
        marked,
        pct: qs.length > 0 ? Math.round((completed / qs.length) * 100) : 0,
      };
    });

    return { total, done, p1Done, p2Done, bookmarkedList, notedList, byTopic };
  }, [studyState]);

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(studyState, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tmua-study-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = onImportState(String(reader.result || ''));
      setImportFeedback(ok ? 'ok' : 'error');
      window.setTimeout(() => setImportFeedback('idle'), 2600);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-8">
      {/* Header & Local Backup Controls */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-[26px] font-semibold tracking-tight text-slate-900 text-balance">
            错题本与备考进度统计
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            所有做题记录、错题收藏与个人笔记均自动保存在当前浏览器本地，支持 JSON 备份迁移。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50 transition-colors whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            <span>导出备份</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50 transition-colors whitespace-nowrap"
          >
            {importFeedback === 'ok' ? (
              <Check className="w-3.5 h-3.5 text-[#059669]" />
            ) : (
              <Upload className="w-3.5 h-3.5" />
            )}
            <span>
              {importFeedback === 'ok'
                ? '导入成功'
                : importFeedback === 'error'
                  ? '文件格式无效'
                  : '导入备份'}
            </span>
          </button>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-red-700 bg-white border border-slate-200 rounded-md hover:border-red-200 transition-colors whitespace-nowrap"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>清空记录</span>
            </button>
          ) : (
            <div className="inline-flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setConfirmReset(false);
                }}
                className="px-3 py-1.5 text-xs font-medium text-white bg-red-600 hover:bg-red-700 rounded-md transition-colors whitespace-nowrap"
              >
                确认清空
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-2.5 py-1.5 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap"
              >
                取消
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 4-Column Summary Strip (Real Counts Only) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-lg p-4">
          <div className="text-xs text-slate-500">总计已完成</div>
          <div className="mt-1.5 flex items-baseline gap-1.5 font-mono tabular-nums">
            <span className="text-2xl font-semibold text-slate-900">{stats.done}</span>
            <span className="text-xs text-slate-400">/ {stats.total} 题</span>
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-4">
          <div className="text-xs text-slate-500">Paper 1 完成</div>
          <div className="mt-1.5 flex items-baseline gap-1.5 font-mono tabular-nums">
            <span className="text-2xl font-semibold text-slate-900">{stats.p1Done}</span>
            <span className="text-xs text-slate-400">/ 180 题</span>
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-4">
          <div className="text-xs text-slate-500">Paper 2 完成</div>
          <div className="mt-1.5 flex items-baseline gap-1.5 font-mono tabular-nums">
            <span className="text-2xl font-semibold text-slate-900">{stats.p2Done}</span>
            <span className="text-xs text-slate-400">/ 180 题</span>
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-4">
          <div className="text-xs text-slate-500">错题本收藏 / 笔记</div>
          <div className="mt-1.5 flex items-baseline gap-1.5 font-mono tabular-nums">
            <span className="text-2xl font-semibold text-slate-900">
              {stats.bookmarkedList.length}
            </span>
            <span className="text-xs text-slate-400">题 · {stats.notedList.length} 条笔记</span>
          </div>
        </div>
      </div>

      {/* Topic Progress Table */}
      <section className="space-y-3">
        <h2 className="text-base font-semibold text-slate-900">各考纲知识点掌握进度</h2>
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="divide-y divide-slate-200">
            {stats.byTopic.map((item) => (
              <div
                key={item.id}
                className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-medium text-slate-900">{item.zh}</span>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span className="text-slate-500 truncate">{item.en}</span>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <span className="font-mono tabular-nums text-slate-500">
                    错题 {item.marked}
                  </span>
                  <div className="w-32 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#1D4ED8] transition-all"
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                  <span className="font-mono tabular-nums text-slate-900 font-medium w-20 text-right">
                    {item.completed} / {item.total} ({item.pct}%)
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bookmarked / Mistake List */}
      <section className="space-y-3">
        <h2 className="text-base font-semibold text-slate-900">
          错题本收藏清单（<span className="font-mono tabular-nums">{stats.bookmarkedList.length}</span> 题）
        </h2>

        {stats.bookmarkedList.length === 0 ? (
          <div className="py-12 text-center bg-white border border-slate-200 rounded-lg">
            <p className="text-sm font-medium text-slate-800">错题本暂时为空</p>
            <p className="mt-1 text-xs text-slate-500">
              在「题库分类」中点击任意题目右侧的书签按钮，即可将重点或错题收入此处集中复习。
            </p>
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-200">
            {stats.bookmarkedList.map((q) => {
              const isSelected = selectedQuestionId === q.id;
              const note = studyState.notes[q.id];
              return (
                <div
                  key={q.id}
                  className={`px-4 py-3.5 flex flex-col sm:flex-row sm:items-start justify-between gap-3 ${
                    isSelected ? 'bg-[#1D4ED8]/[0.04]' : 'hover:bg-slate-50/70'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                      <button
                        type="button"
                        onClick={() => onSelectQuestion(q, 'paper', stats.bookmarkedList)}
                        className="font-mono tabular-nums font-semibold text-slate-900 hover:text-[#1D4ED8] whitespace-nowrap"
                      >
                        {formatQuestionId(q)}
                      </button>
                      <span aria-hidden="true" className="text-slate-300">/</span>
                      <span className="font-medium text-slate-800">{TOPIC_MAP[q.topic].zh}</span>
                      {q.reasoning && (
                        <>
                          <span aria-hidden="true" className="text-slate-300">·</span>
                          <span className="text-[#1D4ED8]">{REASONING_MAP[q.reasoning].zh}</span>
                        </>
                      )}
                      <span aria-hidden="true" className="text-slate-300">·</span>
                      <span className="font-mono tabular-nums text-slate-500">答案 {q.answer}</span>
                    </div>
                    <div className="mt-1.5 text-xs text-slate-700 leading-relaxed">
                      <MathText text={getQuestionPreview(q)} />
                    </div>
                    {note && (
                      <p className="mt-1.5 text-xs text-slate-800 bg-[#F8FAFC] px-2.5 py-1.5 rounded-sm border border-slate-200">
                        笔记：{note}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onSelectQuestion(q, 'paper', stats.bookmarkedList)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:text-[#1D4ED8] transition-colors whitespace-nowrap"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>预览</span>
                    </button>
                    <a
                      href={getQuestionPdfUrl(q)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#1D4ED8] bg-[#1D4ED8]/[0.07] hover:bg-[#1D4ED8]/[0.14] rounded-md transition-colors whitespace-nowrap"
                    >
                      <span>原题 p.{q.paperPage}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <a
                      href={getWorkedPdfUrl(q)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap"
                    >
                      <span>解析 p.{q.workedPage}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => onToggleBookmarked(q.id)}
                      aria-label={`移除错题 ${q.id}`}
                      className="p-1.5 rounded-md text-[#B45309] bg-[#D97706]/10 border border-[#D97706]/30 hover:bg-[#D97706]/20 transition-colors"
                    >
                      <Bookmark className="w-3.5 h-3.5 fill-current" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
