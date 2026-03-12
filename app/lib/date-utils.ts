/**
 * Возвращает дату 30 минут назад для проверки блокировки записей
 */
export function getThirtyMinutesAgo(): Date {
  return new Date(Date.now() - 30 * 60 * 1000);
}
