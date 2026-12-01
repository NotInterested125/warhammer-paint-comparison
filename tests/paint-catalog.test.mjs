import assert from "node:assert/strict";
import { test } from "node:test";
import paintData from "../data/warhammer.json" with { type: "json" };
import { ciede2000, hexToLab } from "../app/color-distance.mjs";
import {
  defaultPaintId,
  getPaintMatches,
  getPaints,
  isComparablePaint,
} from "../app/paint-catalog.mjs";

test("sRGB swatch conversion preserves neutral black and white", () => {
  assert.deepEqual(hexToLab("#000000"), [0, 0, 0]);
  const white = hexToLab("#FFFFFF");
  [100, 0, 0].forEach((coordinate, index) => {
    assert.ok(Math.abs(white[index] - coordinate) < 0.00001);
  });
});

test("CIEDE2000 agrees with published reference pairs in both orders", () => {
  // Sharma, Wu, and Dalal, Table I. Covers blue, neutral, and hue wrap cases.
  // https://www.hajim.rochester.edu/ece/sites/gsharma/ciede2000/
  const referencePairs = [
    [[50, 2.6772, -79.7751], [50, 0, -82.7485], 2.0425],
    [[50, 0, 0], [50, -1, 2], 2.3669],
    [[50, 2.49, -0.001], [50, -2.49, 0.001], 7.1792],
    [[50, 2.49, -0.001], [50, -2.49, 0.0011], 7.2195],
    [[50, -0.001, 2.49], [50, 0.0011, -2.49], 4.7461],
  ];

  for (const [first, second, expected] of referencePairs) {
    assert.equal(Number(ciede2000(first, second).toFixed(4)), expected);
    assert.equal(Number(ciede2000(second, first).toFixed(4)), expected);
  }
  assert.equal(ciede2000([50, 20, -10], [50, 20, -10]), 0);
});

test("the searchable catalog uses exact Paintdex records and omits discontinued entries", () => {
  const active = paintData.filter((paint) => !paint.discontinued);
  assert.deepEqual(getPaints("traditional"), active.filter((paint) => paint.range !== "Tone Pro"));
  assert.deepEqual(getPaints("tonePro"), active.filter((paint) => paint.range === "Tone Pro"));

  const variants = getPaints("traditional").filter((paint) => paint.name === "Abaddon Black");
  assert.deepEqual(variants.map((paint) => [paint.id, paint.range, paint.hex]), [
    [defaultPaintId, "Base", "#000000"],
    ["citadel-abaddon-black-air", "Air", "#000000"],
  ]);
});

test("real paint lookups rank up to three digital color matches in the opposite range", () => {
  assert.deepEqual(getPaintMatches(defaultPaintId).map((paint) => paint.id), [
    "warhammer-blackstone-void-1",
    "warhammer-carthalos-skin-1",
    "warhammer-kasrkin-green-1",
  ]);
  assert.deepEqual(getPaintMatches("citadel-calgar-blue").map((paint) => paint.id), [
    "warhammer-blue-gorkshroom-2",
    "warhammer-scinari-blue-1",
    "warhammer-shalaxi-violet-3",
  ]);
  assert.deepEqual(getPaintMatches("warhammer-ultramar-blue-2").map((paint) => paint.id), [
    "citadel-night-lords-blue",
    "citadel-macragge-blue-base",
    "citadel-calgar-blue",
  ]);
});

test("specialty products remain searchable with their original range and give no matches", () => {
  const specialties = [
    ["citadel-coelia-greenshade", "Shade", "wash"],
    ["citadel-aethermatic-blue", "Contrast", "contrast"],
    ["citadel-stormshield", "Technical", "technical"],
    ["citadel-ardcoat", "Technical", "varnish"],
    ["citadel-lahmian-medium", "Technical", "medium"],
    ["citadel-abaddon-black-air", "Air", "opaque"],
    ["citadel-astorath-red", "Dry", "opaque"],
    ["citadel-chaos-black-spray", "Spray", "primer"],
    ["citadel-waywatcher-green", "Glaze", "glaze"],
  ];

  for (const [id, range, type] of specialties) {
    const paint = getPaints("traditional").find((record) => record.id === id);
    assert.ok(paint, `${id} is searchable`);
    assert.deepEqual([paint.range, paint.type], [range, type], id);
    assert.equal(isComparablePaint(paint), false, id);
    assert.deepEqual(getPaintMatches(id), [], id);
  }
});

test("metallic Base and Layer paints remain searchable without nonmetallic Tone Pro matches", () => {
  assert.ok(getPaints("tonePro").every((paint) => paint.metallic !== true));

  for (const [id, range] of [["citadel-leadbelcher-base", "Base"], ["citadel-runefang-steel", "Layer"]]) {
    const paint = getPaints("traditional").find((record) => record.id === id);
    assert.ok(paint, `${id} is searchable`);
    assert.deepEqual([paint.range, paint.type, paint.metallic], [range, "opaque", true], id);
    assert.deepEqual(getPaintMatches(id), [], id);
  }
});

test("discontinued and unknown paints return no matches", () => {
  const retiredPaint = paintData.find((paint) => paint.id === "citadel-chaos-black");
  assert.equal(retiredPaint.discontinued, true);
  assert.deepEqual(getPaintMatches(retiredPaint.id), []);
  assert.deepEqual(getPaintMatches("unknown-paint"), []);
});

test("both directions recommend only active opaque paints of the same finish from the opposite range", () => {
  for (const [start, targetRanges] of [["traditional", ["Tone Pro"]], ["tonePro", ["Base", "Layer"]]]) {
    for (const source of getPaints(start)) {
      for (const match of getPaintMatches(source.id)) {
        assert.ok(targetRanges.includes(match.range), `${source.id} → ${match.id}`);
        assert.equal(match.discontinued, false);
        assert.equal(match.type, "opaque");
        assert.equal(match.metallic === true, source.metallic === true);
      }
    }
  }
});
