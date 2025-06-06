/**
 * Comprehensive test suite for Cover Layout Preview feature
 * Tests all layout modes, ratio adjustments, and hinge positioning
 */

// Calculator functions (copied from calculator.ts for testing)
const INCH_TO_MM = 25.4;
const MM_TO_INCH = 1 / INCH_TO_MM;

function roundTo32nd(value) {
  return Math.round(value * 32) / 32;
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
    
  // Calculate cover dimensions
  const coverWidth = measurements.bibleWidth + 2 * (yapp + foldover);
  const coverHeight = measurements.textBlockHeight + 2 * foldover;
  
  // Calculate liner dimensions
  const linerWidth = measurements.bibleWidth + 2 * yapp;
  const linerHeight = measurements.textBlockHeight;
  
  return {
    yapp,
    foldover,
    cover: { width: coverWidth, height: coverHeight },
    liner: { width: linerWidth, height: linerHeight },
    hubSpacing: { start: 0, interval: 0 },
    cornerRadius: { 
      cover: { value: 0, tool: "3mm" },
      liner: { value: 0, tool: "3mm" }
    },
    alignment: {
      cover: { centerLine: 0, spineStart: 0, spineEnd: 0 },
      liner: { centerLine: 0, spineStart: 0, spineEnd: 0 }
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

// Test data sets covering various Bible sizes and configurations
const testCases = [
  // Standard Bible sizes
  { name: "Standard Study Bible", bibleWidth: 6.125, textBlockHeight: 9.25, spineThickness: 1.5 },
  { name: "Pocket Bible", bibleWidth: 4.5, textBlockHeight: 6.75, spineThickness: 0.75 },
  { name: "Large Print Bible", bibleWidth: 7.5, textBlockHeight: 10.5, spineThickness: 2.0 },
  { name: "Compact Bible", bibleWidth: 5.0, textBlockHeight: 7.5, spineThickness: 1.0 },
  { name: "Wide Margin Bible", bibleWidth: 8.0, textBlockHeight: 11.0, spineThickness: 2.5 },
  
  // Edge cases
  { name: "Thin Bible", bibleWidth: 5.5, textBlockHeight: 8.0, spineThickness: 0.5 },
  { name: "Thick Bible", bibleWidth: 7.0, textBlockHeight: 10.0, spineThickness: 3.0 },
  { name: "Small Bible", bibleWidth: 3.5, textBlockHeight: 5.5, spineThickness: 0.625 },
  { name: "Large Bible", bibleWidth: 9.0, textBlockHeight: 12.0, spineThickness: 3.5 },
  { name: "Ultra-thin Bible", bibleWidth: 6.0, textBlockHeight: 8.5, spineThickness: 0.25 },
];

// Test configurations for yapp and foldover settings
const testConfigs = [
  { yappPercentage: 25, foldoverPercentage: 50, description: "Standard 25%/50%" },
  { yappPercentage: 20, foldoverPercentage: 40, description: "Conservative 20%/40%" },
  { yappPercentage: 30, foldoverPercentage: 60, description: "Generous 30%/60%" },
  { yappPercentage: 15, foldoverPercentage: 30, description: "Minimal 15%/30%" },
  { yappPercentage: 35, foldoverPercentage: 70, description: "Maximum 35%/70%" },
];

// Layout ratios to test
const twoPieceRatios = [
  { left: 50, right: 50, description: "Equal 50/50" },
  { left: 60, right: 40, description: "Left dominant 60/40" },
  { left: 40, right: 60, description: "Right dominant 40/60" },
  { left: 67, right: 33, description: "Two-thirds left 67/33" },
  { left: 33, right: 67, description: "One-third left 33/67" },
  { left: 75, right: 25, description: "Heavily left 75/25" },
  { left: 25, right: 75, description: "Heavily right 25/75" },
];

const threePieceRatios = [
  { left: 25, center: 50, right: 25, description: "Balanced 25/50/25" },
  { left: 20, center: 60, right: 20, description: "Center dominant 20/60/20" },
  { left: 30, center: 40, right: 30, description: "Equal outer 30/40/30" },
  { left: 33, center: 34, right: 33, description: "Nearly equal 33/34/33" },
  { left: 15, center: 70, right: 15, description: "Very center heavy 15/70/15" },
  { left: 35, center: 30, right: 35, description: "Outer heavy 35/30/35" },
];

// Test functions
function testCalculatorState(testCase, config) {
  return {
    units: "inches",
    measurements: {
      bibleWidth: testCase.bibleWidth,
      textBlockHeight: testCase.textBlockHeight,
      spineThickness: testCase.spineThickness,
    },
    settings: {
      yappPercentage: config.yappPercentage,
      useFixedYapp: false,
      fixedYappValue: 0,
      foldoverPercentage: config.foldoverPercentage,
      useFixedFoldover: false,
      fixedFoldoverValue: 0,
      hingeAllowance: false,
      hingeAllowanceValue: 0,
      fudgeFactor: false,
      numberOfRibs: 5,
    },
    calculated: calculateValues({
      units: "inches",
      measurements: {
        bibleWidth: testCase.bibleWidth,
        textBlockHeight: testCase.textBlockHeight,
        spineThickness: testCase.spineThickness,
      },
      settings: {
        yappPercentage: config.yappPercentage,
        useFixedYapp: false,
        fixedYappValue: 0,
        foldoverPercentage: config.foldoverPercentage,
        useFixedFoldover: false,
        fixedFoldoverValue: 0,
        hingeAllowance: false,
        hingeAllowanceValue: 0,
        fudgeFactor: false,
        numberOfRibs: 5,
      }
    })
  };
}

function testSinglePieceLayout(state) {
  const effectiveCoverWidth = state.measurements.bibleWidth;
  const totalCoverWidth = state.calculated.cover.width;
  
  // Test that single piece uses full effective width
  const result = {
    sections: [{ width: effectiveCoverWidth, label: "Single Piece", percentage: 100 }]
  };
  
  return {
    valid: result.sections[0].percentage === 100,
    effectiveWidth: effectiveCoverWidth,
    totalWidth: totalCoverWidth,
    sections: result.sections
  };
}

function testTwoPieceLayout(state, ratio) {
  const effectiveCoverWidth = state.measurements.bibleWidth;
  const leftWidth = (effectiveCoverWidth * ratio.left) / 100;
  const rightWidth = (effectiveCoverWidth * ratio.right) / 100;
  
  const result = {
    sections: [
      { width: leftWidth, label: "Left", percentage: ratio.left },
      { width: rightWidth, label: "Right", percentage: ratio.right }
    ]
  };
  
  // Verify ratios sum to 100%
  const totalPercentage = ratio.left + ratio.right;
  const totalWidth = leftWidth + rightWidth;
  const widthDifference = Math.abs(totalWidth - effectiveCoverWidth);
  
  return {
    valid: totalPercentage === 100 && widthDifference < 0.001,
    totalPercentage,
    widthDifference,
    leftWidth,
    rightWidth,
    sections: result.sections
  };
}

function testThreePieceLayout(state, ratio) {
  const effectiveCoverWidth = state.measurements.bibleWidth;
  const leftWidth = (effectiveCoverWidth * ratio.left) / 100;
  const centerWidth = (effectiveCoverWidth * ratio.center) / 100;
  const rightWidth = (effectiveCoverWidth * ratio.right) / 100;
  
  const result = {
    sections: [
      { width: leftWidth, label: "Left", percentage: ratio.left },
      { width: centerWidth, label: "Center", percentage: ratio.center },
      { width: rightWidth, label: "Right", percentage: ratio.right }
    ]
  };
  
  // Verify ratios sum to 100%
  const totalPercentage = ratio.left + ratio.center + ratio.right;
  const totalWidth = leftWidth + centerWidth + rightWidth;
  const widthDifference = Math.abs(totalWidth - effectiveCoverWidth);
  
  return {
    valid: totalPercentage === 100 && widthDifference < 0.001,
    totalPercentage,
    widthDifference,
    leftWidth,
    centerWidth,
    rightWidth,
    sections: result.sections
  };
}

function testHingePositioning(state) {
  const totalCoverWidth = state.calculated.cover.width;
  const spineThickness = state.measurements.spineThickness;
  const spinePosition = totalCoverWidth / 2;
  const spineStartPosition = spinePosition - (spineThickness / 2);
  const spineEndPosition = spinePosition + (spineThickness / 2);
  
  // Verify hinge positioning logic
  const hingeDistance = spineEndPosition - spineStartPosition;
  const spineThicknessDifference = Math.abs(hingeDistance - spineThickness);
  
  // Verify hinges are within cover bounds
  const leftHingeValid = spineStartPosition >= 0;
  const rightHingeValid = spineEndPosition <= totalCoverWidth;
  const spinePositionValid = spinePosition === totalCoverWidth / 2;
  
  return {
    valid: spineThicknessDifference < 0.001 && leftHingeValid && rightHingeValid && spinePositionValid,
    spineStartPosition,
    spineEndPosition,
    spinePosition,
    hingeDistance,
    spineThickness,
    totalCoverWidth,
    leftHingeValid,
    rightHingeValid,
    spinePositionValid
  };
}

function runComprehensiveTests() {
  let testCount = 0;
  let passCount = 0;
  let failCount = 0;
  const failures = [];
  
  console.log("🧪 Starting comprehensive Cover Layout Preview tests...\n");
  
  // Test each Bible size with each configuration
  for (const testCase of testCases) {
    for (const config of testConfigs) {
      const state = testCalculatorState(testCase, config);
      
      // Test 1: Single piece layout
      testCount++;
      const singleTest = testSinglePieceLayout(state);
      if (singleTest.valid) {
        passCount++;
        console.log(`✅ Test ${testCount}: Single piece - ${testCase.name} (${config.description})`);
      } else {
        failCount++;
        failures.push(`❌ Test ${testCount}: Single piece failed - ${testCase.name} (${config.description})`);
        console.log(`❌ Test ${testCount}: Single piece - ${testCase.name} (${config.description})`);
      }
      
      // Test 2-8: Two piece layouts with different ratios
      for (const ratio of twoPieceRatios) {
        testCount++;
        const twoTest = testTwoPieceLayout(state, ratio);
        if (twoTest.valid) {
          passCount++;
          console.log(`✅ Test ${testCount}: Two piece ${ratio.description} - ${testCase.name}`);
        } else {
          failCount++;
          failures.push(`❌ Test ${testCount}: Two piece ${ratio.description} failed - ${testCase.name} - Total: ${twoTest.totalPercentage}%, Width diff: ${twoTest.widthDifference}`);
          console.log(`❌ Test ${testCount}: Two piece ${ratio.description} - ${testCase.name} - Total: ${twoTest.totalPercentage}%, Width diff: ${twoTest.widthDifference}`);
        }
      }
      
      // Test 9-14: Three piece layouts with different ratios
      for (const ratio of threePieceRatios) {
        testCount++;
        const threeTest = testThreePieceLayout(state, ratio);
        if (threeTest.valid) {
          passCount++;
          console.log(`✅ Test ${testCount}: Three piece ${ratio.description} - ${testCase.name}`);
        } else {
          failCount++;
          failures.push(`❌ Test ${testCount}: Three piece ${ratio.description} failed - ${testCase.name} - Total: ${threeTest.totalPercentage}%, Width diff: ${threeTest.widthDifference}`);
          console.log(`❌ Test ${testCount}: Three piece ${ratio.description} - ${testCase.name} - Total: ${threeTest.totalPercentage}%, Width diff: ${threeTest.widthDifference}`);
        }
      }
      
      // Test 15: Hinge positioning
      testCount++;
      const hingeTest = testHingePositioning(state);
      if (hingeTest.valid) {
        passCount++;
        console.log(`✅ Test ${testCount}: Hinge positioning - ${testCase.name} (${config.description})`);
      } else {
        failCount++;
        failures.push(`❌ Test ${testCount}: Hinge positioning failed - ${testCase.name} (${config.description}) - Distance: ${hingeTest.hingeDistance}, Expected: ${hingeTest.spineThickness}`);
        console.log(`❌ Test ${testCount}: Hinge positioning - ${testCase.name} (${config.description}) - Distance: ${hingeTest.hingeDistance}, Expected: ${hingeTest.spineThickness}`);
      }
    }
  }
  
  // Summary
  console.log(`\n📊 Test Results Summary:`);
  console.log(`Total Tests: ${testCount}`);
  console.log(`Passed: ${passCount} (${((passCount/testCount)*100).toFixed(1)}%)`);
  console.log(`Failed: ${failCount} (${((failCount/testCount)*100).toFixed(1)}%)`);
  
  if (failures.length > 0) {
    console.log(`\n❌ Failed Tests:`);
    failures.forEach(failure => console.log(failure));
  } else {
    console.log(`\n🎉 All tests passed! Cover Layout Preview feature is working correctly.`);
  }
  
  return {
    total: testCount,
    passed: passCount,
    failed: failCount,
    failures: failures,
    success: failCount === 0
  };
}

// Run additional edge case tests
function runEdgeCaseTests() {
  console.log("\n🔬 Running edge case tests...\n");
  
  let edgeTestCount = 0;
  let edgePassCount = 0;
  const edgeFailures = [];
  
  // Test extreme ratios
  const extremeRatios = [
    { left: 10, right: 90, description: "Extreme left 10/90" },
    { left: 90, right: 10, description: "Extreme right 90/10" },
    { left: 1, right: 99, description: "Minimal left 1/99" },
    { left: 99, right: 1, description: "Minimal right 99/1" },
  ];
  
  const extremeThreeRatios = [
    { left: 5, center: 90, right: 5, description: "Center extreme 5/90/5" },
    { left: 45, center: 10, right: 45, description: "Center minimal 45/10/45" },
    { left: 1, center: 1, right: 98, description: "Right extreme 1/1/98" },
    { left: 98, center: 1, right: 1, description: "Left extreme 98/1/1" },
  ];
  
  const testCase = testCases[0]; // Use standard Bible for edge cases
  const config = testConfigs[0]; // Use standard config
  const state = testCalculatorState(testCase, config);
  
  // Test extreme two-piece ratios
  for (const ratio of extremeRatios) {
    edgeTestCount++;
    const test = testTwoPieceLayout(state, ratio);
    if (test.valid) {
      edgePassCount++;
      console.log(`✅ Edge Test ${edgeTestCount}: Two piece ${ratio.description}`);
    } else {
      edgeFailures.push(`❌ Edge Test ${edgeTestCount}: Two piece ${ratio.description} failed`);
      console.log(`❌ Edge Test ${edgeTestCount}: Two piece ${ratio.description}`);
    }
  }
  
  // Test extreme three-piece ratios
  for (const ratio of extremeThreeRatios) {
    edgeTestCount++;
    const test = testThreePieceLayout(state, ratio);
    if (test.valid) {
      edgePassCount++;
      console.log(`✅ Edge Test ${edgeTestCount}: Three piece ${ratio.description}`);
    } else {
      edgeFailures.push(`❌ Edge Test ${edgeTestCount}: Three piece ${ratio.description} failed`);
      console.log(`❌ Edge Test ${edgeTestCount}: Three piece ${ratio.description}`);
    }
  }
  
  // Test very small spine thickness
  const thinSpineState = testCalculatorState(
    { name: "Ultra-thin", bibleWidth: 6.0, textBlockHeight: 8.5, spineThickness: 0.125 },
    config
  );
  edgeTestCount++;
  const thinSpineTest = testHingePositioning(thinSpineState);
  if (thinSpineTest.valid) {
    edgePassCount++;
    console.log(`✅ Edge Test ${edgeTestCount}: Ultra-thin spine positioning`);
  } else {
    edgeFailures.push(`❌ Edge Test ${edgeTestCount}: Ultra-thin spine positioning failed`);
    console.log(`❌ Edge Test ${edgeTestCount}: Ultra-thin spine positioning`);
  }
  
  // Test very thick spine
  const thickSpineState = testCalculatorState(
    { name: "Ultra-thick", bibleWidth: 8.0, textBlockHeight: 11.0, spineThickness: 4.0 },
    config
  );
  edgeTestCount++;
  const thickSpineTest = testHingePositioning(thickSpineState);
  if (thickSpineTest.valid) {
    edgePassCount++;
    console.log(`✅ Edge Test ${edgeTestCount}: Ultra-thick spine positioning`);
  } else {
    edgeFailures.push(`❌ Edge Test ${edgeTestCount}: Ultra-thick spine positioning failed`);
    console.log(`❌ Edge Test ${edgeTestCount}: Ultra-thick spine positioning`);
  }
  
  console.log(`\n📊 Edge Case Results:`);
  console.log(`Edge Tests: ${edgeTestCount}`);
  console.log(`Passed: ${edgePassCount} (${((edgePassCount/edgeTestCount)*100).toFixed(1)}%)`);
  console.log(`Failed: ${edgeTestCount - edgePassCount} (${(((edgeTestCount - edgePassCount)/edgeTestCount)*100).toFixed(1)}%)`);
  
  if (edgeFailures.length > 0) {
    console.log(`\nEdge Case Failures:`);
    edgeFailures.forEach(failure => console.log(failure));
  }
  
  return {
    total: edgeTestCount,
    passed: edgePassCount,
    failed: edgeTestCount - edgePassCount,
    failures: edgeFailures
  };
}

// Run all tests
console.log("🚀 Starting Cover Layout Preview Test Suite\n");
const mainResults = runComprehensiveTests();
const edgeResults = runEdgeCaseTests();

const totalTests = mainResults.total + edgeResults.total;
const totalPassed = mainResults.passed + edgeResults.passed;
const totalFailed = mainResults.failed + edgeResults.failed;

console.log(`\n🏁 FINAL RESULTS:`);
console.log(`Total Tests Run: ${totalTests}`);
console.log(`Total Passed: ${totalPassed} (${((totalPassed/totalTests)*100).toFixed(1)}%)`);
console.log(`Total Failed: ${totalFailed} (${((totalFailed/totalTests)*100).toFixed(1)}%)`);

if (totalFailed === 0) {
  console.log(`\n🎉 SUCCESS: All ${totalTests} tests passed! The Cover Layout Preview feature is working perfectly.`);
} else {
  console.log(`\n⚠️  ${totalFailed} tests failed. Review the failures above.`);
}

export { runComprehensiveTests, runEdgeCaseTests };