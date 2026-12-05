import { SOURCE_COUNTS, SourceToggleState } from '../data/questionSources';

interface SourceToggleBarProps {
  toggles: SourceToggleState;
  onToggleEsat: () => void;
  onToggleWeixun: () => void;
}

interface SwitchItemProps {
  label: string;
  countText: string;
  checked: boolean;
  onToggle: () => void;
  accentClass: string;
}

function SourceSwitch({
  label,
  countText,
  checked,
  onToggle,
  accentClass,
}: SwitchItemProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onToggle}
      className={`group inline-flex items-center gap-2.5 px-3 py-1.5 rounded-md border text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40 ${
        checked
          ? 'bg-white border-slate-300 text-slate-950 shadow-2xs'
          : 'bg-slate-50/70 border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900'
      }`}
    >
      <span
        aria-hidden="true"
        className={`relative inline-flex h-4 w-7 shrink-0 items-center rounded-full transition-colors duration-150 ${
          checked ? accentClass : 'bg-slate-300'
        }`}
      >
        <span
          className={`inline-block h-3 w-3 rounded-full bg-white shadow-xs transition-transform duration-150 ${
            checked ? 'translate-x-3.5' : 'translate-x-0.5'
          }`}
        />
      </span>
      <span className="font-medium">{label}</span>
      <span className="font-mono text-[11px] text-slate-500 tabular-nums">
        {countText}
      </span>
      <span
        className={`text-[11px] font-medium ${
          checked ? 'text-slate-900' : 'text-slate-400'
        }`}
      >
        {checked ? '已开启' : '关闭'}
      </span>
    </button>
  );
}

export function SourceToggleBar({
  toggles,
  onToggleEsat,
  onToggleWeixun,
}: SourceToggleBarProps) {
  return (
    <div
      role="region"
      aria-label="题库扩展开关"
      className="flex flex-wrap items-center justify-between gap-3 py-2.5 px-3.5 rounded-lg border border-slate-200 bg-white"
    >
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600">
        <span className="font-semibold text-slate-900">扩展题库开关</span>
        <span aria-hidden="true" className="text-slate-300">·</span>
        <span>
          默认仅包含官网 TMUA（
          <span className="font-mono tabular-nums">{SOURCE_COUNTS.tmua}</span> 题）
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <SourceSwitch
          label="ESAT 纯数学"
          countText={`+${SOURCE_COUNTS.esat}`}
          checked={toggles.includeEsat}
          onToggle={onToggleEsat}
          accentClass="bg-sky-600"
        />
        <SourceSwitch
          label="唯寻模拟题"
          countText={`+${SOURCE_COUNTS.weixun}`}
          checked={toggles.includeWeixun}
          onToggle={onToggleWeixun}
          accentClass="bg-amber-600"
        />
      </div>
    </div>
  );
}
