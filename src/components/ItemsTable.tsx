import type { OrderItem } from '../types';
import { formatRub } from '../lib/format';

interface Props {
  items: OrderItem[];
}

export function ItemsTable({ items }: Props) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
      <div className="px-4 md:px-6 py-4 border-b border-slate-100 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">Товарные позиции</h2>
        <span className="text-sm text-slate-500">{items.length} позиций</span>
      </div>

      {/* Десктопная таблица */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-slate-500 uppercase text-xs">
            <tr>
              <th className="px-4 py-3 w-10">№</th>
              <th className="px-4 py-3">Запрошено покупателем</th>
              <th className="px-4 py-3">Предложено поставщиком</th>
              <th className="px-4 py-3 text-right">Кол-во</th>
              <th className="px-4 py-3 text-right">Цена</th>
              <th className="px-4 py-3 text-right">Сумма</th>
              <th className="px-4 py-3">Отгрузка</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map((item) => {
              const pending = item.status === 'pending';
              return (
                <tr key={item.id} className={pending ? 'bg-slate-50/70' : 'hover:bg-slate-50/50'}>
                  <td className="px-4 py-3 text-slate-400 align-top">{item.id}</td>
                  <td className="px-4 py-3 align-top">
                    <div className="font-medium text-slate-900 break-words max-w-[220px]">{item.clientName}</div>
                  </td>
                  <td className="px-4 py-3 align-top">
                    {pending ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-200 text-slate-600 px-2 py-0.5 text-xs font-medium">
                        Ожидает подбора
                      </span>
                    ) : (
                      <div>
                        <div className="font-medium text-slate-800 break-words max-w-[260px]">{item.supplierName}</div>
                        <div className="text-xs text-slate-400 mt-0.5">Артикул: {item.supplierSku}</div>
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right align-top whitespace-nowrap">
                    {item.quantity} {item.unit}
                  </td>
                  <td className="px-4 py-3 text-right align-top whitespace-nowrap text-slate-700">
                    {formatRub(item.unitPriceKopecks)}
                  </td>
                  <td className="px-4 py-3 text-right align-top whitespace-nowrap font-semibold text-slate-900">
                    {pending ? <span className="text-slate-400 font-normal">—</span> : formatRub(item.lineTotalKopecks)}
                  </td>
                  <td className="px-4 py-3 align-top text-xs text-slate-500 max-w-[140px]">
                    {item.shippingEta ?? <span className="text-slate-400">—</span>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Мобильные карточки */}
      <div className="md:hidden divide-y divide-slate-100">
        {items.map((item) => {
          const pending = item.status === 'pending';
          return (
            <div key={item.id} className={`p-4 space-y-1.5 ${pending ? 'bg-slate-50/70' : ''}`}>
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Позиция #{item.id}</span>
                {pending && (
                  <span className="inline-flex items-center rounded-full bg-slate-200 text-slate-600 px-2 py-0.5 font-medium">
                    Ожидает подбора
                  </span>
                )}
              </div>
              <div className="text-sm font-medium text-slate-900 break-words">{item.clientName}</div>
              {!pending && (
                <div className="text-xs text-slate-500 break-words">
                  Предложено: {item.supplierName} <span className="text-slate-400">(арт. {item.supplierSku})</span>
                </div>
              )}
              <div className="flex justify-between text-sm pt-1 border-t border-slate-100 mt-2">
                <span className="text-slate-500">
                  {item.quantity} {item.unit} × {formatRub(item.unitPriceKopecks)}
                </span>
                <span className="font-semibold text-slate-900">
                  {pending ? '—' : formatRub(item.lineTotalKopecks)}
                </span>
              </div>
              {item.shippingEta && (
                <div className="text-xs text-slate-400">Отгрузка: {item.shippingEta}</div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}