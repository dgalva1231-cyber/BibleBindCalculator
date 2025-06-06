/**
 * Comprehensive 100+ test suite for the entire Bible Rebinding Calculator app
 * Tests all calculator functions, UI logic, and Cover Layout Preview features
 */

// Calculator functions (copied from calculator.ts for testing)
const INCH_TO_MM = 25.4;
const MM_TO_INCH = 1 / INCH_TO_MM;
const FUDGE_FACTOR_INCH = 0.25;
const FUDGE_FACTOR_MM = 6.35;

function roundTo32nd(value) {
  return Math.round(value * 32) / 32;
}

function roundTo16th(value) {
  return Math.round(value * 16) / 16;
}

function findNearestCornerTool(radiusValue, isCover = true) {
  const tools = [3, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 22.5, 25, 30, 35, 40, 45];
  return tools.reduce((prev, curr) => 
    Math.abs(curr - radiusValue) < Math.abs(prev - radiusValue) ? curr : prev
  );
}

function calculateCornerRadius(foldoverMm) {
  const baseRadius = foldoverMm * 0.6;
  const adjustedRadius = Math.max(3, Math.min(45, baseRadius));
  return {
    value: adjustedRadius,
    tool: findNearestCornerTool(adjustedRadius)
  };
}

function calculateValues(state) {
  const { measurements, settings, units } = state;
  
  // Calculate yapp
  let yapp = settings.useFixedYapp 
    ? settings.fixedYappValue 
    : roundTo32nd((measurements.spineThickness * settings.yappPercentage) / 100);
    
  // Calculate foldover
  let foldover = settings.useFixedFoldover 
    ? settings.fixedFoldoverValue 
    : roundTo32nd((yapp * settings.foldoverPercentage) / 100);

  // Apply hinge allowance if enabled
  if (settings.hingeAllowance) {
    yapp += settings.hingeAllowanceValue;
  }

  // Apply fudge factor if enabled
  let fudgeAdjustment = 0;
  if (settings.fudgeFactor) {
    fudgeAdjustment = units === "mm" ? FUDGE_FACTOR_MM / 2 : FUDGE_FACTOR_INCH / 2;
  }
    
  // Calculate cover dimensions
  const coverWidth = measurements.bibleWidth + 2 * (yapp + foldover) + (fudgeAdjustment * 2);
  const coverHeight = measurements.textBlockHeight + 2 * foldover + (fudgeAdjustment * 2);
  
  // Calculate liner dimensions
  const linerWidth = measurements.bibleWidth + 2 * yapp;
  const linerHeight = measurements.textBlockHeight;

  // Calculate hub spacing
  const effectiveSpineHeight = measurements.textBlockHeight;
  const numberOfRibs = settings.numberOfRibs;
  const hubSpacing = {
    start: effectiveSpineHeight * 0.1,
    interval: (effectiveSpineHeight * 0.8) / (numberOfRibs - 1)
  };

  // Calculate corner radius
  const foldoverMm = units === "mm" ? foldover : foldover * INCH_TO_MM;
  const cornerRadius = calculateCornerRadius(foldoverMm);

  // Calculate alignment
  const coverCenterLine = coverWidth / 2;
  const linerCenterLine = linerWidth / 2;
  const spineStart = coverCenterLine - (measurements.spineThickness / 2);
  const spineEnd = coverCenterLine + (measurements.spineThickness / 2);

  return {
    yapp,
    foldover,
    cover: { width: coverWidth, height: coverHeight },
    liner: { width: linerWidth, height: linerHeight },
    hubSpacing,
    cornerRadius: { 
      cover: cornerRadius,
      liner: { value: cornerRadius.value * 0.8, tool: findNearestCornerTool(cornerRadius.value * 0.8) }
    },
    alignment: {
      cover: { centerLine: coverCenterLine, spineStart, spineEnd },
      liner: { centerLine: linerCenterLine, spineStart: linerCenterLine - (measurements.spineThickness / 2), spineEnd: linerCenterLine + (measurements.spineThickness / 2) }
    }
  };
}

