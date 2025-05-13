import fetch from 'node-fetch';

// Define 10 new test cases with different measurements
const additionalTestCases = [
  {
    name: "Small Bible (Inches)",
    settings: {
      units: "inches",
      measurements: {
        bibleWidth: 7,
        textBlockHeight: 6,
        spineThickness: 1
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
        numberOfRibs: 3
      }
    },
    manualCalculation: {
      yapp: 0.25,  // 25% of spine = 0.25"
      foldover: 0.125, // 50% of yapp = 0.125"
      coverWidth: 7 + 2 * (0.25 + 0.125), // 7 + 0.75 = 7.75"
      coverHeight: 6 + 2 * 0.125, // 6 + 0.25 = 6.25"
      linerWidth: 7 + 2 * 0.25, // 7 + 0.5 = 7.5"
      linerHeight: 6 + 0.125, // 6 + 0.125 = 6.125"
    }
  },
  {
    name: "Large Bible (Millimeters)",
    settings: {
      units: "millimeters",
      measurements: {
        bibleWidth: 280,
        textBlockHeight: 260,
        spineThickness: 50
      },
      settings: {
        yappPercentage: 20,
        useFixedYapp: false,
        fixedYappValue: 0,
        foldoverPercentage: 40,
        useFixedFoldover: false,
        fixedFoldoverValue: 0,
        hingeAllowance: false,
        hingeAllowanceValue: 0,
        fudgeFactor: false,
        numberOfRibs: 4
      }
    },
    manualCalculation: {
      yapp: 10, // 20% of spine = 10mm
      foldover: 4, // 40% of yapp = 4mm
      coverWidth: 280 + 2 * (10 + 4), // 280 + 28 = 308mm
      coverHeight: 260 + 2 * 4, // 260 + 8 = 268mm
      linerWidth: 280 + 2 * 10, // 280 + 20 = 300mm
      linerHeight: 260 + 4, // 260 + 4 = 264mm
    }
  },
  {
    name: "Thin Bible (Inches)",
    settings: {
      units: "inches",
      measurements: {
        bibleWidth: 8.5,
        textBlockHeight: 7.5,
        spineThickness: 0.75
      },
      settings: {
        yappPercentage: 30,
        useFixedYapp: false,
        fixedYappValue: 0,
        foldoverPercentage: 60,
        useFixedFoldover: false,
        fixedFoldoverValue: 0,
        hingeAllowance: false,
        hingeAllowanceValue: 0,
        fudgeFactor: false,
        numberOfRibs: 2
      }
    },
    manualCalculation: {
      yapp: 0.225, // 30% of spine = 0.225"
      foldover: 0.135, // 60% of yapp = 0.135"
      coverWidth: 8.5 + 2 * (0.225 + 0.135), // 8.5 + 0.72 = 9.22"
      coverHeight: 7.5 + 2 * 0.135, // 7.5 + 0.27 = 7.77"
      linerWidth: 8.5 + 2 * 0.225, // 8.5 + 0.45 = 8.95"
      linerHeight: 7.5 + 0.135, // 7.5 + 0.135 = 7.635"
    }
  },
  {
    name: "Fixed Yapp Small Value (MM)",
    settings: {
      units: "millimeters",
      measurements: {
        bibleWidth: 220,
        textBlockHeight: 200,
        spineThickness: 30
      },
      settings: {
        yappPercentage: 20,
        useFixedYapp: true,
        fixedYappValue: 6.35,  // 1/4" in mm
        foldoverPercentage: 50,
        useFixedFoldover: false,
        fixedFoldoverValue: 0,
        hingeAllowance: false,
        hingeAllowanceValue: 0,
        fudgeFactor: false,
        numberOfRibs: 3
      }
    },
    manualCalculation: {
      yapp: 6.35, // Fixed at 6.35mm (1/4")
      foldover: 3.175, // 50% of yapp = 3.175mm
      coverWidth: 220 + 2 * (6.35 + 3.175), // 220 + 19.05 = 239.05mm
      coverHeight: 200 + 2 * 3.175, // 200 + 6.35 = 206.35mm
      linerWidth: 220 + 2 * 6.35, // 220 + 12.7 = 232.7mm
      linerHeight: 200 + 3.175, // 200 + 3.175 = 203.175mm
    }
  },
  {
    name: "Fixed Foldover Small Value (Inches)",
    settings: {
      units: "inches",
      measurements: {
        bibleWidth: 10,
        textBlockHeight: 8,
        spineThickness: 1.75
      },
      settings: {
        yappPercentage: 25,
        useFixedYapp: false,
        fixedYappValue: 0,
        foldoverPercentage: 40,
        useFixedFoldover: true,
        fixedFoldoverValue: 0.125, // Fixed at 1/8"
        hingeAllowance: false,
        hingeAllowanceValue: 0,
        fudgeFactor: false,
        numberOfRibs: 3
      }
    },
    manualCalculation: {
      yapp: 0.4375, // 25% of spine = 0.4375"
      foldover: 0.125, // Fixed at 1/8"
      coverWidth: 10 + 2 * (0.4375 + 0.125), // 10 + 1.125 = 11.125"
      coverHeight: 8 + 2 * 0.125, // 8 + 0.25 = 8.25"
      linerWidth: 10 + 2 * 0.4375, // 10 + 0.875 = 10.875"
      linerHeight: 8 + 0.125, // 8 + 0.125 = 8.125"
    }
  },
  {
    name: "Hinge Allowance Small Value (MM)",
    settings: {
      units: "millimeters",
      measurements: {
        bibleWidth: 250,
        textBlockHeight: 220,
        spineThickness: 40
      },
      settings: {
        yappPercentage: 25,
        useFixedYapp: false,
        fixedYappValue: 0,
        foldoverPercentage: 50,
        useFixedFoldover: false,
        fixedFoldoverValue: 0,
        hingeAllowance: true,
        hingeAllowanceValue: 2,
        fudgeFactor: false,
        numberOfRibs: 4
      }
    },
    manualCalculation: {
      yapp: 10, // 25% of spine = 10mm
      foldover: 5, // 50% of yapp = 5mm
      coverWidth: 250 + 2 * (10 + 5) + 2, // 250 + 30 + 2 = 282mm
      coverHeight: 220 + 2 * 5, // 220 + 10 = 230mm
      linerWidth: 250 + 2 * 10 + 2, // 250 + 20 + 2 = 272mm
      linerHeight: 220 + 5, // 220 + 5 = 225mm
    }
  },
  {
    name: "Fudge Factor Only (Inches)",
    settings: {
      units: "inches",
      measurements: {
        bibleWidth: 8,
        textBlockHeight: 7,
        spineThickness: 1.25
      },
      settings: {
        yappPercentage: 20,
        useFixedYapp: false,
        fixedYappValue: 0,
        foldoverPercentage: 40,
        useFixedFoldover: false,
        fixedFoldoverValue: 0,
        hingeAllowance: false,
        hingeAllowanceValue: 0,
        fudgeFactor: true,
        numberOfRibs: 3
      }
    },
    manualCalculation: {
      yapp: 0.25, // 20% of spine = 0.25"
      foldover: 0.1, // 40% of yapp = 0.1"
      coverWidth: 8 + 2 * (0.25 + 0.1) + 0.25, // 8 + 0.7 + 0.25 = 8.95"
      coverHeight: 7 + 2 * 0.1 + 0.25, // 7 + 0.2 + 0.25 = 7.45"
      linerWidth: 8 + 2 * 0.25 + 0.25, // 8 + 0.5 + 0.25 = 8.75"
      linerHeight: 7 + 0.1 + 0.25, // 7 + 0.1 + 0.25 = 7.35"
    }
  },
  {
    name: "All Options Low Values (MM)",
    settings: {
      units: "millimeters",
      measurements: {
        bibleWidth: 190,
        textBlockHeight: 170,
        spineThickness: 20
      },
      settings: {
        yappPercentage: 15,
        useFixedYapp: true,
        fixedYappValue: 5,
        foldoverPercentage: 30,
        useFixedFoldover: true,
        fixedFoldoverValue: 2,
        hingeAllowance: true,
        hingeAllowanceValue: 1,
        fudgeFactor: true,
        numberOfRibs: 2
      }
    },
    manualCalculation: {
      yapp: 5, // Fixed at 5mm
      foldover: 2, // Fixed at 2mm
      coverWidth: 190 + 2 * (5 + 2) + 1 + 6.35, // 190 + 14 + 1 + 6.35 = 211.35mm
      coverHeight: 170 + 2 * 2 + 6.35, // 170 + 4 + 6.35 = 180.35mm
      linerWidth: 190 + 2 * 5 + 1 + 6.35, // 190 + 10 + 1 + 6.35 = 207.35mm
      linerHeight: 170 + 2 + 6.35, // 170 + 2 + 6.35 = 178.35mm
    }
  },
  {
    name: "Many Ribs (Inches)",
    settings: {
      units: "inches",
      measurements: {
        bibleWidth: 9,
        textBlockHeight: 8,
        spineThickness: 2.5
      },
      settings: {
        yappPercentage: 30,
        useFixedYapp: false,
        fixedYappValue: 0,
        foldoverPercentage: 45,
        useFixedFoldover: false,
        fixedFoldoverValue: 0,
        hingeAllowance: false,
        hingeAllowanceValue: 0,
        fudgeFactor: false,
        numberOfRibs: 8
      }
    },
    manualCalculation: {
      yapp: 0.75, // 30% of spine = 0.75"
      foldover: 0.3375, // 45% of yapp = 0.3375"
      coverWidth: 9 + 2 * (0.75 + 0.3375), // 9 + 2.175 = 11.175"
      coverHeight: 8 + 2 * 0.3375, // 8 + 0.675 = 8.675"
      linerWidth: 9 + 2 * 0.75, // 9 + 1.5 = 10.5"
      linerHeight: 8 + 0.3375, // 8 + 0.3375 = 8.3375"
    }
  },
  {
    name: "Combined Options (MM)",
    settings: {
      units: "millimeters",
      measurements: {
        bibleWidth: 210,
        textBlockHeight: 190,
        spineThickness: 35
      },
      settings: {
        yappPercentage: 22,
        useFixedYapp: false,
        fixedYappValue: 0,
        foldoverPercentage: 55,
        useFixedFoldover: false,
        fixedFoldoverValue: 0,
        hingeAllowance: true,
        hingeAllowanceValue: 3,
        fudgeFactor: true,
        numberOfRibs: 5
      }
    },
    manualCalculation: {
      yapp: 7.7, // 22% of spine = 7.7mm
      foldover: 4.235, // 55% of yapp = 4.235mm
      coverWidth: 210 + 2 * (7.7 + 4.235) + 3 + 6.35, // 210 + 23.87 + 3 + 6.35 = 243.22mm
      coverHeight: 190 + 2 * 4.235 + 6.35, // 190 + 8.47 + 6.35 = 204.82mm
      linerWidth: 210 + 2 * 7.7 + 3 + 6.35, // 210 + 15.4 + 3 + 6.35 = 234.75mm
      linerHeight: 190 + 4.235 + 6.35, // 190 + 4.235 + 6.35 = 200.585mm
    }
  }
];

