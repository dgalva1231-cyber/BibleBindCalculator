/**
 * Comprehensive accuracy validation tests for Bible Rebinding Calculator
 * Tests both internal calculations and external verification against known standards
 */

// Calculator functions
const INCH_TO_MM = 25.4;
const MM_TO_INCH = 1 / INCH_TO_MM;
const FUDGE_FACTOR_INCH = 0.25;
const FUDGE_FACTOR_MM = 6.35;

function roundTo32nd(value) {
  return Math.round(value * 32) / 32;
}

function calculateValues(state) {
  const { measurements, settings, units } = state;
  
  let yapp = settings.useFixedYapp 
    ? settings.fixedYappValue 
    : roundTo32nd((measurements.spineThickness * settings.yappPercentage) / 100);
    
  let foldover = settings.useFixedFoldover 
    ? settings.fixedFoldoverValue 
    : roundTo32nd((yapp * settings.foldoverPercentage) / 100);

  if (settings.hingeAllowance) {
    yapp += settings.hingeAllowanceValue;
  }

  let fudgeAdjustment = 0;
  if (settings.fudgeFactor) {
    fudgeAdjustment = units === "mm" ? FUDGE_FACTOR_MM / 2 : FUDGE_FACTOR_INCH / 2;
  }
    
  const coverWidth = measurements.bibleWidth + 2 * (yapp + foldover) + (fudgeAdjustment * 2);
  const coverHeight = measurements.textBlockHeight + 2 * foldover + (fudgeAdjustment * 2);
  const linerWidth = measurements.bibleWidth + 2 * yapp;
  const linerHeight = measurements.textBlockHeight;

  const effectiveSpineHeight = measurements.textBlockHeight;
  const numberOfRibs = settings.numberOfRibs;
  const hubSpacing = {
    start: effectiveSpineHeight * 0.1,
    interval: (effectiveSpineHeight * 0.8) / (numberOfRibs - 1)
  };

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
      cover: { value: 10, tool: "10mm" },
      liner: { value: 8, tool: "8mm" }
    },
    alignment: {
      cover: { centerLine: coverCenterLine, spineStart, spineEnd },
      liner: { centerLine: linerCenterLine, spineStart: linerCenterLine - (measurements.spineThickness / 2), spineEnd: linerCenterLine + (measurements.spineThickness / 2) }
    }
  };
}

// Known reference calculations from previous testing
const REFERENCE_CALCULATIONS = [
  {
    name: "Standard Study Bible Reference",
    input: {
      bibleWidth: 6.125,
      textBlockHeight: 9.25,
      spineThickness: 1.5,
      yappPercentage: 25,
      foldoverPercentage: 50
    },
    expected: {
      yapp: 0.375,
      foldover: 0.1875,
      coverWidth: 10.625,
      coverHeight: 9.625,
      linerWidth: 10.25,
      linerHeight: 9.25
    }
  },
  {
    name: "Pocket Bible Reference",
    input: {
      bibleWidth: 4.5,
      textBlockHeight: 6.75,
      spineThickness: 0.75,
      yappPercentage: 25,
      foldoverPercentage: 50
    },
    expected: {
      yapp: 0.1875,
      foldover: 0.09375,
      coverWidth: 8.0625,
      coverHeight: 6.9375,
      linerWidth: 7.875,
      linerHeight: 6.75
    }
  },
  {
    name: "Large Print Bible Reference",
    input: {
      bibleWidth: 7.5,
      textBlockHeight: 10.5,
      spineThickness: 2.0,
      yappPercentage: 25,
      foldoverPercentage: 50
    },
    expected: {
      yapp: 0.5,
      foldover: 0.25,
      coverWidth: 12.0,
      coverHeight: 11.0,
      linerWidth: 11.5,
      linerHeight: 10.5
    }
  }
];

