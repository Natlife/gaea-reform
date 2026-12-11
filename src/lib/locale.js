export const languages = ['en', 'vi', 'de'];

export function getInitialLanguage(search) {
  const language = new URLSearchParams(search).get('lang');
  return languages.includes(language) ? language : 'en';
}

export function buildPassportUrl(href, language) {
  const url = new URL(href);
  url.hash = '';
  url.searchParams.set('lang', languages.includes(language) ? language : 'en');
  url.searchParams.set('passport', 'sample');
  return url.href;
}
