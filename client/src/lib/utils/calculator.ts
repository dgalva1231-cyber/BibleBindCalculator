// Constants
export const INCH_TO_MM = 25.4;
export const MM_TO_INCH = 1 / INCH_TO_MM;
export const FUDGE_FACTOR_INCH = 0.25; // 1/4" total (1/8" per side)
export const FUDGE_FACTOR_MM = 6.35; // Exact conversion of 1/4" in mm

// Available corner radius tool sizes in mm
export const CORNER_RADIUS_TOOLS = [3, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 22.5, 25, 30, 35, 40, 45];

// Function to find the nearest corner radius tool size
export function findNearestCornerTool(radiusValue: number, isCover = true): number {
  // Sort tools by their distance from the target value
  const sortedByDistance = [...CORNER_RADIUS_TOOLS].map(size => ({
    size,
    distance: Math.abs(size - radiusValue)
  })).sort((a, b) => a.distance - b.distance);
  
  // If the first two have equal distance (exactly between), we're at midpoint between two sizes
  if (sortedByDistance.length >= 2 && 
      Math.abs(sortedByDistance[0].distance - sortedByDistance[1].distance) < 0.001) {
    // Round up for cover, down for liner
    if (isCover) {
      // Return the larger of the two equal-distance options
      return Math.max(sortedByDistance[0].size, sortedByDistance[1].size);
    } else {
      // Return the smaller of the two equal-distance options for liner
      return Math.min(sortedByDistance[0].size, sortedByDistance[1].size);
    }
  }
  
  // Otherwise, return the closest size
  return sortedByDistance[0].size;
}

// Calculate corner radius based on foldover
export function calculateCornerRadius(foldoverMm: number) {
  // Calculate raw radius values using the formulas
  const coverRadiusRaw = foldoverMm * 1.5 + 2.5;
  const linerRadiusRaw = foldoverMm * 1.2 + 1.25;
  
  // Find nearest tool sizes with specific rounding rules:
  // Round up for cover when between two values
  const coverToolSize = findNearestCornerTool(coverRadiusRaw, true); 
  // Round down for liner when between two values
  const linerToolSize = findNearestCornerTool(linerRadiusRaw, false); 
  
  return {
    cover: { value: coverRadiusRaw, tool: `R${coverToolSize}` },
    liner: { value: linerRadiusRaw, tool: `R${linerToolSize}` }
  };
}