// Function to compare expected vs actual results with tolerance for floating point
function compareResults(expected, actual) {
  // Allow for small rounding differences (1/32 inch or 0.5mm)
  const TOLERANCE = 0.04;
  
  const results = {};
  
  // Compare simple number values
  results.yapp = compareValue(expected.yapp, actual.yapp, TOLERANCE);
  results.foldover = compareValue(expected.foldover, actual.foldover, TOLERANCE);
  
  // Compare cover dimensions
  results.coverWidth = compareValue(expected.coverWidth, actual.cover.width, TOLERANCE);
  results.coverHeight = compareValue(expected.coverHeight, actual.cover.height, TOLERANCE);
  
  // Compare liner dimensions
  results.linerWidth = compareValue(expected.linerWidth, actual.liner.width, TOLERANCE);
  results.linerHeight = compareValue(expected.linerHeight, actual.liner.height, TOLERANCE);
  
  return results;
}

// Helper function to compare values with tolerance
function compareValue(expected, actual, tolerance) {
  const diff = Math.abs(expected - actual);
  const match = diff <= tolerance;
  
  return {
    match,
    expected,
    actual,
    diff
  };
}

// Function to test a specific case with the API
async function testCalculatorCase(testCase) {
  try {
    console.log(`\n==================================`);
    console.log(`TESTING API: ${testCase.name}`);
    console.log(`==================================`);
    
    // Call the API
    const response = await fetch('http://localhost:5000/api/calculator/calculate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(testCase.settings)
    });

    if (!response.ok) {
      throw new Error(`API responded with status: ${response.status}`);
    }

    const apiResult = await response.json();
    
    // Compare and verify
    const comparisonResults = compareResults(testCase.manualCalculation, apiResult);
    
    // Display results
    console.log("API Result:");
    console.log({
      yapp: apiResult.yapp,
      foldover: apiResult.foldover,
      coverWidth: apiResult.cover.width,
      coverHeight: apiResult.cover.height,
      linerWidth: apiResult.liner.width,
      linerHeight: apiResult.liner.height
    });
    
    console.log("\nManual Calculation:");
    console.log(testCase.manualCalculation);
    
    console.log("\nComparison Results:");
    for (const [key, value] of Object.entries(comparisonResults)) {
      console.log(`${key}: ${value.match ? "✓ MATCH" : "❌ MISMATCH"}`);
      if (!value.match) {
        console.log(`  Expected: ${value.expected}`);
        console.log(`  Actual: ${value.actual}`);
        console.log(`  Diff: ${value.diff}`);
      }
    }
    
    const testPassed = Object.values(comparisonResults).every(r => r.match);
    console.log(`\nTest Result: ${testPassed ? "✓ PASSED" : "❌ FAILED"}`);
    
    return testPassed;
  } catch (error) {
    console.error('Error testing calculator case:', error);
    return false;
  }
}

// Run all test cases
async function runAdditionalTests() {
  console.log("==================================");
  console.log("TESTING API ACCURACY WITH 10 NEW MEASUREMENTS");
  console.log("==================================");
  
  let passCount = 0;
  const results = [];
  
  for (let i = 0; i < additionalTestCases.length; i++) {
    const testCase = additionalTestCases[i];
    const result = await testCalculatorCase(testCase);
    results.push({ name: testCase.name, passed: result });
    
    if (result) passCount++;
  }
  
  // Show final summary
  console.log("\n==================================");
  console.log("FINAL API VERIFICATION RESULTS");
  console.log("==================================");
  
  for (const result of results) {
    console.log(`${result.passed ? "✓" : "❌"} ${result.name}`);
  }
  
  console.log(`\nPASSED: ${passCount}/${additionalTestCases.length} (${Math.round(passCount/additionalTestCases.length*100)}%)`);
  console.log("==================================");
}

// Run all tests
runAdditionalTests();