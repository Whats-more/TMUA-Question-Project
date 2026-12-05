import { useState, useCallback } from 'react';
import { FileDown } from 'lucide-react';
import { OFFICIAL_RESOURCES, getQuestionSource } from './data/tmuaData';
import { ESAT_OFFICIAL_RESOURCES } from './data/esatData';
import { ALL_QUESTIONS_MAP, SourceToggleState } from './data/questionSources';
import { useAnswerHistory } from './hooks/useAnswerHistory';
import { MarkdownOutlineView } from './components/MarkdownOutlineView';
import { VersionLogView } from './components/VersionLogView';
import { OfficialPapersView } from './components/OfficialPapersView';

type NavTab = 'outline' | 'reasoning' | 'versions' | 'papers';

const NAV_ITEMS: { id: NavTab; label: string }[] = [
  { id: 'outline', label: '知识点大纲' },
  { id: 'reasoning', label: '逻辑专题' },
  { id: 'versions', label: '版本记录' },
  { id: 'papers', label: '官网原卷' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('outline');
  const [expandedQuestionId, setExpandedQuestionId] = useState<string | null>(null);

  // Default strictly to official TMUA only; ESAT pure math and 唯寻 mock questions are opt-in
  const [toggles, setToggles] = useState<SourceToggleState>({
    includeEsat: false,
    includeWeixun: false,
  });

  const {
    histories,
    saveAnswerVersion,
    deleteVersion,
    clearQuestionHistory,
    resetAllHistories,
    importJson,
    exportJson,
    exportMarkdown,
  } = useAnswerHistory();

  const handleToggleEsat = useCallback(() => {
    setToggles((prev) => {
      const nextIncludeEsat = !prev.includeEsat;
      if (!nextIncludeEsat && expandedQuestionId) {
        const q = ALL_QUESTIONS_MAP.get(expandedQuestionId);
        if (q && getQuestionSource(q) === 'esat') {
          setExpandedQuestionId(null);
        }
      }
      return { ...prev, includeEsat: nextIncludeEsat };
    });
  }, [expandedQuestionId]);

  const handleToggleWeixun = useCallback(() => {
    setToggles((prev) => {
      const nextIncludeWeixun = !prev.includeWeixun;
      if (!nextIncludeWeixun && expandedQuestionId) {
        const q = ALL_QUESTIONS_MAP.get(expandedQuestionId);
        if (q && getQuestionSource(q) === 'weixun') {
          setExpandedQuestionId(null);
        }
      }
      return { ...prev, includeWeixun: nextIncludeWeixun };
    });
  }, [expandedQuestionId]);

  const handleJumpToQuestion = useCallback((questionId: string) => {
    const q = ALL_QUESTIONS_MAP.get(questionId);
    if (q) {
      const src = getQuestionSource(q);
      if (src === 'esat') {
        setToggles((prev) => (prev.includeEsat ? prev : { ...prev, includeEsat: true }));
      } else if (src === 'weixun') {
        setToggles((prev) => (prev.includeWeixun ? prev : { ...prev, includeWeixun: true }));
      }
    }
    setActiveTab('outline');
    setExpandedQuestionId(questionId);
  }, []);

  const handleQuickExportMarkdown = useCallback(() => {
    const md = exportMarkdown();
    const dateStamp = new Date().toISOString().slice(0, 10);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tmua-answers-${dateStamp}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [exportMarkdown]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => {
              setActiveTab('outline');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-[#1D4ED8] transition-colors cursor-pointer"
          >
            TMUA 真题大纲
          </button>

          {/* Zone 2: 4 concise single-line text nav links */}
          <nav
            aria-label="主导航"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-slate-900 border-[#1D4ED8]'
                      : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleQuickExportMarkdown}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>导出 Markdown</span>
            </button>
          </div>
        </div>

        {/* Mobile compact nav row */}
        <nav
          aria-label="移动端主导航"
          className="md:hidden border-t border-slate-200 px-4 flex items-center gap-5 overflow-x-auto"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`py-2.5 text-xs font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'text-slate-900 border-[#1D4ED8]'
                    : 'text-slate-600 border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-9">
        {(activeTab === 'outline' || activeTab === 'reasoning') && (
          <MarkdownOutlineView
            mode={activeTab === 'outline' ? 'topic' : 'reasoning'}
            toggles={toggles}
            onToggleEsat={handleToggleEsat}
            onToggleWeixun={handleToggleWeixun}
            histories={histories}
            expandedQuestionId={expandedQuestionId}
            onExpandQuestion={setExpandedQuestionId}
            onSaveAnswer={saveAnswerVersion}
            onDeleteVersion={deleteVersion}
            onClearHistory={clearQuestionHistory}
          />
        )}

        {activeTab === 'versions' && (
          <VersionLogView
            histories={histories}
            onJumpToQuestion={handleJumpToQuestion}
            onDeleteVersion={deleteVersion}
            onClearQuestionHistory={clearQuestionHistory}
            onResetAll={resetAllHistories}
            onExportJson={exportJson}
            onExportMarkdown={exportMarkdown}
            onImportJson={importJson}
          />
        )}

        {activeTab === 'papers' && (
          <OfficialPapersView
            histories={histories}
            toggles={toggles}
            onToggleEsat={handleToggleEsat}
            onToggleWeixun={handleToggleWeixun}
          />
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-slate-200 bg-white mt-auto">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-500">
          <p>
            官方真题与 PDF 归属 UAT-UK（esat-tmua.ac.uk）所有；唯寻扩展资料仅作个人学习索引与本地作答版本管理。
          </p>
          <div className="flex items-center gap-4 shrink-0">
            <a
              href={OFFICIAL_RESOURCES.prepPortal}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              TMUA 官方真题页
            </a>
            <a
              href={ESAT_OFFICIAL_RESOURCES.prepPortal}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              ESAT 官方真题页
            </a>
            <a
              href={OFFICIAL_RESOURCES.specification}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              TMUA 考试大纲 PDF
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
