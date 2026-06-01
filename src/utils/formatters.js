export function formatDate(value, language = 'pt') {
  const locale = language === 'en' ? 'en-US' : 'pt-BR';
  return new Intl.DateTimeFormat(locale, { timeZone: 'UTC' }).format(new Date(value));
}

export function getAssetUrl(path) {
  return new URL(`../assets/images/${path}`, import.meta.url).href;
}
