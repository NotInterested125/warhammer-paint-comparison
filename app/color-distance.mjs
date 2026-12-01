const radiansPerDegree = Math.PI / 180;
const labThreshold = 6 / 29;

function linearChannel(hexChannel) {
  const channel = Number.parseInt(hexChannel, 16) / 255;
  return channel <= 0.04045
    ? channel / 12.92
    : ((channel + 0.055) / 1.055) ** 2.4;
}

function labCurve(value) {
  return value > labThreshold ** 3
    ? Math.cbrt(value)
    : value / (3 * labThreshold ** 2) + 4 / 29;
}

export function hexToLab(hex) {
  const red = linearChannel(hex.slice(1, 3));
  const green = linearChannel(hex.slice(3, 5));
  const blue = linearChannel(hex.slice(5, 7));

  // Linear sRGB to XYZ, normalized to the sRGB D65 reference white.
  // https://www.w3.org/TR/css-color-4/#color-conversion-code
  const x = (0.4123907993 * red + 0.3575843394 * green + 0.1804807884 * blue)
    / (0.3127 / 0.329);
  const y = 0.2126390059 * red + 0.7151686788 * green + 0.0721923154 * blue;
  const z = (0.0193308187 * red + 0.1191947798 * green + 0.9505321522 * blue)
    / ((1 - 0.3127 - 0.329) / 0.329);

  const fx = labCurve(x);
  const fy = labCurve(y);
  const fz = labCurve(z);
  return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
}

function chromaFactor(chroma) {
  const power = chroma ** 7;
  return Math.sqrt(power / (power + 25 ** 7));
}

function hueAngle(a, b) {
  if (a === 0 && b === 0) return 0;
  const angle = Math.atan2(b, a) / radiansPerDegree;
  return angle < 0 ? angle + 360 : angle;
}

function hueDifferenceAndMean(firstHue, secondHue, hasNeutralColor) {
  const sum = firstHue + secondHue;
  if (hasNeutralColor) return [0, sum];

  const difference = secondHue - firstHue;
  if (Math.abs(difference) <= 180) return [difference, sum / 2];

  const adjustedDifference = difference > 180 ? difference - 360 : difference + 360;
  const adjustedMean = sum < 360 ? (sum + 360) / 2 : (sum - 360) / 2;
  return [adjustedDifference, adjustedMean];
}

// CIEDE2000 with standard parametric weights of 1. See Sharma, Wu, and Dalal.
// https://www.hajim.rochester.edu/ece/sites/gsharma/ciede2000/
export function ciede2000([firstL, firstA, firstB], [secondL, secondA, secondB]) {
  const meanChroma = (Math.hypot(firstA, firstB) + Math.hypot(secondA, secondB)) / 2;
  const adjustment = 0.5 * (1 - chromaFactor(meanChroma));
  const firstAdjustedA = (1 + adjustment) * firstA;
  const secondAdjustedA = (1 + adjustment) * secondA;
  const firstChroma = Math.hypot(firstAdjustedA, firstB);
  const secondChroma = Math.hypot(secondAdjustedA, secondB);
  const chromaProduct = firstChroma * secondChroma;

  const [hueDelta, meanHue] = hueDifferenceAndMean(
    hueAngle(firstAdjustedA, firstB),
    hueAngle(secondAdjustedA, secondB),
    chromaProduct === 0,
  );
  const deltaLightness = secondL - firstL;
  const deltaChroma = secondChroma - firstChroma;
  const deltaHue = 2 * Math.sqrt(chromaProduct) * Math.sin(hueDelta * radiansPerDegree / 2);

  const meanLightness = (firstL + secondL) / 2;
  const meanAdjustedChroma = (firstChroma + secondChroma) / 2;
  const hueWeight = 1
    - 0.17 * Math.cos((meanHue - 30) * radiansPerDegree)
    + 0.24 * Math.cos(2 * meanHue * radiansPerDegree)
    + 0.32 * Math.cos((3 * meanHue + 6) * radiansPerDegree)
    - 0.20 * Math.cos((4 * meanHue - 63) * radiansPerDegree);

  const lightnessOffsetSquared = (meanLightness - 50) ** 2;
  const lightnessScale = 1 + 0.015 * lightnessOffsetSquared / Math.sqrt(20 + lightnessOffsetSquared);
  const chromaScale = 1 + 0.045 * meanAdjustedChroma;
  const hueScale = 1 + 0.015 * meanAdjustedChroma * hueWeight;
  const hueRotation = 30 * Math.exp(-(((meanHue - 275) / 25) ** 2));
  const rotation = -2 * chromaFactor(meanAdjustedChroma) * Math.sin(2 * hueRotation * radiansPerDegree);

  const lightness = deltaLightness / lightnessScale;
  const chroma = deltaChroma / chromaScale;
  const hue = deltaHue / hueScale;
  return Math.sqrt(lightness ** 2 + chroma ** 2 + hue ** 2 + rotation * chroma * hue);
}