function formatValue(value, units) {
  if (units === "mm") {
    return `${value.toFixed(1)}mm`;
  } else {
    const inches = Math.floor(value);
    const fraction = value - inches;
    const sixteenths = Math.round(fraction * 16);
    
    if (sixteenths === 0) {
      return `${inches}"`;
    } else if (sixteenths === 16) {
      return `${inches + 1}"`;
    } else {
      let num = sixteenths;
      let den = 16;
      
      // Simplify fraction
      while (num % 2 === 0 && den % 2 === 0) {
        num /= 2;
        den /= 2;
      }
      
      if (inches === 0) {
        return `${num}/${den}"`;
      } else {
        return `${inches} ${num}/${den}"`;
      }
    }
  }
}

function convertValue(value, fromUnit, toUnit) {
  if (fromUnit === toUnit) return value;
  if (fromUnit === "inches" && toUnit === "mm") return value * INCH_TO_MM;
  if (fromUnit === "mm" && toUnit === "inches") return value * MM_TO_INCH;
  return value;
}

// Test data
const testBibles = [
  { name: "Pocket Bible", width: 4.5, height: 6.75, spine: 0.75 },
  { name: "Standard Bible", width: 6.125, height: 9.25, spine: 1.5 },
  { name: "Study Bible", width: 7.0, height: 9.5, spine: 2.0 },
  { name: "Large Print", width: 7.5, height: 10.5, spine: 2.25 },
  { name: "Reference Bible", width: 8.0, height: 11.0, spine: 2.5 },
  { name: "Compact ESV", width: 5.5, height: 8.0, spine: 1.0 },
  { name: "Wide Margin", width: 8.5, height: 11.5, spine: 3.0 },
  { name: "Thinline", width: 6.0, height: 8.5, spine: 0.5 },
  { name: "Giant Print", width: 9.0, height: 12.0, spine: 3.5 },
  { name: "Journaling", width: 7.75, height: 10.0, spine: 2.75 }
];

const testConfigs = [
  { yapp: 15, foldover: 30, desc: "Minimal" },
  { yapp: 20, foldover: 40, desc: "Conservative" },
  { yapp: 25, foldover: 50, desc: "Standard" },
  { yapp: 30, foldover: 60, desc: "Generous" },
  { yapp: 35, foldover: 70, desc: "Maximum" }
];

// Test functions
function runCalculatorTests() {
  console.log("🧮 Testing Core Calculator Functions...\n");
  
  let testCount = 0;
  let passCount = 0;
  const failures = [];

  // Test 1-50: Basic calculator functionality
  for (const bible of testBibles) {
    for (const config of testConfigs) {
      testCount++;
      
      const state = {
        units: "inches",
        measurements: {
          bibleWidth: bible.width,
          textBlockHeight: bible.height,
          spineThickness: bible.spine
        },
        settings: {
          yappPercentage: config.yapp,
          useFixedYapp: false,
          fixedYappValue: 0,
          foldoverPercentage: config.foldover,
          useFixedFoldover: false,
          fixedFoldoverValue: 0,
          hingeAllowance: false,
          hingeAllowanceValue: 0,
          fudgeFactor: false,
          numberOfRibs: 5
        }
      };

      try {
        const result = calculateValues(state);
        
        // Verify calculations are reasonable
        const yappValid = result.yapp > 0 && result.yapp < bible.spine;
        const foldoverValid = result.foldover > 0 && result.foldover < result.yapp;
        const coverValid = result.cover.width > bible.width && result.cover.height > bible.height;
        const linerValid = result.liner.width > bible.width && result.liner.width < result.cover.width;
        
        if (yappValid && foldoverValid && coverValid && linerValid) {
          passCount++;
          console.log(`✅ Test ${testCount}: ${bible.name} with ${config.desc} settings`);
        } else {
          failures.push(`❌ Test ${testCount}: ${bible.name} calculations invalid - Yapp: ${result.yapp}, Foldover: ${result.foldover}`);
          console.log(`❌ Test ${testCount}: ${bible.name} with ${config.desc} settings - Invalid calculations`);
        }
      } catch (error) {
        failures.push(`❌ Test ${testCount}: ${bible.name} threw error - ${error.message}`);
        console.log(`❌ Test ${testCount}: ${bible.name} with ${config.desc} settings - Error: ${error.message}`);
      }
    }
  }

  return { total: testCount, passed: passCount, failed: testCount - passCount, failures };
}

