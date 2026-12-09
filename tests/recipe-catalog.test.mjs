import assert from "node:assert/strict";
import { test } from "node:test";
import recipes from "../data/recipes.json" with { type: "json" };
import { searchRecipes } from "../app/recipe-catalog.mjs";

test("an exact faction and color alias ranks first without including other colors", () => {
  const matches = searchRecipes("  BLACK-TEMPLARS, black  ");
  assert.equal(matches[0]?.id, "black-templars-black-armour");
  assert.ok(matches.every((recipe) => recipe.finishedColors.includes("black")));

  const factionResults = searchRecipes("Black Templars");
  assert.ok(factionResults.some((recipe) => recipe.title === "Red Weapon Casing"));
  assert.ok(factionResults.every((recipe) => recipe.faction === "Black Templars"));
});

test("same-title recipes have independent records and can be filtered by faction", () => {
  const blackArmour = searchRecipes("Black Armour").filter((recipe) => recipe.title === "Black Armour");
  assert.ok(blackArmour.some((recipe) => recipe.id === "black-templars-black-armour"));
  assert.ok(blackArmour.some((recipe) => recipe.id === "skaven-stormfiends-black-armour"));

  const skavenRecipes = searchRecipes("Skaven Black Armour");
  assert.deepEqual(skavenRecipes.map((recipe) => recipe.id), ["skaven-stormfiends-black-armour"]);
});

test("model and finished color terms can combine, and prefixes work independently", () => {
  const matches = searchRecipes("Isharann Tidecaster teal");
  assert.deepEqual(matches.map((recipe) => recipe.title), ["Turquoise Cloth"]);
  assert.ok(searchRecipes("Tidecast").some((recipe) => recipe.title === "Pink Crown"));
  assert.ok(searchRecipes("turq").some((recipe) => recipe.title === "Turquoise Cloth"));
});

test("a standalone color search uses the finished color instead of the faction name", () => {
  assert.deepEqual(searchRecipes("BLACK"), recipes.filter((recipe) => recipe.finishedColors.includes("black")));
});

test("blank searches retain catalog order and unmatched phrases return no recipes", () => {
  assert.deepEqual(searchRecipes("  "), recipes);
  assert.deepEqual(searchRecipes("unlisted celestial periwinkle"), []);
});

test("recipe records have unique IDs and use secure Archive source links", () => {
  assert.equal(new Set(recipes.map((recipe) => recipe.id)).size, recipes.length);

  for (const recipe of recipes) {
    const source = new URL(recipe.sourceUrl);
    assert.equal(source.origin, "https://eavy-archive.com");
    assert.ok(recipe.title && recipe.game && recipe.faction);
    assert.ok(recipe.finishedColors.length > 0);
  }
});
