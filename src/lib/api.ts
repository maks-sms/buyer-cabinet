import type { Order } from '../types';

export async function fetchOrder(): Promise<Order> {
  const res = await fetch('/order.json');
  if (!res.ok) {
    throw new Error(`Не удалось загрузить заявку (HTTP ${res.status})`);
  }
  const data = (await res.json()) as Order;
  return data;
}