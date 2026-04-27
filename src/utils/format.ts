export function formatMoney(value: number) {
  return new Intl.NumberFormat('uz-UZ').format(value) + " so'm";
}

export function initials(fullName: string) {
  return fullName
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
}

export function safeDateLabel(value: string) {
  return new Date(value).toLocaleDateString('uz-UZ', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}
