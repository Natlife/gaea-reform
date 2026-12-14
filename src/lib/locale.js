export const languages = ['en', 'vi', 'de'];
export const lineIds = ['everyday', 'work', 'collective'];

export function getInitialProductLine(search) {
  const index = lineIds.indexOf(new URLSearchParams(search).get('line'));
  return index < 0 ? 0 : index;
}

export function getInitialLanguage(search) {
  const language = new URLSearchParams(search).get('lang');
  return languages.includes(language) ? language : 'en';
}

export function buildPassportUrl(href, language, line = 'everyday') {
  const url = new URL(href);
  url.hash = '';
  url.searchParams.set('lang', languages.includes(language) ? language : 'en');
  url.searchParams.set('passport', 'sample');
  url.searchParams.set('line', lineIds.includes(line) ? line : 'everyday');
  return url.href;
}
