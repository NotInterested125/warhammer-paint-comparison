import recipes from "../data/recipes.json" with { type: "json" };

function normalize(text) {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

const searchIndex = recipes.map((recipe) => ({
  recipe,
  title: normalize(recipe.title),
  aliases: recipe.aliases.map(normalize),
  colors: recipe.finishedColors.map(normalize),
  metadata: normalize([
    recipe.title,
    recipe.game,
    recipe.faction,
    recipe.model,
    ...recipe.finishedColors,
  ].join(" ")),
}));

const finishedColorTerms = new Set(searchIndex.flatMap((entry) => entry.colors));

function matchesWords(queryWords, text) {
  const remainingWords = text.split(" ");

  // One occurrence of "black" cannot satisfy both words in "Black Templars Black".
  return queryWords.every((queryWord) => {
    const index = remainingWords.findIndex((word) => word.startsWith(queryWord));
    if (index === -1) return false;

    remainingWords.splice(index, 1);
    return true;
  });
}

function matchRank(entry, query, queryWords) {
  if (entry.aliases.includes(query)) return 2;
  if (entry.title === query) return 1;

  const matches = [entry.metadata, ...entry.aliases].some((text) => matchesWords(queryWords, text));
  return matches ? 0 : -1;
}

export function searchRecipes(query = "") {
  const normalized = normalize(query);
  if (!normalized) return [...recipes];

  if (finishedColorTerms.has(normalized)) {
    return searchIndex.filter((entry) => entry.colors.includes(normalized)).map((entry) => entry.recipe);
  }

  // Match the most specific prefixes before shorter prefixes such as "bl".
  const queryWords = normalized.split(" ").sort((first, second) => second.length - first.length);

  return searchIndex
    .map((entry) => ({ recipe: entry.recipe, rank: matchRank(entry, normalized, queryWords) }))
    .filter(({ rank }) => rank >= 0)
    .sort((first, second) => second.rank - first.rank)
    .map(({ recipe }) => recipe);
}
