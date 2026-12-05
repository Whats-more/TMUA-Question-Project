import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  TOPIC_MAP,
  getQuestionPreview,
  getQuestionPdfUrl,
  getWorkedPdfUrl,
  getAnswerKeyPdfUrl,
  getQuestionSource,
  formatQuestionId,
} from '../data/tmuaData';
import { ALL_QUESTIONS, ALL_QUESTIONS_MAP } from '../data/questionSources';
import { getQuestionSubtopic } from '../data/markdownOutline';

export interface AnswerVersion {
  id: string;
  version: number;
  answer: string;
  timestamp: number;
  note?: string;
  restoredFrom?: number;
}

export interface AnswerHistoryState {
  /** Map from questionId -> chronological array of saved answer versions (v1, v2, ...) */
  histories: Record<string, AnswerVersion[]>;
}

const STORAGE_KEY = 'tmua_markdown_answer_versions_v1';

const DEFAULT_STATE: AnswerHistoryState = {
  histories: {},
};

function sanitizeState(raw: unknown): AnswerHistoryState {
  if (!raw || typeof raw !== 'object') return DEFAULT_STATE;
  const obj = raw as Partial<AnswerHistoryState>;
  if (!obj.histories || typeof obj.histories !== 'object') return DEFAULT_STATE;

  const cleanHistories: Record<string, AnswerVersion[]> = {};
  for (const [qId, versions] of Object.entries(obj.histories)) {
    if (!Array.isArray(versions)) continue;
    const valid = versions
      .filter(
        (v): v is AnswerVersion =>
          Boolean(v) &&
          typeof v === 'object' &&
          typeof v.answer === 'string' &&
          v.answer.trim().length > 0 &&
          typeof v.timestamp === 'number'
      )
      .map((v, index) => ({
        id: typeof v.id === 'string' ? v.id : `${qId}-v${index + 1}-${v.timestamp}`,
        version: typeof v.version === 'number' ? v.version : index + 1,
        answer: v.answer,
        timestamp: v.timestamp,
        note: typeof v.note === 'string' && v.note.trim() ? v.note : undefined,
        restoredFrom: typeof v.restoredFrom === 'number' ? v.restoredFrom : undefined,
      }));
    if (valid.length > 0) {
      cleanHistories[qId] = valid;
    }
  }
  return { histories: cleanHistories };
}

function loadState(): AnswerHistoryState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    return sanitizeState(JSON.parse(raw));
  } catch {
    return DEFAULT_STATE;
  }
}

