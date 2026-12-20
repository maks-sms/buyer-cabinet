import type { Order } from '../types';
import { formatRub } from '../lib/format';

interface Props {
  order: Order;
}

export function TotalBlock({ order }: Props) {
  const pendingCount = order.totalCount - order.processedCount;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 md:p-6 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div>
        <div className="text-sm text-slate-500">Итог по оценённым позициям ({order.processedCount} из {order.totalCount})</div>
        <div className="text-2xl md:text-3xl font-bold text-slate-900 mt-1">{formatRub(order.totalKopecks)}</div>
        {pendingCount > 0 && (
          <p className="text-xs text-slate-500 mt-1 max-w-md">
            Позиция 10 ожидает подбора и не включена в итог. Сумма может измениться после её оценки.
          </p>
        )}
      </div>
      <a
        href={order.invoice.url}
        download={order.invoice.filename}
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 active:bg-blue-800 transition-colors shadow-sm"
      >
        Скачать счёт PDF
      </a>
    </div>
  );
}