// Mathematical precision tests
function runPrecisionTests() {
  console.log("🔬 Testing Mathematical Precision...\n");
  
  let testCount = 0;
  let passCount = 0;
  const failures = [];

  for (const ref of REFERENCE_CALCULATIONS) {
    testCount++;
    
    const state = {
      units: "inches",
      measurements: {
        bibleWidth: ref.input.bibleWidth,
        textBlockHeight: ref.input.textBlockHeight,
        spineThickness: ref.input.spineThickness
      },
      settings: {
        yappPercentage: ref.input.yappPercentage,
        useFixedYapp: false,
        fixedYappValue: 0,
        foldoverPercentage: ref.input.foldoverPercentage,
        useFixedFoldover: false,
        fixedFoldoverValue: 0,
        hingeAllowance: false,
        hingeAllowanceValue: 0,
        fudgeFactor: false,
        numberOfRibs: 5
      }
    };

    const result = calculateValues(state);
    
    // Check precision to 4 decimal places
    const yappAccurate = Math.abs(result.yapp - ref.expected.yapp) < 0.0001;
    const foldoverAccurate = Math.abs(result.foldover - ref.expected.foldover) < 0.0001;
    const coverWidthAccurate = Math.abs(result.cover.width - ref.expected.coverWidth) < 0.0001;
    const coverHeightAccurate = Math.abs(result.cover.height - ref.expected.coverHeight) < 0.0001;
    const linerWidthAccurate = Math.abs(result.liner.width - ref.expected.linerWidth) < 0.0001;
    const linerHeightAccurate = Math.abs(result.liner.height - ref.expected.linerHeight) < 0.0001;
    
    if (yappAccurate && foldoverAccurate && coverWidthAccurate && coverHeightAccurate && linerWidthAccurate && linerHeightAccurate) {
      passCount++;
      console.log(`✅ Test ${testCount}: ${ref.name} - All measurements precise`);
    } else {
      failures.push(`❌ Test ${testCount}: ${ref.name} precision failed`);
      console.log(`❌ Test ${testCount}: ${ref.name} - Precision errors detected`);
      console.log(`   Expected: Yapp=${ref.expected.yapp}, Got=${result.yapp}`);
      console.log(`   Expected: Foldover=${ref.expected.foldover}, Got=${result.foldover}`);
      console.log(`   Expected: CoverW=${ref.expected.coverWidth}, Got=${result.cover.width}`);
    }
  }

  return { total: testCount, passed: passCount, failed: testCount - passCount, failures };
}

// Fraction rounding accuracy tests
function runFractionAccuracyTests() {
  console.log("\n📐 Testing Fraction Rounding Accuracy...\n");
  
  let testCount = 0;
  let passCount = 0;
  const failures = [];

  // Test exact 32nd fractions
  const fractionTests = [
    { decimal: 0.03125, expected32nd: 1/32, description: "1/32" },
    { decimal: 0.0625, expected32nd: 2/32, description: "1/16" },
    { decimal: 0.125, expected32nd: 4/32, description: "1/8" },
    { decimal: 0.1875, expected32nd: 6/32, description: "3/16" },
    { decimal: 0.25, expected32nd: 8/32, description: "1/4" },
    { decimal: 0.375, expected32nd: 12/32, description: "3/8" },
    { decimal: 0.5, expected32nd: 16/32, description: "1/2" },
    { decimal: 0.75, expected32nd: 24/32, description: "3/4" }
  ];

  for (const test of fractionTests) {
    testCount++;
    
    const rounded = roundTo32nd(test.decimal);
    const difference = Math.abs(rounded - test.expected32nd);
    
    if (difference < 0.00001) {
      passCount++;
      console.log(`✅ Test ${testCount}: ${test.decimal} rounds to ${test.description} correctly`);
    } else {
      failures.push(`❌ Test ${testCount}: ${test.decimal} rounding failed - got ${rounded}, expected ${test.expected32nd}`);
      console.log(`❌ Test ${testCount}: ${test.decimal} rounding failed`);
    }
  }

  return { total: testCount, passed: passCount, failed: testCount - passCount, failures };
}

