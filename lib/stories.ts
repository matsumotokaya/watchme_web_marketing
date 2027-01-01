import hant from './use-cases-zh-Hant.json';
import hans from './use-cases-zh-Hans.json';
import ko from './use-cases-ko.json';

export const stories = { 'zh-Hant': hant, 'zh-Hans': hans, ko };
export type ExtraLocale = keyof typeof stories;