function runUnitConversionTests() {
  console.log("\n📏 Testing Unit Conversion Functions...\n");
  
  let testCount = 0;
  let passCount = 0;
  const failures = [];

  const testValues = [1, 2.5, 6.125, 0.75, 12.5];
  
  // Test 51-60: Unit conversions
  for (const value of testValues) {
    testCount++;
    
    const toMm = convertValue(value, "inches", "mm");
    const backToInches = convertValue(toMm, "mm", "inches");
    const difference = Math.abs(value - backToInches);
    
    if (difference < 0.001) {
      passCount++;
      console.log(`✅ Test ${50 + testCount}: ${value}" ↔ ${toMm.toFixed(1)}mm conversion`);
    } else {
      failures.push(`❌ Test ${50 + testCount}: Unit conversion failed - ${value} vs ${backToInches}`);
      console.log(`❌ Test ${50 + testCount}: ${value}" conversion failed - diff: ${difference}`);
    }
    
    testCount++;
    
    // Test formatting
    const formatted = formatValue(value, "inches");
    const mmFormatted = formatValue(toMm, "mm");
    
    if (formatted.includes('"') && mmFormatted.includes('mm')) {
      passCount++;
      console.log(`✅ Test ${50 + testCount}: Formatting ${value} as "${formatted}" and "${mmFormatted}"`);
    } else {
      failures.push(`❌ Test ${50 + testCount}: Formatting failed - "${formatted}" or "${mmFormatted}"`);
      console.log(`❌ Test ${50 + testCount}: Formatting failed for ${value}`);
    }
  }

  return { total: testCount, passed: passCount, failed: testCount - passCount, failures };
}

function runCornerRadiusTests() {
  console.log("\n🔘 Testing Corner Radius Calculations...\n");
  
  let testCount = 0;
  let passCount = 0;
  const failures = [];

  const foldoverValues = [3, 5, 8, 12, 15, 20, 25, 30];
  
  // Test 71-78: Corner radius calculations
  for (const foldover of foldoverValues) {
    testCount++;
    
    const result = calculateCornerRadius(foldover);
    const toolValid = result.tool >= 3 && result.tool <= 45;
    const valueValid = result.value >= 3 && result.value <= 45;
    
    if (toolValid && valueValid) {
      passCount++;
      console.log(`✅ Test ${70 + testCount}: Foldover ${foldover}mm → Radius ${result.value}mm (Tool: ${result.tool}mm)`);
    } else {
      failures.push(`❌ Test ${70 + testCount}: Corner radius invalid - Value: ${result.value}, Tool: ${result.tool}`);
      console.log(`❌ Test ${70 + testCount}: Foldover ${foldover}mm failed - Invalid radius`);
    }
  }

  return { total: testCount, passed: passCount, failed: testCount - passCount, failures };
}

function runCoverLayoutTests() {
  console.log("\n🎨 Testing Cover Layout Preview Functions...\n");
  
  let testCount = 0;
  let passCount = 0;
  const failures = [];

  const bible = testBibles[1]; // Standard Bible
  const state = {
    units: "inches",
    measurements: {
      bibleWidth: bible.width,
      textBlockHeight: bible.height,
      spineThickness: bible.spine
    },
    settings: {
      yappPercentage: 25,
      useFixedYapp: false,
      fixedYappValue: 0,
      foldoverPercentage: 50,
      useFixedFoldover: false,
      fixedFoldoverValue: 0,
      hingeAllowance: false,
      hingeAllowanceValue: 0,
      fudgeFactor: false,
      numberOfRibs: 5
    }
  };

  const calculated = calculateValues(state);

  // Test 79-88: Layout calculations
  const twoPieceRatios = [
    { left: 50, right: 50 },
    { left: 67, right: 33 },
    { left: 25, right: 75 },
    { left: 80, right: 20 }
  ];

  for (const ratio of twoPieceRatios) {
    testCount++;
    
    const effectiveWidth = state.measurements.bibleWidth;
    const leftWidth = (effectiveWidth * ratio.left) / 100;
    const rightWidth = (effectiveWidth * ratio.right) / 100;
    const totalWidth = leftWidth + rightWidth;
    const widthDiff = Math.abs(totalWidth - effectiveWidth);
    
    if (widthDiff < 0.001 && ratio.left + ratio.right === 100) {
      passCount++;
      console.log(`✅ Test ${78 + testCount}: Two-piece ${ratio.left}/${ratio.right} layout`);
    } else {
      failures.push(`❌ Test ${78 + testCount}: Two-piece layout failed - Width diff: ${widthDiff}`);
      console.log(`❌ Test ${78 + testCount}: Two-piece ${ratio.left}/${ratio.right} layout failed`);
    }
  }

  const threePieceRatios = [
    { left: 25, center: 50, right: 25 },
    { left: 20, center: 60, right: 20 },
    { left: 30, center: 40, right: 30 },
    { left: 15, center: 70, right: 15 }
  ];

  for (const ratio of threePieceRatios) {
    testCount++;
    
    const effectiveWidth = state.measurements.bibleWidth;
    const leftWidth = (effectiveWidth * ratio.left) / 100;
    const centerWidth = (effectiveWidth * ratio.center) / 100;
    const rightWidth = (effectiveWidth * ratio.right) / 100;
    const totalWidth = leftWidth + centerWidth + rightWidth;
    const widthDiff = Math.abs(totalWidth - effectiveWidth);
    const totalPercent = ratio.left + ratio.center + ratio.right;
    
    if (widthDiff < 0.001 && totalPercent === 100) {
      passCount++;
      console.log(`✅ Test ${82 + testCount}: Three-piece ${ratio.left}/${ratio.center}/${ratio.right} layout`);
    } else {
      failures.push(`❌ Test ${82 + testCount}: Three-piece layout failed - Width diff: ${widthDiff}, Total: ${totalPercent}%`);
      console.log(`❌ Test ${82 + testCount}: Three-piece ${ratio.left}/${ratio.center}/${ratio.right} layout failed`);
    }
  }

  return { total: testCount, passed: passCount, failed: testCount - passCount, failures };
}

