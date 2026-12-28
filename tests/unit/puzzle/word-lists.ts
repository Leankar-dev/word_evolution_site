import type { Locale } from '@/i18n/config';
import type { WordLists } from '@/puzzle/types';
import { words as en } from '@/puzzle/words/en';
import { words as es } from '@/puzzle/words/es';
import { words as fr } from '@/puzzle/words/fr';
import { words as it } from '@/puzzle/words/it';
import { words as ptBr } from '@/puzzle/words/pt-br';

export const wordLists: Record<Locale, WordLists> = { 'pt-br': ptBr, en, es, fr, it };
