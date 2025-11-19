const formatterCache = new Map<string, Intl.NumberFormat>();

export function formatPrice(amount: number, currency = 'USD') {
  const key = `${currency}-0`;
  if (!formatterCache.has(key)) {
    formatterCache.set(
      key,
      new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency,
        maximumFractionDigits: 0,
      })
    );
  }

  return formatterCache.get(key)!.format(amount);
}
