import type { FormErrors } from '../types';

export function validateForm(name: string, price: string): FormErrors {
  const errors: FormErrors = {};

  // Проверка названия
  if (name.trim() === '') {
    errors.name = 'Введите название услуги';
  } else if (name.trim().length < 2) {
    errors.name = 'Минимум 2 символа';
  }

  // Проверка цены
  if (price.trim() === '') {
    errors.price = 'Введите цену';
  } else if (!Number.isFinite(Number(price)) || Number(price) <= 0) {
    errors.price = 'Цена должна быть больше 0';
  }

  return errors;
}
