import { renderToString } from 'react-dom/server';
import App from './App';
import { LangProvider } from './i18n/LangContext';
import type { Lang } from './i18n/translations';

export { head, pathOf } from './seo';

export const body = (lang: Lang) =>
  renderToString(<LangProvider initial={lang}><App /></LangProvider>);
