import type { ProcessingStage } from '../types';
import { PROCESSING_STAGES } from '../lib/statuses';

interface Props {
  stage: ProcessingStage;
  onChange: (s: ProcessingStage) => void;
}

export function DemoSwitcher({ stage, onChange }: Props) {
  return (
    <div className="flex flex-col items-end gap-1">
      <label className="flex items-center gap-2 text-xs bg-white border border-slate-200 rounded-lg px-3 py-2 shadow-sm">
        <span className="text-slate-500">Статус заявки:</span>
        <select
          value={stage}
          onChange={(e) => onChange(e.target.value as ProcessingStage)}
          className="font-medium text-slate-800 bg-transparent focus:outline-none cursor-pointer"
        >
          {PROCESSING_STAGES.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
      </label>
      <span className="text-[11px] text-slate-400">
        В прототипе статус переключается вручную для демонстрации
      </span>
    </div>
  );
}