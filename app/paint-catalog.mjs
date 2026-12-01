import paintData from "../data/warhammer.json" with { type: "json" };
import { ciede2000, hexToLab } from "./color-distance.mjs";

export const paintRanges = {
  traditional: "Traditional",
  tonePro: "Tone Pro",
};

export const defaultPaintId = "citadel-abaddon-black";

const hexPattern = /^#[\da-f]{6}$/i;
const comparableRanges = new Set(["Base", "Layer", paintRanges.tonePro]);

export function isComparablePaint(paint) {
  // Air and Dry can also be opaque, so check the product range as well as the type.
  return Boolean(
    paint && !paint.discontinued && hexPattern.test(paint.hex)
      && paint.type === "opaque" && comparableRanges.has(paint.range),
  );
}

const availablePaints = paintData.filter((paint) => !paint.discontinued);
const paintsById = new Map(availablePaints.map((paint) => [paint.id, paint]));
const paintsByRange = new Map([
  ["traditional", availablePaints.filter((paint) => paint.range !== paintRanges.tonePro)],
  ["tonePro", availablePaints.filter((paint) => paint.range === paintRanges.tonePro)],
]);

const comparableByRange = new Map(
  [...paintsByRange].map(([range, paints]) => [
    range,
    paints.filter(isComparablePaint).map((paint) => ({ paint, lab: hexToLab(paint.hex) })),
  ]),
);
const labById = new Map(
  [...comparableByRange.values()].flatMap((colors) => colors.map(({ paint, lab }) => [paint.id, lab])),
);

export function getPaints(range) {
  return paintsByRange.get(range) ?? [];
}

export function getPaintMatches(paintId) {
  const paint = paintsById.get(paintId);
  const sourceLab = labById.get(paintId);
  if (!sourceLab) return [];

  const targetRange = paint.range === paintRanges.tonePro ? "traditional" : "tonePro";
  const isMetallic = paint.metallic === true;

  // Stable sort keeps catalog order for identically scored swatches.
  return comparableByRange.get(targetRange)
    .filter(({ paint: candidate }) => (candidate.metallic === true) === isMetallic)
    .map(({ paint: candidate, lab }) => ({ paint: candidate, distance: ciede2000(sourceLab, lab) }))
    .sort((first, second) => first.distance - second.distance)
    .slice(0, 3)
    .map(({ paint: candidate }) => candidate);
}
