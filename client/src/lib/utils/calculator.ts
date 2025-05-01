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

// Format display values - only rounds at final display, preserves full precision for calculations
export function formatValue(value: number, units: string, useForCalculation = false): string {
  // For calculation, always return the full precision value
  if (useForCalculation) {
    return value.toString();
  }
  
  if (units === 'inches') {
    // Convert to fraction display for inches
    const wholePart = Math.floor(value);
    const decimalPart = value - wholePart;
    
    // Define common denominators in order of preference (smaller is better)
    // We want to use 1/2, 1/4, 1/8, 1/16 whenever possible before going to 1/32
    const commonDenominators = [2, 4, 8, 16, 32];
    
    // Find the best denominator to use
    let bestNumerator = 0;
    let bestDenominator = 32; // Default to 1/32 precision
    let smallestError = Infinity;
    
    for (const denominator of commonDenominators) {
      const exactNumerator = decimalPart * denominator;
      const roundedNumerator = Math.round(exactNumerator);
      const error = Math.abs(roundedNumerator / denominator - decimalPart);
      
      // We want the smallest error with the smallest denominator
      // If the error is the same, prefer the smaller denominator
      if (error < smallestError || (error === smallestError && denominator < bestDenominator)) {
        smallestError = error;
        bestNumerator = roundedNumerator;
        bestDenominator = denominator;
      }
      
      // If perfect match found, no need to check larger denominators
      if (error === 0) break;
    }
    
    // Special case: If using 32nds and we can simplify to a smaller denominator, do so
    if (bestDenominator === 32 && bestNumerator % 2 === 0) {
      const gcd = (a: number, b: number): number => b ? gcd(b, a % b) : a;
      const divisor = gcd(bestNumerator, bestDenominator);
      bestNumerator = bestNumerator / divisor;
      bestDenominator = bestDenominator / divisor;
    }
    
    // Handle special cases
    if (bestNumerator === 0) {
      return `${wholePart}"`;
    } else if (bestNumerator === bestDenominator) {
      return `${wholePart + 1}"`;
    } else {
      if (wholePart === 0) {
        return `${bestNumerator}/${bestDenominator}"`;
      } else {
        return `${wholePart} ${bestNumerator}/${bestDenominator}"`;
      }
    }
  } else {
    // For millimeters, display with one decimal place precision
    // Round only at the final display step
    return `${value.toFixed(1)}mm`;
  }
}

// Calculate all values
export function calculateValues(state: any) {
  // Get the basic measurements
  const { bibleWidth, textBlockHeight, spineThickness } = state.measurements;
  const { 
    yappPercentage, 
    foldoverPercentage, 
    useFixedFoldover,
    fixedFoldoverValue,
    hingeAllowance, 
    hingeAllowanceValue, 
    fudgeFactor, 
    numberOfRibs 
  } = state.settings;
  const { units } = state;
  
  // 1. Calculate yapp
  let yapp;
  if (state.settings.useFixedYapp) {
    // Use the fixed yapp value (already in current units)
    yapp = state.settings.fixedYappValue;
  } else {
    // Calculate yapp based on percentage (formula 1)
    // Ensure yapp is not larger than spine thickness
    const maxYappFromWidth = (bibleWidth / 2) / spineThickness * 100;
    const yappPercentageCapped = Math.min(yappPercentage, 100, maxYappFromWidth);
    
    // Calculate yapp using percentage (formula 1)
    yapp = (spineThickness * (yappPercentageCapped / 100));
  }
  
  // 2. Calculate foldover
  let foldover;
  if (useFixedFoldover) {
    // Use the fixed foldover value (already in current units)
    foldover = fixedFoldoverValue;
  } else {
    // Calculate based on yapp and percentage (formula 2)
    foldover = yapp * (foldoverPercentage / 100);
  }
  
  // 3. Calculate cover dimensions (formula 3)
  // Start with basic dimensions
  let coverWidth = bibleWidth + (2 * (yapp + foldover));
  let coverHeight = textBlockHeight + (2 * (yapp + foldover));
  
  // Apply hinge allowance if enabled (adds 1/4" total - 1/8" to each side)
  if (hingeAllowance) {
    // Use the hingeAllowanceValue (which is the total amount)
    if (units === 'inches') {
      coverWidth += hingeAllowanceValue;
    } else {
      coverWidth += hingeAllowanceValue * INCH_TO_MM;
    }
  }
  
  // Apply fudge factor if enabled (adds 1/4" total - 1/8" to each side)
  if (fudgeFactor) {
    if (units === 'inches') {
      coverWidth += 0.25; // 1/4 inch total
      coverHeight += 0.25; // 1/4 inch total
    } else {
      coverWidth += 0.25 * INCH_TO_MM; // Convert to mm
      coverHeight += 0.25 * INCH_TO_MM; // Convert to mm
    }
  }
  
  // 4. Calculate liner dimensions (formula 4)
  const linerWidth = coverWidth - (2 * foldover);
  const linerHeight = coverHeight - (2 * foldover);
  
  // 6. Calculate rib (hub) spacing on spine
  let hubStart = 0;
  let hubInterval = 0;
  
  if (numberOfRibs > 0) {
    // Define top and bottom margins (1/4" each or 0.25" total)
    const topBottomMargin = units === 'inches' ? 0.25 : 0.25 * INCH_TO_MM;
    
    // Calculate usable spine height (formula 6)
    const usableSpineHeight = textBlockHeight - topBottomMargin;
    
    // Calculate spacing between ribs
    // Formula: usableSpineHeight / (numberOfRibs - 1)
    // If only 1 rib, place it in the center
    if (numberOfRibs === 1) {
      hubInterval = 0;
      hubStart = textBlockHeight / 2;
    } else {
      hubInterval = usableSpineHeight / (parseInt(numberOfRibs.toString()) - 1);
      // Start position is the top margin
      hubStart = units === 'inches' ? 0.125 : 0.125 * INCH_TO_MM; // 1/8" from top
    }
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
