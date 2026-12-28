const forbiddenPhrases = [
  'iPhone', 'iPad', 'App Store', 'Windows', '100% offline', 'infinite words',
  'sem anúncios', 'sem publicidade', 'não coleta', 'não coletamos', 'nada sai do aparelho', 'nunca se repete',
  'infinito', 'infinitas', 'infinitos', 'melhora a memória', 'treina o cérebro', 'educativo', 'para crianças',
  'para toda a família', 'reinventa', 'sempre fresco', 'em breve',
  'ad-free', 'no ads', 'does not collect', 'we don’t collect', 'nothing leaves your device', 'never repeats',
  'endless', 'infinite', 'improves memory', 'train your brain', 'educational', 'for kids', 'for the whole family',
  'reinvents', 'always fresh', 'coming soon',
  'sin anuncios', 'sin publicidad', '100 % sin conexión', 'no recopila', 'no recopilamos', 'nunca se repite',
  'mejora la memoria', 'entrena tu cerebro', 'para niños', 'para toda la familia', 'próximamente',
  'sans publicité', '100 % hors ligne', 'ne collecte pas', 'ne collectons', 'ne se répète jamais', 'infini',
  'améliore la mémoire', 'entraînez votre cerveau', 'éducatif', 'pour enfants', 'pour toute la famille', 'réinvente',
  'bientôt',
  'senza annunci', 'senza pubblicità', 'non raccoglie', 'non raccogliamo', 'non si ripete mai',
  'migliora la memoria', 'allena il cervello', 'per bambini', 'per tutta la famiglia', 'in arrivo',
];

export const allowedSentences = [
  'If you decline, no ads are shown.',
  'The game works the same way, and no ads are shown.',
  'Existe para iPhone?',
  'Is there an iPhone version?',
  '¿Existe para iPhone?',
  'Existe-t-elle pour iPhone ?',
  'Esiste per iPhone?',
];

const normalize = (text: string) => text.replace(/\s+/g, ' ').toLocaleLowerCase('pt-BR');

export function findForbidden(text: string): string[] {
  const checked = allowedSentences.reduce(
    (rest, sentence) => rest.replaceAll(normalize(sentence), ' '),
    normalize(text),
  );
  return forbiddenPhrases.filter((phrase) =>
    new RegExp(`(?<![\\p{L}\\p{N}])${normalize(phrase)}(?![\\p{L}\\p{N}])`, 'u').test(checked),
  );
}
