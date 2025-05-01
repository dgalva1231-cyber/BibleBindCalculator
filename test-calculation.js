// Import our rounding function (mimicking app behavior)
function roundTo32nd(value) {
  const wholePart = Math.floor(value);
  const decimalPart = value - wholePart;
  const thirtySeconds = Math.round(decimalPart * 32);
  
  if (thirtySeconds === 32) {
    return wholePart + 1;
  }
  
  return wholePart + (thirtySeconds / 32);
}

// Convert to fraction display for debugging
function toFraction(value) {
  const wholePart = Math.floor(value);
  const decimalPart = value - wholePart;
  const thirtySeconds = Math.round(decimalPart * 32);
  
  if (thirtySeconds === 0) {
    return `${wholePart}"`;
  } else if (thirtySeconds === 32) {
    return `${wholePart + 1}"`;
  } else {
    // Simplify the fraction if possible
    const gcd = (a, b) => b ? gcd(b, a % b) : a;
    const divisor = gcd(thirtySeconds, 32);
    const numerator = thirtySeconds / divisor;
    const denominator = 32 / divisor;
    
    return `${wholePart} ${numerator}/${denominator}"`;
  }
}

// When Bible width = 1", spine = 1", yapp = 0.42 (42%), foldover = 0.2646 (63% of yapp)
const bibleWidth = 1;
const spineThickness = 1;
const yappPercentage = 42; 
const foldoverPercentage = 63;

// Calculate with exact values first
console.log('ORIGINAL CALCULATION (without rounding):');
const rawYapp = spineThickness * (yappPercentage / 100);
console.log(`Raw yapp: ${rawYapp.toFixed(4)} = ${toFraction(rawYapp)}`);

const rawFoldover = rawYapp * (foldoverPercentage / 100);
console.log(`Raw foldover: ${rawFoldover.toFixed(4)} = ${toFraction(rawFoldover)}`);

const rawCoverWidth = bibleWidth + 2 * (rawYapp + rawFoldover);
console.log(`Raw cover width: ${rawCoverWidth.toFixed(4)} = ${toFraction(rawCoverWidth)}`);

const rawLinerWidth = rawCoverWidth - 2 * rawFoldover;  
console.log(`Raw liner width: ${rawLinerWidth.toFixed(4)} = ${toFraction(rawLinerWidth)}`);

console.log('\nWITH ROUNDING (new approach):');
// Round yapp to 32nd
const roundedYapp = roundTo32nd(rawYapp);
console.log(`Yapp rounded to 1/32": ${roundedYapp.toFixed(4)} = ${toFraction(roundedYapp)}`);

// Round foldover to 32nd based on rounded yapp
const roundedFoldover = roundTo32nd(roundedYapp * (foldoverPercentage / 100));
console.log(`Foldover rounded to 1/32": ${roundedFoldover.toFixed(4)} = ${toFraction(roundedFoldover)}`);

// Calculate cover width with rounded values
const roundedCoverWidth = bibleWidth + 2 * (roundedYapp + roundedFoldover);
console.log(`Cover width with rounded values: ${roundedCoverWidth.toFixed(4)} = ${toFraction(roundedCoverWidth)}`);

// Calculate liner width with rounded values
const roundedLinerWidth = roundedCoverWidth - 2 * roundedFoldover;
console.log(`Liner width with rounded values: ${roundedLinerWidth.toFixed(4)} = ${toFraction(roundedLinerWidth)}`);

// Calculate expected value (Bible width + 2 * yapp)
const expectedLinerWidth = bibleWidth + 2 * roundedYapp;
console.log(`Expected liner width (Bible width + 2 × yapp): ${expectedLinerWidth.toFixed(4)} = ${toFraction(expectedLinerWidth)}`);

// Check if it matches expected value
console.log(`Do the liner width calculations match? ${Math.abs(roundedLinerWidth - expectedLinerWidth) < 0.0001 ? 'YES' : 'NO'}`);

// Show decimal parts for verification
const linerDecimalPart = roundedLinerWidth - Math.floor(roundedLinerWidth);
const linerFraction = Math.round(linerDecimalPart * 32);
console.log(`Rounded liner decimal part (${linerDecimalPart.toFixed(4)}) converts to ${linerFraction}/32`);

const yappDecimalPart = (2 * roundedYapp) - Math.floor(2 * roundedYapp);
const yappFraction = Math.round(yappDecimalPart * 32);
console.log(`2 × yapp decimal part (${yappDecimalPart.toFixed(4)}) converts to ${yappFraction}/32`);
