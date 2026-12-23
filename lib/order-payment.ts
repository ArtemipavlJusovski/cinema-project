export function confirmationPath(params: URLSearchParams, method: string): string | null {
  if (!['card', 'paypal', 'apple'].includes(method)) return null;
  const query = new URLSearchParams();
  for (const key of ['movie', 'date', 'time', 'seats', 'total']) {
    query.set(key, params.get(key) ?? '');
  }
  query.set('method', method);
  return `/order/confirm?${query}`;
}
