import { useState, useMemo, useRef } from 'react';
import {
  Download,
  Upload,
  Trash2,
  ExternalLink,
  History,
  ArrowUpRight,
  FileDown,
} from 'lucide-react';
import {
  TOPIC_MAP,
  formatQuestionId,
  getQuestionPreview,
  getQuestionPdfUrl,
  getWorkedPdfUrl,
  getAnswerKeyPdfUrl,
  getQuestionSource,
} from '../data/tmuaData';
import { ALL_QUESTIONS, ALL_QUESTIONS_MAP } from '../data/questionSources';
import { getQuestionSubtopic } from '../data/markdownOutline';
import { AnswerVersion, formatTimestamp } from '../hooks/useAnswerHistory';
import { MathText } from './MathText';

interface VersionLogViewProps {
  histories: Record<string, AnswerVersion[]>;
  onJumpToQuestion: (questionId: string) => void;
  onDeleteVersion: (questionId: string, versionId: string) => void;
  onClearQuestionHistory: (questionId: string) => void;
  onResetAll: () => void;
  onExportJson: () => string;
  onExportMarkdown: () => string;
  onImportJson: (jsonText: string) => boolean;
}

function triggerDownload(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function VersionLogView({
  histories,
  onJumpToQuestion,
  onDeleteVersion,
  onClearQuestionHistory,
  onResetAll,
  onExportJson,
  onExportMarkdown,
  onImportJson,
}: VersionLogViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [importFeedback, setImportFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const answeredEntries = useMemo(() => {
    return Object.entries(histories)
      .map(([qId, versions]) => {
        const question = ALL_QUESTIONS_MAP.get(qId);
        if (!question || versions.length === 0) return null;
        const latest = versions[versions.length - 1];
        return {
          question,
          versions,
          latestTimestamp: latest.timestamp,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null)
      .sort((a, b) => b.latestTimestamp - a.latestTimestamp);
  }, [histories]);

  const totalVersions = useMemo(
    () => answeredEntries.reduce((acc, item) => acc + item.versions.length, 0),
    [answeredEntries]
  );

  const handleDownloadMarkdown = () => {
    const md = onExportMarkdown();
    const dateStamp = new Date().toISOString().slice(0, 10);
    triggerDownload(`tmua-answers-${dateStamp}.md`, md, 'text/markdown;charset=utf-8');
  };

  const handleDownloadJson = () => {
    const json = onExportJson();
    const dateStamp = new Date().toISOString().slice(0, 10);
    triggerDownload(`tmua-answer-versions-${dateStamp}.json`, json, 'application/json;charset=utf-8');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const ok = onImportJson(text);
      if (ok) {
        setImportFeedback({ type: 'success', text: '已成功恢复 JSON 版本记录备份。' });
      } else {
        setImportFeedback({ type: 'error', text: '文件格式无效，请选择之前导出的 JSON 备份文件。' });
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="max-w-4xl mx-auto">
      <header className="pb-5 border-b border-slate-200">
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
          作答版本记录与备份
        </h1>
        <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-slate-600">
          <span className="font-mono tabular-nums text-emerald-700 font-medium">
            已作答 {answeredEntries.length} 题（总收录 {ALL_QUESTIONS.length} 题）
          </span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span className="font-mono tabular-nums">
            共保留 {totalVersions} 个历史版本
          </span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span>数据仅保存于当前浏览器本地存储</span>
        </div>

        {/* Backup / Export Actions */}
        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleDownloadMarkdown}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>导出 Markdown 笔记 (.md)</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadJson}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-400 hover:text-slate-950 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>导出 JSON 备份</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-400 hover:text-slate-950 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>导入 JSON 恢复</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFileChange}
            className="hidden"
          />

          {answeredEntries.length > 0 && (
            <div className="ml-auto flex items-center gap-2">
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1 px-3 py-2 text-xs text-slate-500 hover:text-rose-600 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>清空全部记录</span>
                </button>
              ) : (
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-rose-600">确定清空所有作答与版本？</span>
                  <button
                    type="button"
                    onClick={() => {
                      onResetAll();
                      setConfirmReset(false);
                    }}
                    className="px-2.5 py-1 rounded bg-rose-600 text-white hover:bg-rose-700 whitespace-nowrap shrink-0"
                  >
                    确认清空
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-2.5 py-1 rounded bg-slate-200 text-slate-700 hover:bg-slate-300 whitespace-nowrap shrink-0"
                  >
                    取消
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {importFeedback && (
          <p
            className={`mt-2.5 text-xs ${
              importFeedback.type === 'success' ? 'text-emerald-700' : 'text-rose-600'
            }`}
          >
            {importFeedback.text}
          </p>
        )}
      </header>

      {/* Empty State */}
      {answeredEntries.length === 0 ? (
        <div className="py-16 text-center text-sm text-slate-500">
          <History className="w-8 h-8 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-700 font-medium">还没有任何作答版本记录</p>
          <p className="mt-1 text-xs text-slate-500">
            在「知识点大纲」或「逻辑专题」中点击任意题目展开并保存答案后，所有版本迭代会按时间顺序汇总在这里。
          </p>
        </div>
      ) : (
        <div className="mt-6 space-y-6">
          {answeredEntries.map(({ question, versions }) => {
            const topic = TOPIC_MAP[question.topic];
            const subtopic = getQuestionSubtopic(question);
            const reversed = [...versions].reverse();

            return (
              <section
                key={question.id}
                className="rounded-lg border border-slate-200 bg-white overflow-hidden"
              >
                {/* Header */}
                <div className="px-4 sm:px-5 py-3 bg-slate-50/70 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600">
                    <button
                      type="button"
                      onClick={() => onJumpToQuestion(question.id)}
                      className="font-mono font-semibold text-sm text-emerald-700 underline decoration-emerald-500 underline-offset-4 hover:text-emerald-900 tabular-nums cursor-pointer"
                    >
                      {formatQuestionId(question)}
                    </button>
                    <span aria-hidden="true" className="text-slate-300">·</span>
                    <span>{topic.zh}</span>
                    <span aria-hidden="true" className="text-slate-300">/</span>
                    <span className="text-slate-500">{subtopic}</span>
                    <span aria-hidden="true" className="text-slate-300">·</span>
                    <span className="font-mono text-slate-500 tabular-nums">
                      {versions.length} 个版本
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-xs shrink-0">
                    <button
                      type="button"
                      onClick={() => onJumpToQuestion(question.id)}
                      className="text-[#1D4ED8] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      在大纲中定位展开 →
                    </button>
                    <button
                      type="button"
                      onClick={() => onClearQuestionHistory(question.id)}
                      className="text-slate-400 hover:text-rose-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      清空本题
                    </button>
                  </div>
                </div>

                {/* Question LaTeX Summary + PDF Links */}
                <div className="px-4 sm:px-5 py-3 border-b border-slate-100">
                  <div className="text-sm text-slate-800 leading-relaxed">
                    <MathText text={getQuestionPreview(question)} />
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                    <a
                      href={getQuestionPdfUrl(question)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#1D4ED8] hover:underline whitespace-nowrap shrink-0"
                    >
                      <span>
                        {getQuestionSource(question) === 'weixun'
                          ? `唯寻原题 PDF (p.${question.paperPage})`
                          : `原题 PDF (p.${question.paperPage})`}
                      </span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    {getWorkedPdfUrl(question) && (
                      <a
                        href={getWorkedPdfUrl(question)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-900 hover:underline whitespace-nowrap shrink-0"
                      >
                        <span>
                          {getQuestionSource(question) === 'weixun'
                            ? `手写详解 PDF (p.${question.workedPage})`
                            : `官方详解 PDF (p.${question.workedPage})`}
                        </span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    )}
                    {!getWorkedPdfUrl(question) && getAnswerKeyPdfUrl(question) && (
                      <a
                        href={getAnswerKeyPdfUrl(question)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-900 hover:underline whitespace-nowrap shrink-0"
                      >
                        <span>官方答案表 PDF</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Version Timeline */}
                <ol className="divide-y divide-slate-100 px-4 sm:px-5">
                  {reversed.map((v, idx) => (
                    <li key={v.id} className="py-2.5 text-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono tabular-nums">
                          <span
                            className={
                              idx === 0
                                ? 'font-semibold text-emerald-700'
                                : 'font-medium text-slate-700'
                            }
                          >
                            v{v.version}
                          </span>
                          {idx === 0 && (
                            <>
                              <span aria-hidden="true" className="text-slate-300">·</span>
                              <span className="font-sans text-emerald-700 font-medium">最新</span>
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
                        </div>
                        <button
                          type="button"
                          onClick={() => onDeleteVersion(question.id, v.id)}
                          className="text-slate-400 hover:text-rose-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          删除
                        </button>
                      </div>
                      <div className="mt-1 text-sm text-slate-800 whitespace-pre-wrap break-words leading-relaxed">
                        <MathText text={v.answer} />
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
