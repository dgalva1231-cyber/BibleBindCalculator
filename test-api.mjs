// Test script for calculator API with millimeter measurements
import fetch from 'node-fetch';

// Test data with millimeter measurements
const millimeterData = {
  units: 'millimeters',
  measurements: {
    bibleWidth: 240,
    textBlockHeight: 230,
    spineThickness: 38.1 // 1.5" in mm
  },
  settings: {
    yappPercentage: 25,
    useFixedYapp: false,
    fixedYappValue: 0,
    foldoverPercentage: 50,
    useFixedFoldover: false,
    fixedFoldoverValue: 0,
    hingeAllowance: true,
    hingeAllowanceValue: 3.175, // 1/8" in mm
    fudgeFactor: true,
    numberOfRibs: 3
  }
};

// Now let's create a second test with hinge allowance disabled to compare
const secondTestData = {
  units: 'millimeters',
  measurements: {
    bibleWidth: 240,
    textBlockHeight: 230,
    spineThickness: 38.1 // 1.5" in mm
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
};

// Test 3: Mixed data with fixed values
const mixedTestData = {
  units: 'millimeters',
  measurements: {
    bibleWidth: 240,
    textBlockHeight: 230,
    spineThickness: 38.1 // 1.5" in mm
  },
  settings: {
    yappPercentage: 25,
    useFixedYapp: true, // Use fixed yapp
    fixedYappValue: 10, // 10mm fixed yapp
    foldoverPercentage: 50,
    useFixedFoldover: true, // Use fixed foldover
    fixedFoldoverValue: 5, // 5mm fixed foldover
    hingeAllowance: true,
    hingeAllowanceValue: 3.175, // 1/8" in mm
    fudgeFactor: true,
    numberOfRibs: 5
  }
};

async function testCalculatorAPI(testData, testName) {
  try {
    console.log(`\n=====================`);
    console.log(`RUNNING TEST: ${testName}`);
    console.log(`=====================`);
    
    const response = await fetch('http://localhost:5000/api/calculator/calculate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(testData)
    });

    if (!response.ok) {
      throw new Error(`API responded with status: ${response.status}`);
    }

    const data = await response.json();
    console.log('API Response:');
    console.log(JSON.stringify(data, null, 2));

    // Check for any null values in the response
    const nullCheck = JSON.stringify(data).includes('null');
    if (nullCheck) {
      console.error('WARNING: The response contains null values!');
    } else {
      console.log('SUCCESS: All values in the response are properly calculated (no null values).');
    }
    
    return !nullCheck;
  } catch (error) {
    console.error('Error testing API:', error);
    return false;
  }
}

// Execute all tests
async function runAllTests() {
  // Test 1: With hinge allowance and fudge factor
  const test1Result = await testCalculatorAPI(
    millimeterData, 
    "With Hinge Allowance and Fudge Factor"
  );
  
  // Test 2: Without hinge allowance and fudge factor
  const test2Result = await testCalculatorAPI(
    secondTestData, 
    "Without Hinge Allowance and Fudge Factor"
  );
  
  // Test 3: With fixed yapp and foldover values
  const test3Result = await testCalculatorAPI(
    mixedTestData, 
    "With Fixed Yapp and Foldover Values"
  );
  
  // Final result
  console.log("\n=====================");
  console.log("FINAL TEST RESULTS");
  console.log("=====================");
  console.log(`Test 1 (With Hinge/Fudge): ${test1Result ? "PASSED" : "FAILED"}`);
  console.log(`Test 2 (Without Hinge/Fudge): ${test2Result ? "PASSED" : "FAILED"}`);
  console.log(`Test 3 (Fixed Yapp/Foldover): ${test3Result ? "PASSED" : "FAILED"}`);
  console.log(`Overall Test Result: ${(test1Result && test2Result && test3Result) ? "PASSED" : "FAILED"}`);
}

// Run all tests
runAllTests();