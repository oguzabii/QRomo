import de from './messages/de';
import en from './messages/en';
import tr from './messages/tr';
import fr from './messages/fr';
import it from './messages/it';
import es from './messages/es';
import { Language } from './types';

export const dictionaries = { de, en, tr, fr, it, es };

export const getDictionary = (language: Language) => dictionaries[language] ?? de;