// Round to nearest 1/32" for consistent fractional inch calculations
export function roundTo32nd(value: number): number {
  const wholePart = Math.floor(value);
  const decimalPart = value - wholePart;
  const thirtySeconds = Math.round(decimalPart * 32);
  
  // Handle case where rounding pushes to next whole number
  if (thirtySeconds === 32) {
    return wholePart + 1;
  }
  
  return wholePart + (thirtySeconds / 32);
}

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
    // Convert to fraction display for inches - round to nearest 1/32 inch
    const wholePart = Math.floor(value);
    const decimalPart = value - wholePart;
    
    // Round to nearest 1/32 inch at display time only
    const thirtySeconds = Math.round(decimalPart * 32);
    
    // Log for debugging fraction rounding
    console.log(`Decimal: ${decimalPart}, Using: ${thirtySeconds}/32 (${Math.floor(thirtySeconds/2)}/16)`);
    
    if (thirtySeconds === 0) {
      return `${wholePart}"`;
    } else if (thirtySeconds === 32) {
      return `${wholePart + 1}"`;
    } else {
      // Simplify the fraction if possible
      const gcd = (a: number, b: number): number => b ? gcd(b, a % b) : a;
      const divisor = gcd(thirtySeconds, 32);
      const numerator = thirtySeconds / divisor;
      const denominator = 32 / divisor;
      
      if (wholePart === 0) {
        return `${numerator}/${denominator}"`;
      } else {
        return `${wholePart} ${numerator}/${denominator}"`;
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
  try {
    // Get the basic measurements with default values to prevent null/undefined
    const { 
      bibleWidth = 0, 
      textBlockHeight = 0, 
      spineThickness = 0 
    } = state.measurements || {};
    
    const { 
      yappPercentage = 25, 
      foldoverPercentage = 50, 
      useFixedYapp = false,
      fixedYappValue = 0,
      useFixedFoldover = false,
      fixedFoldoverValue = 0,
      hingeAllowance = false, 
      hingeAllowanceValue = 0, 
      fudgeFactor = false, 
      numberOfRibs = 0 
    } = state.settings || {};
    
    const units = state.units || 'inches';
    
    // 1. Calculate yapp
    let yapp;
    if (useFixedYapp) {
      // Use the fixed yapp value (already in current units)
      yapp = fixedYappValue || 0;
    } else {
      // Calculate yapp based on percentage (formula 1)
      // Ensure yapp is not larger than spine thickness and prevent division by zero
      const maxYappFromWidth = spineThickness ? (bibleWidth / 2) / spineThickness * 100 : 100;
      const yappPercentageCapped = Math.min(yappPercentage, 100, maxYappFromWidth);
      
      // Calculate yapp using percentage (formula 1)
      const rawYapp = spineThickness * (yappPercentageCapped / 100);
      console.log(`EXACT CALCULATION CHECK - spine: ${spineThickness}, yapp%: ${yappPercentageCapped}, raw result: ${rawYapp}`);
      
      // Round yapp to nearest 1/32" if using inches
      if (units === 'inches') {
        yapp = roundTo32nd(rawYapp);
        console.log(`Yapp rounded to nearest 1/32": ${yapp} (from ${rawYapp})`);
      } else {
        yapp = rawYapp;
      }
    }
    
    // 2. Calculate foldover
    let foldover;
    if (useFixedFoldover) {
      // Use the fixed foldover value (already in current units)
      foldover = fixedFoldoverValue || 0;
    } else {
      // Calculate based on yapp and percentage (formula 2)
      const rawFoldover = yapp * (foldoverPercentage / 100);
      console.log(`EXACT CALCULATION CHECK - yapp: ${yapp}, percentage: ${foldoverPercentage}, result: ${rawFoldover}`);
      
      // Round foldover to nearest 1/32" if using inches
      if (units === 'inches') {
        foldover = roundTo32nd(rawFoldover);
        console.log(`Foldover rounded to nearest 1/32": ${foldover} (from ${rawFoldover})`);
      } else {
        foldover = rawFoldover;
      }
    }
    
    // 3. Calculate cover dimensions (formula 3)
    // Start with basic dimensions
    // Calculate with highest precision before any rounding
    const totalOverhang = 2 * (yapp + foldover);
    console.log(`Cover calculation - width: ${bibleWidth} + (2 × (${yapp} + ${foldover})) = ${bibleWidth} + ${totalOverhang} = ${bibleWidth + totalOverhang}`);
    let coverWidth = bibleWidth + totalOverhang;
    let coverHeight = textBlockHeight + totalOverhang;
    
    // Apply hinge allowance if enabled (adds the selected amount to the width)
    if (hingeAllowance) {
      // Use the hingeAllowanceValue (which is the total amount)
      // For millimeters, the value is already stored as the exact mm value
      coverWidth += (hingeAllowanceValue || 0);
    }
    
    // Apply fudge factor if enabled (adds 1/4" total - 1/8" to each side)
    if (fudgeFactor) {
      if (units === 'inches') {
        coverWidth += FUDGE_FACTOR_INCH;
        coverHeight += FUDGE_FACTOR_INCH;
      } else {
        coverWidth += FUDGE_FACTOR_MM; // Exact mm value
        coverHeight += FUDGE_FACTOR_MM; // Exact mm value
      }
    }
    
    // 4. Calculate liner dimensions (formula 4)
    // For inches, we want liner width to be exactly bibleWidth + 2*yapp
    // This ensures the liner width fraction is 26/32 (from 2 × 13/32) instead of 27/32
    let linerWidth, linerHeight;
    
    if (units === 'inches') {
      // Direct calculation to avoid fraction discrepancy
      linerWidth = bibleWidth + (2 * yapp);
      linerHeight = textBlockHeight + (2 * yapp);
      
      // Add hinge allowance to liner width too
      if (hingeAllowance) {
        linerWidth += (hingeAllowanceValue || 0);
        console.log(`Adding hinge allowance (${hingeAllowanceValue}) to liner width: ${linerWidth}`);
      }
      
      // Add fudge factor if enabled
      if (fudgeFactor) {
        linerWidth += FUDGE_FACTOR_INCH;
        linerHeight += FUDGE_FACTOR_INCH;
        console.log(`Adding fudge factor (${FUDGE_FACTOR_INCH}) to liner dimensions: width=${linerWidth}, height=${linerHeight}`);
      }
      
      console.log(`Using direct liner calculation: bibleWidth (${bibleWidth}) + 2 × yapp (${2 * yapp})${hingeAllowance ? ' + hinge allowance' : ''}${fudgeFactor ? ' + fudge factor' : ''} = ${linerWidth}`);
    } else {
      // For mm, we use the direct calculation method too for consistency
      linerWidth = bibleWidth + (2 * yapp);
      linerHeight = textBlockHeight + (2 * yapp);
      
      // Add hinge allowance to liner width
      if (hingeAllowance) {
        // For millimeters, the value is already stored as the exact mm value
        linerWidth += (hingeAllowanceValue || 0);
      }
      
      // Add fudge factor if enabled
      if (fudgeFactor) {
        linerWidth += FUDGE_FACTOR_MM;
        linerHeight += FUDGE_FACTOR_MM;
      }
    }
    
    // 6. Calculate rib (hub) spacing on spine
    let hubStart = 0;
    let hubInterval = 0;
    
    if (numberOfRibs > 0) {
      // Define top and bottom margins (1/4" total - 1/8" on each end)
      const topBottomMargin = units === 'inches' ? FUDGE_FACTOR_INCH/2 : FUDGE_FACTOR_MM/2;
      const startMargin = topBottomMargin; // 1/8" from top
      
      // Calculate usable spine height (formula 6)
      const usableSpineHeight = textBlockHeight - (topBottomMargin * 2);
      
      // Calculate spacing between ribs
      // Formula: usableSpineHeight / (numberOfRibs - 1)
      // If only 1 rib, place it in the center
      if (numberOfRibs === 1) {
        hubInterval = 0;
        hubStart = textBlockHeight / 2;
      } else {
        hubInterval = usableSpineHeight / (parseInt(numberOfRibs.toString()) - 1);
        // Start position is the top margin
        hubStart = startMargin;
      }
    }
    
    // Calculate corner radius based on foldover
    // First convert foldover to mm if in inches
    const foldoverInMm = units === 'inches' ? foldover * INCH_TO_MM : foldover;
    const cornerRadius = calculateCornerRadius(foldoverInMm);

    // 7. Calculate alignment values for both cover and liner
    // Cover alignment
    let coverCenterLine = 0, coverSpineStart = 0, coverSpineEnd = 0;
    if (coverWidth && coverWidth > 0) {
      coverCenterLine = coverWidth / 2;
      coverSpineStart = coverCenterLine - (spineThickness / 2);
      coverSpineEnd = coverCenterLine + (spineThickness / 2);
    }
    
    // Liner alignment
    let linerCenterLine = 0, linerSpineStart = 0, linerSpineEnd = 0;
    if (linerWidth && linerWidth > 0) {
      linerCenterLine = linerWidth / 2;
      linerSpineStart = linerCenterLine - (spineThickness / 2);
      linerSpineEnd = linerCenterLine + (spineThickness / 2);
    }

    // Ensure all values are numbers and not null/undefined
    return {
      yapp: yapp || 0,
      foldover: foldover || 0,
      cover: { 
        width: coverWidth || 0, 
        height: coverHeight || 0 
      },
      liner: { 
        width: linerWidth || 0, 
        height: linerHeight || 0 
      },
      hubSpacing: { 
        start: hubStart || 0, 
        interval: hubInterval || 0 
      },
      cornerRadius: cornerRadius || {
        cover: { value: 0, tool: "R3" },
        liner: { value: 0, tool: "R3" }
      },
      alignment: {
        cover: {
          centerLine: coverCenterLine || 0,
          spineStart: coverSpineStart || 0, 
          spineEnd: coverSpineEnd || 0
        },
        liner: {
          centerLine: linerCenterLine || 0,
          spineStart: linerSpineStart || 0,
          spineEnd: linerSpineEnd || 0
        }
      }
    };
  } catch (error) {
    console.error("Error calculating values:", error);
    // Return default values if any calculations fail
    return {
      yapp: 0,
      foldover: 0,
      cover: { width: 0, height: 0 },
      liner: { width: 0, height: 0 },
      hubSpacing: { start: 0, interval: 0 },
      cornerRadius: {
        cover: { value: 0, tool: "R3" },
        liner: { value: 0, tool: "R3" }
      },
      alignment: {
        cover: { centerLine: 0, spineStart: 0, spineEnd: 0 },
        liner: { centerLine: 0, spineStart: 0, spineEnd: 0 }
      }
    };
  }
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

// Format calculated values for export/download
export function formatExportData(state: any): string {
  const { measurements, settings, calculated, units } = state;
  const dateFormatted = new Date().toLocaleDateString();
  
  // Format data in a visually appealing way
  return `
╔═════════════════════════════════════════════════╗
║           LEATHER BIND PRO - BIBLE SPECS        ║
║           Generated on: ${dateFormatted}             ║
╚═════════════════════════════════════════════════╝

█▓▒░ BIBLE MEASUREMENTS ░▒▓█
• Bible Width: ${formatValue(measurements.bibleWidth, units)}
• Text Block Height: ${formatValue(measurements.textBlockHeight, units)}
• Spine Thickness: ${formatValue(measurements.spineThickness, units)}

█▓▒░ SETTINGS ░▒▓█
• Yapp: ${settings.useFixedYapp 
  ? `Fixed at ${formatValue(settings.fixedYappValue, units)}` 
  : `${settings.yappPercentage}% of spine (${formatValue(calculated.yapp, units)})`}
• Foldover: ${settings.useFixedFoldover 
  ? `Fixed at ${formatValue(settings.fixedFoldoverValue, units)}` 
  : `${settings.foldoverPercentage}% of yapp (${formatValue(calculated.foldover, units)})`}
• Hinge Allowance: ${settings.hingeAllowance 
  ? formatValue(settings.hingeAllowanceValue, units) 
  : 'None'}
• Fudge Factor: ${settings.fudgeFactor 
  ? units === 'inches' ? '1/4" (1/8" per side)' : '6.35mm (3.175mm per side)' 
  : 'None'}
• Number of Ribs: ${settings.numberOfRibs}

█▓▒░ CALCULATED DIMENSIONS ░▒▓█
• Cover Width: ${formatValue(calculated.cover.width, units)}
• Cover Height: ${formatValue(calculated.cover.height, units)}
• Liner Width: ${formatValue(calculated.liner.width, units)}
• Liner Height: ${formatValue(calculated.liner.height, units)}

█▓▒░ CORNER SOCKET RADIUS ░▒▓█
• Cover Corner Tool: ${calculated.cornerRadius.cover.tool} (${calculated.cornerRadius.cover.value.toFixed(1)}mm)
• Liner Corner Tool: ${calculated.cornerRadius.liner.tool} (${calculated.cornerRadius.liner.value.toFixed(1)}mm)

█▓▒░ RAISED HUB SPACING ░▒▓█
• Starting Position: ${formatValue(calculated.hubSpacing.start, units)}
• Interval Between Ribs: ${formatValue(calculated.hubSpacing.interval, units)}

█▓▒░ COVER ALIGNMENT GUIDE ░▒▓█
• Center Line: ${formatValue(calculated.alignment.cover.centerLine, units)}
• Spine Starts At: ${formatValue(calculated.alignment.cover.spineStart, units)}
• Spine Ends At: ${formatValue(calculated.alignment.cover.spineEnd, units)}

█▓▒░ LINER ALIGNMENT GUIDE ░▒▓█
• Center Line: ${formatValue(calculated.alignment.liner.centerLine, units)}
• Spine Starts At: ${formatValue(calculated.alignment.liner.spineStart, units)}
• Spine Ends At: ${formatValue(calculated.alignment.liner.spineEnd, units)}

───────────────────────────────────────────────────
Created with LeatherBind Pro
Bible Rebinding Calculator
───────────────────────────────────────────────────
`;
}