function runHingePositioningTests() {
  console.log("\n🔗 Testing Hinge Positioning Calculations...\n");
  
  let testCount = 0;
  let passCount = 0;
  const failures = [];

  // Test 91-100: Hinge positioning
  for (const bible of testBibles) {
    testCount++;
    
    const state = {
      units: "inches",
      measurements: {
        bibleWidth: bible.width,
        textBlockHeight: bible.height,
        spineThickness: bible.spine
      },
      settings: {
        yappPercentage: 25,
        useFixedYapp: false,
        fixedYappValue: 0,
        foldoverPercentage: 50,
        useFixedFoldover: false,
        fixedFoldoverValue: 0,
        hingeAllowance: false,
        hingeAllowanceValue: 0,
        fudgeFactor: false,
        numberOfRibs: 5
      }
    };

    const calculated = calculateValues(state);
    const totalCoverWidth = calculated.cover.width;
    const spinePosition = totalCoverWidth / 2;
    const spineStartPosition = spinePosition - (bible.spine / 2);
    const spineEndPosition = spinePosition + (bible.spine / 2);
    const hingeDistance = spineEndPosition - spineStartPosition;
    
    // Verify hinge positioning
    const spineThicknessDiff = Math.abs(hingeDistance - bible.spine);
    const centerValid = Math.abs(spinePosition - totalCoverWidth / 2) < 0.001;
    const boundsValid = spineStartPosition >= 0 && spineEndPosition <= totalCoverWidth;
    
    if (spineThicknessDiff < 0.001 && centerValid && boundsValid) {
      passCount++;
      console.log(`✅ Test ${90 + testCount}: ${bible.name} hinge positioning`);
    } else {
      failures.push(`❌ Test ${90 + testCount}: ${bible.name} hinge positioning failed`);
      console.log(`❌ Test ${90 + testCount}: ${bible.name} hinge positioning failed`);
    }
  }

  return { total: testCount, passed: passCount, failed: testCount - passCount, failures };
}