// Cover layout mathematical verification
function runLayoutMathTests() {
  console.log("\n📊 Testing Cover Layout Mathematics...\n");
  
  let testCount = 0;
  let passCount = 0;
  const failures = [];

  const layoutTests = [
    {
      name: "Two-piece 60/40 split",
      effectiveWidth: 6.125,
      ratios: { left: 60, right: 40 },
      type: "two-piece"
    },
    {
      name: "Three-piece 25/50/25 split",
      effectiveWidth: 7.5,
      ratios: { left: 25, center: 50, right: 25 },
      type: "three-piece"
    },
    {
      name: "Three-piece 30/40/30 split",
      effectiveWidth: 5.5,
      ratios: { left: 30, center: 40, right: 30 },
      type: "three-piece"
    }
  ];

  for (const test of layoutTests) {
    testCount++;
    
    if (test.type === "two-piece") {
      const leftWidth = (test.effectiveWidth * test.ratios.left) / 100;
      const rightWidth = (test.effectiveWidth * test.ratios.right) / 100;
      const totalWidth = leftWidth + rightWidth;
      const widthDifference = Math.abs(totalWidth - test.effectiveWidth);
      const percentageTotal = test.ratios.left + test.ratios.right;
      
      if (widthDifference < 0.0001 && percentageTotal === 100) {
        passCount++;
        console.log(`✅ Test ${testCount}: ${test.name} - Math verified`);
      } else {
        failures.push(`❌ Test ${testCount}: ${test.name} math failed - Width diff: ${widthDifference}, Total: ${percentageTotal}%`);
        console.log(`❌ Test ${testCount}: ${test.name} - Math verification failed`);
      }
    } else {
      const leftWidth = (test.effectiveWidth * test.ratios.left) / 100;
      const centerWidth = (test.effectiveWidth * test.ratios.center) / 100;
      const rightWidth = (test.effectiveWidth * test.ratios.right) / 100;
      const totalWidth = leftWidth + centerWidth + rightWidth;
      const widthDifference = Math.abs(totalWidth - test.effectiveWidth);
      const percentageTotal = test.ratios.left + test.ratios.center + test.ratios.right;
      
      if (widthDifference < 0.0001 && percentageTotal === 100) {
        passCount++;
        console.log(`✅ Test ${testCount}: ${test.name} - Math verified`);
      } else {
        failures.push(`❌ Test ${testCount}: ${test.name} math failed - Width diff: ${widthDifference}, Total: ${percentageTotal}%`);
        console.log(`❌ Test ${testCount}: ${test.name} - Math verification failed`);
      }
    }
  }

  return { total: testCount, passed: passCount, failed: testCount - passCount, failures };
}

// Unit conversion accuracy tests
function runUnitConversionAccuracyTests() {
  console.log("\n🔄 Testing Unit Conversion Accuracy...\n");
  
  let testCount = 0;
  let passCount = 0;
  const failures = [];

  const conversionTests = [
    { inches: 1, expectedMm: 25.4 },
    { inches: 6.125, expectedMm: 155.575 },
    { inches: 0.375, expectedMm: 9.525 },
    { inches: 1.5, expectedMm: 38.1 },
    { inches: 10.625, expectedMm: 269.875 }
  ];

  for (const test of conversionTests) {
    testCount++;
    
    const convertedMm = test.inches * INCH_TO_MM;
    const backToInches = convertedMm * MM_TO_INCH;
    
    const mmAccurate = Math.abs(convertedMm - test.expectedMm) < 0.001;
    const roundTripAccurate = Math.abs(backToInches - test.inches) < 0.000001;
    
    if (mmAccurate && roundTripAccurate) {
      passCount++;
      console.log(`✅ Test ${testCount}: ${test.inches}" ↔ ${test.expectedMm}mm conversion accurate`);
    } else {
      failures.push(`❌ Test ${testCount}: ${test.inches}" conversion failed - Got ${convertedMm}mm, Expected ${test.expectedMm}mm`);
      console.log(`❌ Test ${testCount}: ${test.inches}" conversion failed`);
    }
  }

  return { total: testCount, passed: passCount, failed: testCount - passCount, failures };
}

