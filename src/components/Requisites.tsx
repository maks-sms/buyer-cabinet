import type { Order } from '../types';

interface Props {
  payer: Order['payer'];
}

export function Requisites({ payer }: Props) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 md:p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900 mb-1">Реквизиты плательщика</h2>
      {payer.isFictional && (
        <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded px-2 py-1 mb-3 inline-block">
          ⚠ {payer.note}
        </p>
      )}
      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
        <div>
          <dt className="text-slate-500">Организация</dt>
          <dd className="font-medium text-slate-900">{payer.name}</dd>
        </div>
        <div>
          <dt className="text-slate-500">ИНН / КПП</dt>
          <dd className="font-medium text-slate-900">{payer.inn} / {payer.kpp}</dd>
        </div>
        <div>
          <dt className="text-slate-500">Адрес</dt>
          <dd className="font-medium text-slate-900">{payer.address}</dd>
        </div>
        <div>
          <dt className="text-slate-500">Email</dt>
          <dd className="font-medium text-slate-900">{payer.email}</dd>
        </div>
      </dl>
    </div>
  );
}