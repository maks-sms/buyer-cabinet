import { useState } from 'react';
import type { ProcessingStage } from './types';
import { STAGE_DETAILS } from './lib/statuses';
import { useOrder } from './lib/useOrder';
import { Header } from './components/Header';
import { StatusProgress } from './components/StatusProgress';
import { Requisites } from './components/Requisites';
import { ItemsTable } from './components/ItemsTable';
import { TotalBlock } from './components/TotalBlock';
import { DemoSwitcher } from './components/DemoSwitcher';

export default function App() {
  const { order, loading, error } = useOrder();
  const [stage, setStage] = useState<ProcessingStage>('processing');

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-slate-500 text-sm">Загрузка заявки…</div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white border border-red-200 rounded-xl p-6 max-w-md text-center">
          <div className="text-red-600 font-semibold">Ошибка загрузки</div>
          <p className="text-sm text-slate-600 mt-2">{error ?? 'Заявка не найдена'}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Повторить
          </button>
        </div>
      </div>
    );
  }

  const details = STAGE_DETAILS[stage];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header order={order} stage={stage} />

      <main className="max-w-5xl mx-auto p-4 md:p-8 space-y-6">
        <div className="flex justify-end">
          <DemoSwitcher stage={stage} onChange={setStage} />
        </div>

        <StatusProgress stage={stage} />

        <div className="bg-white border border-slate-200 rounded-xl p-4 md:p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">{details.title}</h2>
          <p className="text-sm text-slate-600 mt-1">{details.description}</p>
          {details.actionRequired && (
            <div className="mt-3 rounded-lg bg-amber-50 border border-amber-200 px-3 py-2 text-sm text-amber-800">
              <strong>Требуется действие:</strong> {details.actionRequired}
            </div>
          )}
        </div>

        <Requisites payer={order.payer} />

        <ItemsTable items={order.items} />

        <TotalBlock order={order} />

        <footer className="text-center text-xs text-slate-400 py-4">
          Учебный прототип. Все данные и документы вымышленные.
        </footer>
      </main>
    </div>
  );
}