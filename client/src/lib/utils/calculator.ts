// Constants
export const INCH_TO_MM = 25.4;
export const MM_TO_INCH = 1 / INCH_TO_MM;
export const FUDGE_FACTOR = 0.125; // 1/8" per side (1/4" total)

// Parse fractional inch input
export function parseFractionalInch(input: string): number {
  // Handle empty input
  if (!input.trim()) return 0;
  
  // Try to parse as a simple decimal number first
  const simpleNumber = parseFloat(input);
  if (!isNaN(simpleNumber) && input.indexOf('/') === -1) {
    return simpleNumber;
  }

  try {
    // Match different parts: whole number, numerator, and denominator
    const mixedFractionRegex = /^(\d+)?\s*(\d+)\s*\/\s*(\d+)$/;
    const simpleFractionRegex = /^(\d+)\s*\/\s*(\d+)$/;

    if (mixedFractionRegex.test(input)) {
      // Mixed fraction: "whole numerator/denominator"
      const match = input.match(mixedFractionRegex);
      if (match) {
        const whole = parseInt(match[1] || '0');
        const numerator = parseInt(match[2]);
        const denominator = parseInt(match[3]);
        
        if (denominator === 0) return 0; // Avoid division by zero
        return whole + (numerator / denominator);
      }
    } else if (simpleFractionRegex.test(input)) {
      // Simple fraction: "numerator/denominator"
      const match = input.match(simpleFractionRegex);
      if (match) {
        const numerator = parseInt(match[1]);
        const denominator = parseInt(match[2]);
        
        if (denominator === 0) return 0; // Avoid division by zero
        return numerator / denominator;
      }
    }
    
    // If no pattern matches, try to parse it as a float
    return parseFloat(input) || 0;
  } catch (error) {
    return 0;
  }
}

// Format display values
export function formatValue(value: number, units: string, useForCalculation = false): string {
  if (units === 'inches') {
    // For calculation or display
    if (useForCalculation) {
      return value.toString();
    }
    
    // Convert to fraction display for inches
    const wholePart = Math.floor(value);
    const decimalPart = value - wholePart;
    
    // Round to nearest 1/32 inch
    const thirtySeconds = Math.round(decimalPart * 32);
    
    if (thirtySeconds === 0) {
      return `${wholePart} in`;
    } else if (thirtySeconds === 32) {
      return `${wholePart + 1} in`;
    } else {
      // Simplify the fraction if possible
      const gcd = (a: number, b: number): number => b ? gcd(b, a % b) : a;
      const divisor = gcd(thirtySeconds, 32);
      const numerator = thirtySeconds / divisor;
      const denominator = 32 / divisor;
      
      if (wholePart === 0) {
        return `${numerator}/${denominator} in`;
      } else {
        return `${wholePart} ${numerator}/${denominator} in`;
      }
    }
  } else {
    // For millimeters, we don't need to convert the value if it's already in mm
    // Just make sure to not double-convert
    return useForCalculation ? value.toString() : `${Math.round(value)} mm`;
  }
}

// Calculate all values
export function calculateValues(state: any) {
  // Get the basic measurements
  const { bibleWidth, textBlockHeight, spineThickness } = state.measurements;
  const { yappPercentage, foldoverPercentage, hingeAllowance, hingeAllowanceValue, fudgeFactor, numberOfRibs } = state.settings;
  const { units } = state;
  
  // Calculate yapp (based on spine thickness and percentage)
  // Ensure yapp is not larger than spine thickness
  const maxYappFromWidth = (bibleWidth / 2) / spineThickness * 100;
  const yappPercentageCapped = Math.min(yappPercentage, 100, maxYappFromWidth);
  
  // Calculate yapp using percentage - this calculation is unit-independent
  // since it's a ratio of the spine thickness
  const yapp = (spineThickness * (yappPercentageCapped / 100));
  
  // Calculate foldover (based on yapp and percentage)
  const foldover = yapp * (foldoverPercentage / 100);
  
  // Use specified hinge allowance value if enabled - convert to current units if necessary
  let hingeAllowanceTotal = 0;
  if (hingeAllowance) {
    hingeAllowanceTotal = units === 'inches' ? 
      hingeAllowanceValue : 
      hingeAllowanceValue * INCH_TO_MM;
  }
  
  // Calculate fudge factor if checked (1/8" on each side for 1/4" total)
  const fudgeFactorValue = fudgeFactor ? 
    (units === 'inches' ? FUDGE_FACTOR * 2 : FUDGE_FACTOR * 2 * INCH_TO_MM) : 0;
  
  // Calculate cover dimensions
  // Need to adjust dimensions based on binding standards
  // Cover width and height are 5/16" (0.3125) under
  const coverWidthAdjustment = units === 'inches' ? 0.3125 : 0.3125 * INCH_TO_MM; // Add 5/16"
  const coverHeightAdjustment = units === 'inches' ? 0.3125 : 0.3125 * INCH_TO_MM; // Add 5/16"
  
  const coverWidth = bibleWidth + (2 * (yapp + foldover)) + hingeAllowanceTotal + fudgeFactorValue + coverWidthAdjustment;
  const coverHeight = textBlockHeight + (2 * (yapp + foldover)) + fudgeFactorValue + coverHeightAdjustment;
  
  // Calculate liner dimensions
  // Liner width is 1/16" (0.0625) short and height is 1/32" (0.03125) short
  const linerWidthAdjustment = units === 'inches' ? 0.0625 : 0.0625 * INCH_TO_MM; // Add 1/16"
  const linerHeightAdjustment = units === 'inches' ? 0.03125 : 0.03125 * INCH_TO_MM; // Add 1/32"
  
  const linerWidth = coverWidth - (2 * foldover) + linerWidthAdjustment;
  const linerHeight = coverHeight - (2 * foldover) + linerHeightAdjustment;
  
  // Calculate hub spacing if ribs > 0
  let hubStart = 0;
  let hubInterval = 0;
  
  if (numberOfRibs > 0) {
    // For hub spacing, we use the spine height which is the same as text block height
    const spineHeight = textBlockHeight;
    
    // We divide the spine height into numberOfRibs + 1 sections
    hubInterval = spineHeight / (parseInt(numberOfRibs.toString()) + 1);
    
    // The start position is the same as the interval
    hubStart = hubInterval;
  }
  
  return {
    yapp,
    foldover,
    cover: { width: coverWidth, height: coverHeight },
    liner: { width: linerWidth, height: linerHeight },
    hubSpacing: { start: hubStart, interval: hubInterval }
  };
}

// Convert values between units
export function convertValue(value: number, fromUnit: string, toUnit: string): number {
  if (fromUnit === toUnit) return value;
  
  if (fromUnit === 'inches' && toUnit === 'millimeters') {
    return value * INCH_TO_MM;
  } else {
    return value * MM_TO_INCH;
  }
}
