export function formatDateOnly(date: string) {
  const d = new Date(date);
  const jst = new Date(d.getTime() + 9 * 60 * 60 * 1000); // JST に補正

  return jst.toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
}

export function formatDateTime(date: string) {
  const d = new Date(date);
  const jst = new Date(d.getTime() + 9 * 60 * 60 * 1000); // JST に補正

  return jst.toLocaleString('ja-JP', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}
