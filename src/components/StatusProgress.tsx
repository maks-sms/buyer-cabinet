import type { ProcessingStage } from '../types';
import { PROCESSING_STAGES } from '../lib/statuses';

interface Props {
  stage: ProcessingStage;
}

export function StatusProgress({ stage }: Props) {
  const currentIndex = PROCESSING_STAGES.findIndex((s) => s.id === stage);

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 md:p-6 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-0">
        {PROCESSING_STAGES.map((s, idx) => {
          const done = idx < currentIndex;
          const active = idx === currentIndex;
          return (
            <div key={s.id} className="flex-1 flex items-center gap-2 md:flex-col md:text-center">
              <div className="flex items-center w-full">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                    done
                      ? 'bg-blue-600 text-white'
                      : active
                        ? 'bg-blue-600 text-white ring-4 ring-blue-100'
                        : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {done ? '✓' : idx + 1}
                </div>
                {idx < PROCESSING_STAGES.length - 1 && (
                  <div className={`hidden md:block h-0.5 flex-1 mx-2 ${done ? 'bg-blue-600' : 'bg-slate-200'}`} />
                )}
              </div>
              <div className="md:mt-2">
                <div className={`text-xs md:text-sm font-medium ${active ? 'text-blue-700' : done ? 'text-slate-700' : 'text-slate-400'}`}>
                  {s.label}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}