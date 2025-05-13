import fetch from 'node-fetch';

// Single rib test case
const singleRibTest = {
  name: "Single Rib (Inches)",
  units: 'inches',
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
};

// Run test
async function debugTest() {
  // API call
  console.log("Making API call...");
  const response = await fetch('http://localhost:5000/api/calculator/calculate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(singleRibTest)
  });

  if (!response.ok) {
    console.error(`API error: ${response.status}`);
    return;
  }

  const apiResult = await response.json();
  
  // Print key values
  console.log("\nAPI RESULT:");
  console.log(`hubSpacing.start: ${apiResult.hubSpacing.start}`);
  console.log(`hubSpacing.interval: ${apiResult.hubSpacing.interval}`);
  
  // Calculate expected values manually
  console.log("\nMANUAL CALCULATION:");
  const textBlockHeight = singleRibTest.measurements.textBlockHeight;
  console.log(`Text block height: ${textBlockHeight}`);
  
  // According to our calculation logic for single rib:
  const expectedHubStart = textBlockHeight / 2;
  const expectedHubInterval = 0;
  
  console.log(`Expected hubStart: ${expectedHubStart}`);
  console.log(`Expected hubInterval: ${expectedHubInterval}`);
  
  // Compare
  console.log("\nCOMPARISON:");
  console.log(`hubStart match: ${Math.abs(apiResult.hubSpacing.start - expectedHubStart) < 0.001 ? "YES" : "NO"}`);
  console.log(`hubInterval match: ${Math.abs(apiResult.hubSpacing.interval - expectedHubInterval) < 0.001 ? "YES" : "NO"}`);
}

// Run test
debugTest();