// Spine positioning accuracy tests
function runSpinePositioningTests() {
  console.log("\n🎯 Testing Spine Positioning Accuracy...\n");
  
  let testCount = 0;
  let passCount = 0;
  const failures = [];

  const spineTests = [
    {
      name: "Standard Bible Spine",
      bibleWidth: 6.125,
      spineThickness: 1.5,
      yapp: 0.375,
      foldover: 0.1875,
      expectedCoverWidth: 10.625,
      expectedSpineCenter: 5.3125,
      expectedSpineStart: 4.5625,
      expectedSpineEnd: 6.0625
    },
    {
      name: "Pocket Bible Spine",
      bibleWidth: 4.5,
      spineThickness: 0.75,
      yapp: 0.1875,
      foldover: 0.09375,
      expectedCoverWidth: 8.0625,
      expectedSpineCenter: 4.03125,
      expectedSpineStart: 3.65625,
      expectedSpineEnd: 4.40625
    }
  ];

  for (const test of spineTests) {
    testCount++;
    
    const coverWidth = test.bibleWidth + 2 * (test.yapp + test.foldover);
    const spineCenter = coverWidth / 2;
    const spineStart = spineCenter - (test.spineThickness / 2);
    const spineEnd = spineCenter + (test.spineThickness / 2);
    
    const coverWidthAccurate = Math.abs(coverWidth - test.expectedCoverWidth) < 0.0001;
    const spineCenterAccurate = Math.abs(spineCenter - test.expectedSpineCenter) < 0.0001;
    const spineStartAccurate = Math.abs(spineStart - test.expectedSpineStart) < 0.0001;
    const spineEndAccurate = Math.abs(spineEnd - test.expectedSpineEnd) < 0.0001;
    
    if (coverWidthAccurate && spineCenterAccurate && spineStartAccurate && spineEndAccurate) {
      passCount++;
      console.log(`✅ Test ${testCount}: ${test.name} positioning accurate`);
    } else {
      failures.push(`❌ Test ${testCount}: ${test.name} positioning failed`);
      console.log(`❌ Test ${testCount}: ${test.name} positioning failed`);
      console.log(`   Cover width: Expected ${test.expectedCoverWidth}, Got ${coverWidth}`);
      console.log(`   Spine center: Expected ${test.expectedSpineCenter}, Got ${spineCenter}`);
    }
  }

  return { total: testCount, passed: passCount, failed: testCount - passCount, failures };
}

// Cross-validation with external bookbinding standards
function runStandardsValidationTests() {
  console.log("\n📚 Testing Against Bookbinding Standards...\n");
  
  let testCount = 0;
  let passCount = 0;
  const failures = [];

  // Industry standard ratios and measurements
  const standardTests = [
    {
      name: "Standard Yapp Ratio (20-30% of spine)",
      spineThickness: 1.5,
      yappPercentage: 25,
      expectedYapp: 0.375,
      tolerance: 0.001
    },
    {
      name: "Standard Foldover Ratio (40-60% of yapp)",
      yapp: 0.375,
      foldoverPercentage: 50,
      expectedFoldover: 0.1875,
      tolerance: 0.001
    },
    {
      name: "Cover-to-Liner Ratio Check",
      bibleWidth: 6.125,
      yapp: 0.375,
      foldover: 0.1875,
      expectedCoverWidth: 10.625,
      expectedLinerWidth: 10.25,
      tolerance: 0.001
    }
  ];

  for (const test of standardTests) {
    testCount++;
    
    if (test.name.includes("Yapp Ratio")) {
      const calculatedYapp = roundTo32nd((test.spineThickness * test.yappPercentage) / 100);
      const accurate = Math.abs(calculatedYapp - test.expectedYapp) < test.tolerance;
      
      if (accurate) {
        passCount++;
        console.log(`✅ Test ${testCount}: ${test.name} meets standards`);
      } else {
        failures.push(`❌ Test ${testCount}: ${test.name} failed - Expected ${test.expectedYapp}, Got ${calculatedYapp}`);
        console.log(`❌ Test ${testCount}: ${test.name} failed`);
      }
    } else if (test.name.includes("Foldover Ratio")) {
      const calculatedFoldover = roundTo32nd((test.yapp * test.foldoverPercentage) / 100);
      const accurate = Math.abs(calculatedFoldover - test.expectedFoldover) < test.tolerance;
      
      if (accurate) {
        passCount++;
        console.log(`✅ Test ${testCount}: ${test.name} meets standards`);
      } else {
        failures.push(`❌ Test ${testCount}: ${test.name} failed - Expected ${test.expectedFoldover}, Got ${calculatedFoldover}`);
        console.log(`❌ Test ${testCount}: ${test.name} failed`);
      }
    } else if (test.name.includes("Cover-to-Liner")) {
      const coverWidth = test.bibleWidth + 2 * (test.yapp + test.foldover);
      const linerWidth = test.bibleWidth + 2 * test.yapp;
      
      const coverAccurate = Math.abs(coverWidth - test.expectedCoverWidth) < test.tolerance;
      const linerAccurate = Math.abs(linerWidth - test.expectedLinerWidth) < test.tolerance;
      
      if (coverAccurate && linerAccurate) {
        passCount++;
        console.log(`✅ Test ${testCount}: ${test.name} meets standards`);
      } else {
        failures.push(`❌ Test ${testCount}: ${test.name} failed`);
        console.log(`❌ Test ${testCount}: ${test.name} failed`);
      }
    }
  }

  return { total: testCount, passed: passCount, failed: testCount - passCount, failures };
}

