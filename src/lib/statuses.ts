import type { ProcessingStage } from '../types';

export interface StageConfig {
  id: ProcessingStage;
  label: string;
  shortDesc: string;
}

export const PROCESSING_STAGES: StageConfig[] = [
  { id: 'received', label: 'Заявка получена', shortDesc: 'Заявка поступила в обработку' },
  { id: 'processing', label: 'Идёт подбор товаров', shortDesc: 'Подбираем предложения поставщиков' },
  { id: 'offer_ready', label: 'Предложение готово', shortDesc: 'Все позиции оценены, счёт сформирован' },
  { id: 'awaiting_payment', label: 'Ожидает оплаты', shortDesc: 'Счёт выставлен, ожидается оплата' },
  { id: 'paid', label: 'Оплачено', shortDesc: 'Оплата получена, готовим к отгрузке' },
  { id: 'shipped', label: 'Отгружено', shortDesc: 'Заказ передан в доставку' },
];

export interface StageDetails {
  title: string;
  description: string;
  actionRequired: string | null;
}

export const STAGE_DETAILS: Record<ProcessingStage, StageDetails> = {
  received: {
    title: 'Заявка получена',
    description: 'Мы получили вашу заявку и зарегистрировали её в системе.',
    actionRequired: null,
  },
  processing: {
    title: 'Идёт подбор товаров',
    description: 'Сотрудники подбирают товары поставщиков. 9 из 10 позиций уже подобраны.',
    actionRequired: null,
  },
  offer_ready: {
    title: 'Предложение готово',
    description: 'Все товарные позиции подобраны. Вы можете скачать счёт и проверить состав.',
    actionRequired: 'Проверьте предложение и скачайте счёт для оплаты.',
  },
  awaiting_payment: {
    title: 'Ожидает оплаты',
    description: 'Счёт выставлен покупателю. После поступления оплаты заказ перейдёт в отгрузку.',
    actionRequired: 'Оплатите счёт по ссылке ниже.',
  },
  paid: {
    title: 'Оплачено',
    description: 'Оплата подтверждена. Заказ готовится к отгрузке.',
    actionRequired: null,
  },
  shipped: {
    title: 'Отгружено',
    description: 'Товары переданы в доставку.',
    actionRequired: null,
  },
};