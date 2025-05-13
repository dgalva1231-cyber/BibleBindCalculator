import fetch from 'node-fetch';

// Define test cases with different combinations of settings
const testCases = [
  {
    name: "Standard Bible (Inches)",
    settings: {
      units: "inches",
      measurements: {
        bibleWidth: 9.5,
        textBlockHeight: 9,
        spineThickness: 1.5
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
    expected: {
      yapp: 0.375,
      foldover: 0.1875, 
      coverWidth: 10.625,
      coverHeight: 9.875,
      linerWidth: 10.25,
      linerHeight: 9.75
    }
  },
  {
    name: "Standard Bible (Millimeters)",
    settings: {
      units: "millimeters",
      measurements: {
        bibleWidth: 240,
        textBlockHeight: 230,
        spineThickness: 38.1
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
    expected: {
      yapp: 9.525,
      foldover: 4.7625, 
      coverWidth: 268.575,
      coverHeight: 258.575,
      linerWidth: 259.05,
      linerHeight: 249.05
    }
  },
  {
    name: "Fixed Yapp Value (Inches)",
    settings: {
      units: "inches",
      measurements: {
        bibleWidth: 9.5,
        textBlockHeight: 9,
        spineThickness: 1.5
      },
      settings: {
        yappPercentage: 25,
        useFixedYapp: true,
        fixedYappValue: 0.5,
        foldoverPercentage: 50,
        useFixedFoldover: false,
        fixedFoldoverValue: 0,
        hingeAllowance: false,
        hingeAllowanceValue: 0,
        fudgeFactor: false,
        numberOfRibs: 3
      }
    },
    expected: {
      yapp: 0.5,
      foldover: 0.25,
      coverWidth: 11,
      coverHeight: 10.25,
      linerWidth: 10.5,
      linerHeight: 10
    }
  },
  {
    name: "Fixed Foldover Value (MM)",
    settings: {
      units: "millimeters",
      measurements: {
        bibleWidth: 240,
        textBlockHeight: 230,
        spineThickness: 38.1
      },
      settings: {
        yappPercentage: 25,
        useFixedYapp: false,
        fixedYappValue: 0,
        foldoverPercentage: 50,
        useFixedFoldover: true,
        fixedFoldoverValue: 6,
        hingeAllowance: false,
        hingeAllowanceValue: 0,
        fudgeFactor: false,
        numberOfRibs: 3
      }
    },
    expected: {
      yapp: 9.525,
      foldover: 6,
      coverWidth: 271.05,
      coverHeight: 261.05,
      linerWidth: 259.05,
      linerHeight: 249.05
    }
  },
  {
    name: "Hinge Allowance Only (Inches)",
    settings: {
      units: "inches",
      measurements: {
        bibleWidth: 9.5,
        textBlockHeight: 9,
        spineThickness: 1.5
      },
      settings: {
        yappPercentage: 25,
        useFixedYapp: false,
        fixedYappValue: 0,
        foldoverPercentage: 50,
        useFixedFoldover: false,
        fixedFoldoverValue: 0,
        hingeAllowance: true,
        hingeAllowanceValue: 0.125,
        fudgeFactor: false,
        numberOfRibs: 3
      }
    },
    expected: {
      yapp: 0.375,
      foldover: 0.1875,
      coverWidth: 10.75,
      coverHeight: 9.875,
      linerWidth: 10.375,
      linerHeight: 9.75
    }
  },
  {
    name: "Fudge Factor Only (MM)",
    settings: {
      units: "millimeters",
      measurements: {
        bibleWidth: 240,
        textBlockHeight: 230,
        spineThickness: 38.1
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
        fudgeFactor: true,
        numberOfRibs: 3
      }
    },
    expected: {
      yapp: 9.525,
      foldover: 4.7625,
      coverWidth: 274.925,
      coverHeight: 264.925,
      linerWidth: 265.4,
      linerHeight: 255.4
    }
  },
  {
    name: "All Options Enabled (Inches)",
    settings: {
      units: "inches",
      measurements: {
        bibleWidth: 9.5,
        textBlockHeight: 9,
        spineThickness: 1.5
      },
      settings: {
        yappPercentage: 25,
        useFixedYapp: true,
        fixedYappValue: 0.5,
        foldoverPercentage: 50,
        useFixedFoldover: true,
        fixedFoldoverValue: 0.25,
        hingeAllowance: true,
        hingeAllowanceValue: 0.125,
        fudgeFactor: true,
        numberOfRibs: 5
      }
    },
    expected: {
      yapp: 0.5,
      foldover: 0.25,
      coverWidth: 11.375,
      coverHeight: 10.5,
      linerWidth: 10.875,
      linerHeight: 10.25
    }
  },
  {
    name: "Extreme Measurements (MM)",
    settings: {
      units: "millimeters",
      measurements: {
        bibleWidth: 300,
        textBlockHeight: 350,
        spineThickness: 60
      },
      settings: {
        yappPercentage: 30,
        useFixedYapp: false,
        fixedYappValue: 0,
        foldoverPercentage: 60,
        useFixedFoldover: false,
        fixedFoldoverValue: 0,
        hingeAllowance: true,
        hingeAllowanceValue: 5,
        fudgeFactor: true,
        numberOfRibs: 7
      }
    },
    expected: {
      yapp: 18,
      foldover: 10.8,
      coverWidth: 368.95,
      coverHeight: 424.3,
      linerWidth: 354.7,
      linerHeight: 392.7
    }
  },
  {
    name: "Single Rib (Inches)",
    settings: {
      units: "inches",
      measurements: {
        bibleWidth: 8,
        textBlockHeight: 10,
        spineThickness: 2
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
        numberOfRibs: 1
      }
    },
    expected: {
      yapp: 0.40625,
      foldover: 0.15625,
      coverWidth: 9.125,
      coverHeight: 11.125,
      linerWidth: 8.8125,
      linerHeight: 10.8125
    }
  },
  {
    name: "Zero Ribs (MM)",
    settings: {
      units: "millimeters",
      measurements: {
        bibleWidth: 200,
        textBlockHeight: 180,
        spineThickness: 25
      },
      settings: {
        yappPercentage: 15,
        useFixedYapp: false,
        fixedYappValue: 0,
        foldoverPercentage: 45,
        useFixedFoldover: false,
        fixedFoldoverValue: 0,
        hingeAllowance: false, 
        hingeAllowanceValue: 0,
        fudgeFactor: false,
        numberOfRibs: 0
      }
    },
    expected: {
      yapp: 3.75,
      foldover: 1.6875,
      coverWidth: 210.875,
      coverHeight: 190.875,
      linerWidth: 207.5,
      linerHeight: 187.5
    }
  }
];

// Function to compare expected vs actual results with tolerance for floating point
function compareResults(expected, actual) {
  // Allow for small rounding differences (1/32 inch or 0.5mm)
  const TOLERANCE = 0.03125;
  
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
    const comparisonResults = compareResults(testCase.expected, apiResult);
    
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
    
    console.log("\nExpected Result:");
    console.log(testCase.expected);
    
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
async function runAllTests() {
  console.log("==================================");
  console.log("TESTING API ACCURACY WITH 10 CASES");
  console.log("==================================");
  
  let passCount = 0;
  const results = [];
  
  for (let i = 0; i < testCases.length; i++) {
    const testCase = testCases[i];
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
  
  console.log(`\nPASSED: ${passCount}/${testCases.length} (${Math.round(passCount/testCases.length*100)}%)`);
  console.log("==================================");
}

// Run all tests
runAllTests();