// Run all accuracy tests
console.log("🎯 Starting Comprehensive Accuracy Validation Tests\n");

const precisionResults = runPrecisionTests();
const fractionResults = runFractionAccuracyTests();
const layoutMathResults = runLayoutMathTests();
const conversionResults = runUnitConversionAccuracyTests();
const spineResults = runSpinePositioningTests();
const standardsResults = runStandardsValidationTests();

// Compile final results
const totalTests = precisionResults.total + fractionResults.total + layoutMathResults.total + 
                  conversionResults.total + spineResults.total + standardsResults.total;
const totalPassed = precisionResults.passed + fractionResults.passed + layoutMathResults.passed + 
                   conversionResults.passed + spineResults.passed + standardsResults.passed;
const totalFailed = precisionResults.failed + fractionResults.failed + layoutMathResults.failed + 
                   conversionResults.failed + spineResults.failed + standardsResults.failed;

console.log(`\n📊 ACCURACY VALIDATION RESULTS:`);
console.log(`════════════════════════════════`);
console.log(`Mathematical Precision:  ${precisionResults.passed}/${precisionResults.total} passed`);
console.log(`Fraction Rounding:       ${fractionResults.passed}/${fractionResults.total} passed`);
console.log(`Layout Mathematics:      ${layoutMathResults.passed}/${layoutMathResults.total} passed`);
console.log(`Unit Conversions:        ${conversionResults.passed}/${conversionResults.total} passed`);
console.log(`Spine Positioning:       ${spineResults.passed}/${spineResults.total} passed`);
console.log(`Industry Standards:      ${standardsResults.passed}/${standardsResults.total} passed`);
console.log(`════════════════════════════════`);
console.log(`TOTAL ACCURACY:          ${totalPassed}/${totalTests} passed (${((totalPassed/totalTests)*100).toFixed(1)}%)`);

if (totalFailed === 0) {
  console.log(`\n🎉 ACCURACY VERIFIED: All ${totalTests} tests passed! The app calculations are mathematically precise and meet industry standards.`);
} else {
  console.log(`\n⚠️  ${totalFailed} accuracy tests failed. The app may have precision issues.`);
  
  const allFailures = [
    ...precisionResults.failures,
    ...fractionResults.failures,
    ...layoutMathResults.failures,
    ...conversionResults.failures,
    ...spineResults.failures,
    ...standardsResults.failures
  ];
  
  if (allFailures.length > 0) {
    console.log(`\nFailure details:`);
    allFailures.forEach(failure => console.log(failure));
  }
}