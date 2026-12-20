import type { ProcessingStage } from '../types';
import type { Order } from '../types';
import { PROCESSING_STAGES } from '../lib/statuses';

interface Props {
  order: Order;
  stage: ProcessingStage;
}

export function Header({ order, stage }: Props) {
  const currentStage = PROCESSING_STAGES.find((s) => s.id === stage);
  const isPaid = stage === 'paid' || stage === 'shipped';

  return (
    <header className="bg-white border-b border-slate-200 px-4 md:px-8 py-4">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <div className="text-xs uppercase tracking-wider text-slate-500">Заявка</div>
          <h1 className="text-xl md:text-2xl font-bold text-slate-900">№ {order.number}</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 text-blue-700 px-3 py-1 text-sm font-medium border border-blue-200">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            Обработка: {currentStage?.label}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium border ${
              isPaid
                ? 'bg-green-50 text-green-700 border-green-200'
                : 'bg-amber-50 text-amber-700 border-amber-200'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${isPaid ? 'bg-green-500' : 'bg-amber-500'}`} />
            Оплата: {isPaid ? 'Оплачено' : 'Не оплачено'}
          </span>
        </div>
      </div>
    </header>
  );
}