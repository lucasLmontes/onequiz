import type { Character } from "../types/character";

export function normalizeSearchTerm(value: string) {
  return value.normalize("NFD").replace(/\p{M}/gu, "")
    .toLocaleLowerCase("pt-BR").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

function indexTerm(value: string) {
  const text = normalizeSearchTerm(value);
  return { text, compact: text.replaceAll(" ", ""), words: text.split(" ") };
}

export function createCharacterSearchIndex(characters: readonly Character[]) {
  const seen = new Set<number>();
  return characters.filter(character => {
    if (seen.has(character.id)) return false;
    seen.add(character.id);
    return true;
  }).map(character => ({
    character,
    name: indexTerm(character.nome),
    alternatives: [...(character.alcunhas ?? []), ...(character.aliases ?? [])]
      .filter(value => value.trim()).map(indexTerm),
  }));
}

type Term = ReturnType<typeof indexTerm>;

function wordPrefix(value: Term, query: Term) {
  return value.words.some((_, start) => query.words.every((word, offset) =>
    value.words[start + offset]?.startsWith(word)));
}

function reorderedWords(value: Term, query: Term) {
  const remaining = [...value.words];
  return [...query.words].sort((a, b) => b.length - a.length).every(word => {
    const index = remaining.findIndex(candidate => candidate.startsWith(word));
    if (index < 0) return false;
    remaining.splice(index, 1);
    return true;
  });
}

// Bounded edit distance, including adjacent transpositions, keeps typo matching conservative.
function editDistance(left: string, right: string, limit: number) {
  const a = [...left];
  const b = [...right];
  if (Math.abs(a.length - b.length) > limit) return limit + 1;
  let previous = b.map((_, index) => index + 1);
  previous.unshift(0);
  let beforePrevious = previous;
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(row[j - 1] + 1, previous[j] + 1,
        previous[j - 1] + Number(a[i - 1] !== b[j - 1]));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        row[j] = Math.min(row[j], beforePrevious[j - 2] + 1);
      }
    }
    if (Math.min(...row) > limit) return limit + 1;
    beforePrevious = previous;
    previous = row;
  }
  return previous[b.length];
}

function approximate(value: Term, query: Term) {
  if (query.compact.length < 4) return false;
  const limit = query.compact.length >= 8 ? 2 : 1;
  if (editDistance(query.compact, value.compact, limit) <= limit) return true;
  const remaining = [...value.words];
  let distance = 0;
  for (const word of [...query.words].sort((a, b) => b.length - a.length)) {
    let bestIndex = -1;
    let bestDistance = limit + 1;
    for (const [index, candidate] of remaining.entries()) {
      const cost = editDistance(word, candidate, word.length < 4 ? 0 : limit);
      if (cost < bestDistance && (word.length >= 4 || cost === 0)) {
        bestIndex = index;
        bestDistance = cost;
      }
    }
    distance += bestDistance;
    if (bestIndex < 0 || distance > limit) return false;
    remaining.splice(bestIndex, 1);
  }
  return true;
}

function relevance(entry: ReturnType<typeof createCharacterSearchIndex>[number], query: Term) {
  const { name, alternatives } = entry;
  const fields = [name, ...alternatives];
  if (name.compact === query.compact) return 0;
  if (alternatives.some(value => value.compact === query.compact)) return 1;
  if (name.text.startsWith(query.text) || name.compact.startsWith(query.compact)) return 2;
  if (wordPrefix(name, query)) return 3;
  if (alternatives.some(value => value.text.startsWith(query.text) ||
    value.compact.startsWith(query.compact) || wordPrefix(value, query))) return 4;
  if (fields.some(value => value.text.includes(query.text) || value.compact.includes(query.compact))) return 5;
  if (fields.some(value => reorderedWords(value, query))) return 6;
  if (fields.some(value => approximate(value, query))) return 7;
  return null;
}

export function searchCharacters(index: ReturnType<typeof createCharacterSearchIndex>, search: string) {
  const query = indexTerm(search);
  if (!query.text) return { results: [], total: 0 };
  const matches = [];
  for (const entry of index) {
    const rank = relevance(entry, query);
    if (rank !== null) matches.push({ character: entry.character, rank });
  }
  matches.sort((a, b) => a.rank - b.rank ||
    a.character.nome.localeCompare(b.character.nome, "pt-BR") || a.character.id - b.character.id);
  return { results: matches.slice(0, 10).map(match => match.character), total: matches.length };
}
