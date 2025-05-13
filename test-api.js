// Test script for calculator API with millimeter measurements
const fetch = require('node-fetch');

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

async function testCalculatorAPI() {
  try {
    const response = await fetch('http://localhost:5000/api/calculator/calculate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(millimeterData)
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
  } catch (error) {
    console.error('Error testing API:', error);
  }
}

// Execute the test
testCalculatorAPI();