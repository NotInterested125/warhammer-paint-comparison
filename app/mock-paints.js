export const paintRanges = {
  traditional: "Traditional",
  tonePro: "Tone Pro",
};

export const defaultPaintId = "imperial-ember";

// These names, swatches, and comparison links are fictional demo data.
const mockPaints = [
  { id: "imperial-ember", name: "Imperial Ember", range: "traditional", hex: "#8B3A29" },
  { id: "ashen-brick", name: "Ashen Brick", range: "traditional", hex: "#793A2A" },
  { id: "bastion-moss", name: "Bastion Moss", range: "traditional", hex: "#55583A" },
  { id: "harbor-slate", name: "Harbor Slate", range: "traditional", hex: "#365A6C" },
  { id: "parchment-bone", name: "Parchment Bone", range: "traditional", hex: "#D5C29D" },
  { id: "dune-ochre", name: "Dune Ochre", range: "traditional", hex: "#AC783E" },
  { id: "void-plum", name: "Void Plum", range: "traditional", hex: "#4F3656" },
  { id: "forge-ember", name: "Forge Ember", range: "tonePro", hex: "#A24C35" },
  { id: "kiln-rust", name: "Kiln Rust", range: "tonePro", hex: "#B35539" },
  { id: "soot-copper", name: "Soot Copper", range: "tonePro", hex: "#57352C" },
  { id: "fen-olive", name: "Fen Olive", range: "tonePro", hex: "#657148" },
  { id: "deep-current", name: "Deep Current", range: "tonePro", hex: "#426B7D" },
  { id: "kiln-ivory", name: "Kiln Ivory", range: "tonePro", hex: "#E1CFA8" },
  { id: "sandstone-glow", name: "Sandstone Glow", range: "tonePro", hex: "#C78C48" },
  { id: "cinder-violet", name: "Cinder Violet", range: "tonePro", hex: "#624879" },
];

// Each pair is a traditional paint ID followed by a Tone Pro paint ID.
const mockMatches = [
  ["imperial-ember", "forge-ember"],
  ["imperial-ember", "kiln-rust"],
  ["imperial-ember", "soot-copper"],
  ["ashen-brick", "forge-ember"],
  ["bastion-moss", "fen-olive"],
  ["harbor-slate", "deep-current"],
  ["parchment-bone", "kiln-ivory"],
  ["dune-ochre", "sandstone-glow"],
];

const paintsById = new Map(mockPaints.map((paint) => [paint.id, paint]));

export function getPaints(range) {
  return mockPaints.filter((paint) => paint.range === range);
}

function swatchDistanceSquared(firstHex, secondHex) {
  let distance = 0;

  for (const channelStart of [1, 3, 5]) {
    const firstChannel = Number.parseInt(firstHex.slice(channelStart, channelStart + 2), 16);
    const secondChannel = Number.parseInt(secondHex.slice(channelStart, channelStart + 2), 16);
    distance += (firstChannel - secondChannel) ** 2;
  }

  return distance;
}

export function getPaintMatches(paintId) {
  const paint = paintsById.get(paintId);
  if (!paint) return [];

  return mockMatches
    .filter((pair) => pair.includes(paintId))
    .map(([traditionalId, toneProId]) => paintsById.get(
      paintId === traditionalId ? toneProId : traditionalId,
    ))
    .sort((first, second) => (
      swatchDistanceSquared(paint.hex, first.hex) - swatchDistanceSquared(paint.hex, second.hex)
    ));
}