export function formatTimestamp(ts: number): string {
  const d = new Date(ts);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  const hh = String(d.getHours()).padStart(2, '0');
  const mi = String(d.getMinutes()).padStart(2, '0');
  const ss = String(d.getSeconds()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd} ${hh}:${mi}:${ss}`;
}

export function useAnswerHistory() {
  const [state, setState] = useState<AnswerHistoryState>(() => loadState());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  /** Save a new immutable version for a question */
  const saveAnswerVersion = useCallback(
    (
      questionId: string,
      rawAnswer: string,
      options?: { note?: string; restoredFrom?: number }
    ): { saved: boolean; version?: AnswerVersion; reason?: 'empty' | 'unchanged' } => {
      const answer = rawAnswer.trim();
      if (!answer) {
        return { saved: false, reason: 'empty' };
      }

      const existing = state.histories[questionId] ?? [];
      const latest = existing[existing.length - 1];
      const trimmedNote = options?.note?.trim() || undefined;

      if (
        latest &&
        latest.answer === answer &&
        (latest.note ?? undefined) === trimmedNote &&
        options?.restoredFrom === undefined
      ) {
        return { saved: false, reason: 'unchanged' };
      }

      const nextVersionNum = existing.length > 0 ? existing[existing.length - 1].version + 1 : 1;
      const now = Date.now();
      const entry: AnswerVersion = {
        id: `${questionId}-v${nextVersionNum}-${now}`,
        version: nextVersionNum,
        answer,
        timestamp: now,
        note: trimmedNote,
        restoredFrom: options?.restoredFrom,
      };

      setState((prev) => {
        const prevList = prev.histories[questionId] ?? [];
        return {
          histories: {
            ...prev.histories,
            [questionId]: [...prevList, entry],
          },
        };
      });

      return { saved: true, version: entry };
    },
    [state.histories]
  );

  /** Delete a single version entry from a question's history */
  const deleteVersion = useCallback((questionId: string, versionId: string) => {
    setState((prev) => {
      const list = prev.histories[questionId] ?? [];
      const nextList = list.filter((item) => item.id !== versionId);
      const nextHistories = { ...prev.histories };
      if (nextList.length === 0) {
        delete nextHistories[questionId];
      } else {
        nextHistories[questionId] = nextList;
      }
      return { histories: nextHistories };
    });
  }, []);

  /** Clear all answer versions for a specific question (reverts question to unanswered state) */
  const clearQuestionHistory = useCallback((questionId: string) => {
    setState((prev) => {
      if (!prev.histories[questionId]) return prev;
      const nextHistories = { ...prev.histories };
      delete nextHistories[questionId];
      return { histories: nextHistories };
    });
  }, []);

  /** Reset all histories */
  const resetAllHistories = useCallback(() => {
    setState(DEFAULT_STATE);
  }, []);

  /** Import JSON backup */
  const importJson = useCallback((jsonText: string): boolean => {
    try {
      const parsed = JSON.parse(jsonText);
      const clean = sanitizeState(parsed);
      setState(clean);
      return true;
    } catch {
      return false;
    }
  }, []);

  /** Export JSON backup string */
  const exportJson = useCallback((): string => {
    return JSON.stringify(state, null, 2);
  }, [state]);

  /** Export a full Markdown (.md) study document of all answered questions & their version histories */
  const exportMarkdown = useCallback((): string => {
    const qMap = ALL_QUESTIONS_MAP;
    const answeredIds = Object.keys(state.histories);
    const lines: string[] = [
      '# TMUA / ESAT / 唯寻 数学真题与模拟作答版本记录笔记',
      '',
      `> 导出时间：${formatTimestamp(Date.now())} · 已作答：${answeredIds.length} 题（总题库 ${ALL_QUESTIONS.length} 题）`,
      '',
    ];

    if (answeredIds.length === 0) {
      lines.push('暂未记录任何作答版本。');
      return lines.join('\n');
    }

    // Group answered questions by topic -> subtopic
    const grouped = new Map<string, Map<string, string[]>>();
    for (const qId of answeredIds) {
      const q = qMap.get(qId);
      if (!q) continue;
      const topicTitle = `${TOPIC_MAP[q.topic].zh} (${TOPIC_MAP[q.topic].en})`;
      const subTitle = getQuestionSubtopic(q);
      if (!grouped.has(topicTitle)) grouped.set(topicTitle, new Map());
      const subMap = grouped.get(topicTitle)!;
      if (!subMap.has(subTitle)) subMap.set(subTitle, []);
      subMap.get(subTitle)!.push(qId);
    }

    for (const [topicTitle, subMap] of grouped.entries()) {
      lines.push(`## ${topicTitle}`, '');
      for (const [subTitle, ids] of subMap.entries()) {
        lines.push(`### ${subTitle}`, '');
        for (const qId of ids) {
          const q = qMap.get(qId)!;
          const src = getQuestionSource(q);
          const versions = state.histories[qId] ?? [];
          const latest = versions[versions.length - 1];
          const workedUrl = getWorkedPdfUrl(q);
          const keyUrl = getAnswerKeyPdfUrl(q);
          lines.push(`#### ${formatQuestionId(q)}（共 ${versions.length} 个版本 · 最新 v${latest.version}）`);
          lines.push('');
          lines.push(`- **题目**：${getQuestionPreview(q)}`);
          lines.push(
            `- **${src === 'weixun' ? '唯寻原题 PDF' : '官网原题 PDF'}**：[第 ${q.paperPage} 页](${getQuestionPdfUrl(q)})`
          );
          if (workedUrl) {
            lines.push(
              `- **${src === 'weixun' ? '手写详解 PDF' : '官方解析 PDF'}**：[第 ${q.workedPage} 页](${workedUrl})`
            );
          }
          if (keyUrl) {
            lines.push(`- **答案速查 PDF**：[查看答案表](${keyUrl})`);
          }
          lines.push(`- **参考选项**：${q.answer}`);
          lines.push('- **版本记录**：');
          for (const v of [...versions].reverse()) {
            const restoredTag = v.restoredFrom ? `（恢复自 v${v.restoredFrom}）` : '';
            const noteTag = v.note ? ` — 备注：${v.note}` : '';
            lines.push(`  - \`v${v.version}\` (${formatTimestamp(v.timestamp)})${restoredTag}：${v.answer.replace(/\n/g, ' ')}${noteTag}`);
          }
          lines.push('');
        }
      }
    }

    return lines.join('\n');
  }, [state.histories]);

  const answeredCount = useMemo(() => Object.keys(state.histories).length, [state.histories]);

  const totalVersionsCount = useMemo(
    () => Object.values(state.histories).reduce((acc, list) => acc + list.length, 0),
    [state.histories]
  );

  return {
    histories: state.histories,
    answeredCount,
    totalVersionsCount,
    saveAnswerVersion,
    deleteVersion,
    clearQuestionHistory,
    resetAllHistories,
    importJson,
    exportJson,
    exportMarkdown,
  };
}