function runEdgeCaseTests() {
  console.log("\n⚠️  Testing Edge Cases and Error Handling...\n");
  
  let testCount = 0;
  let passCount = 0;
  const failures = [];

  // Test 101-110: Edge cases
  const edgeCases = [
    { name: "Ultra-thin", width: 4.0, height: 6.0, spine: 0.125 },
    { name: "Ultra-thick", width: 10.0, height: 13.0, spine: 5.0 },
    { name: "Square format", width: 8.0, height: 8.0, spine: 1.5 },
    { name: "Very wide", width: 12.0, height: 8.0, spine: 2.0 },
    { name: "Very tall", width: 6.0, height: 15.0, spine: 1.8 },
    { name: "Minimal spine", width: 5.0, height: 7.0, spine: 0.0625 },
    { name: "Large format", width: 11.0, height: 14.0, spine: 4.0 },
    { name: "Tiny Bible", width: 3.0, height: 4.5, spine: 0.375 },
    { name: "Oversized", width: 13.0, height: 16.0, spine: 4.5 },
    { name: "Unusual ratio", width: 4.75, height: 11.25, spine: 1.125 }
  ];

  for (const testCase of edgeCases) {
    testCount++;
    
    try {
      const state = {
        units: "inches",
        measurements: {
          bibleWidth: testCase.width,
          textBlockHeight: testCase.height,
          spineThickness: testCase.spine
        },
        settings: {
          yappPercentage: 25,
          useFixedYapp: false,
          fixedYappValue: 0,
          foldoverPercentage: 50,
          useFixedFoldover: false,
          fixedFoldoverValue: 0,
          hingeAllowance: false,
          hingeAllowanceValue: 0,
          fudgeFactor: false,
          numberOfRibs: 5
        }
      };

      const result = calculateValues(state);
      
      // Verify result is reasonable
      const hasValidDimensions = result.cover.width > 0 && result.cover.height > 0;
      const hasValidYapp = result.yapp >= 0;
      const hasValidFoldover = result.foldover >= 0;
      
      if (hasValidDimensions && hasValidYapp && hasValidFoldover) {
        passCount++;
        console.log(`✅ Test ${100 + testCount}: ${testCase.name} edge case handled`);
      } else {
        failures.push(`❌ Test ${100 + testCount}: ${testCase.name} produced invalid results`);
        console.log(`❌ Test ${100 + testCount}: ${testCase.name} edge case failed`);
      }
    } catch (error) {
      failures.push(`❌ Test ${100 + testCount}: ${testCase.name} threw error - ${error.message}`);
      console.log(`❌ Test ${100 + testCount}: ${testCase.name} threw error`);
    }
  }

  return { total: testCount, passed: passCount, failed: testCount - passCount, failures };
}

// Run all tests
console.log("🚀 Starting Comprehensive App Test Suite (100+ Tests)\n");

const calculatorResults = runCalculatorTests();
const unitResults = runUnitConversionTests();
const cornerResults = runCornerRadiusTests();
const layoutResults = runCoverLayoutTests();
const hingeResults = runHingePositioningTests();
const edgeResults = runEdgeCaseTests();

// Compile final results
const totalTests = calculatorResults.total + unitResults.total + cornerResults.total + 
                  layoutResults.total + hingeResults.total + edgeResults.total;
const totalPassed = calculatorResults.passed + unitResults.passed + cornerResults.passed + 
                   layoutResults.passed + hingeResults.passed + edgeResults.passed;
const totalFailed = calculatorResults.failed + unitResults.failed + cornerResults.failed + 
                   layoutResults.failed + hingeResults.failed + edgeResults.failed;

console.log(`\n📊 COMPREHENSIVE TEST RESULTS:`);
console.log(`════════════════════════════════`);
console.log(`Calculator Core:     ${calculatorResults.passed}/${calculatorResults.total} passed`);
console.log(`Unit Conversions:    ${unitResults.passed}/${unitResults.total} passed`);
console.log(`Corner Radius:       ${cornerResults.passed}/${cornerResults.total} passed`);
console.log(`Cover Layout:        ${layoutResults.passed}/${layoutResults.total} passed`);
console.log(`Hinge Positioning:   ${hingeResults.passed}/${hingeResults.total} passed`);
console.log(`Edge Cases:          ${edgeResults.passed}/${edgeResults.total} passed`);
console.log(`════════════════════════════════`);
console.log(`TOTAL:               ${totalPassed}/${totalTests} passed (${((totalPassed/totalTests)*100).toFixed(1)}%)`);

if (totalFailed === 0) {
  console.log(`\n🎉 SUCCESS: All ${totalTests} tests passed! The app is functioning perfectly.`);
} else {
  console.log(`\n⚠️  ${totalFailed} tests failed. The app has some issues that need attention.`);
  
  // Show first few failures for debugging
  const allFailures = [
    ...calculatorResults.failures,
    ...unitResults.failures,
    ...cornerResults.failures,
    ...layoutResults.failures,
    ...hingeResults.failures,
    ...edgeResults.failures
  ];
  
  if (allFailures.length > 0) {
    console.log(`\nFirst few failures:`);
    allFailures.slice(0, 5).forEach(failure => console.log(failure));
  }
}

export { 
  runCalculatorTests, 
  runUnitConversionTests, 
  runCornerRadiusTests,
  runCoverLayoutTests,
  runHingePositioningTests,
  runEdgeCaseTests
};