/*
 * Test script to verify the mathematical accuracy of calculations in the UI
 * This is an updated version with correct selectors
 */

// Test cases with different combinations of settings
const testCases = [
  {
    name: "Standard Bible (Inches)",
    settings: {
      units: "inches",
      bibleWidth: 9.5,
      textBlockHeight: 9,
      spineThickness: 1.5,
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
    },
    expected: {
      yapp: "3/8\"",
      foldover: "3/16\"", 
      coverWidth: "10 5/8\"",
      coverHeight: "9 7/8\"",
      linerWidth: "10 1/4\"",
      linerHeight: "9 1/2\""
    }
  },
  {
    name: "Standard Bible (Millimeters)",
    settings: {
      units: "millimeters",
      bibleWidth: 240,
      textBlockHeight: 230,
      spineThickness: 38.1,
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
    },
    expected: {
      yapp: "9.5mm",
      foldover: "4.8mm", 
      coverWidth: "268.6mm",
      coverHeight: "258.6mm",
      linerWidth: "259.0mm",
      linerHeight: "249.0mm"
    }
  },
  {
    name: "Fixed Yapp Value (Inches)",
    settings: {
      units: "inches",
      bibleWidth: 9.5,
      textBlockHeight: 9,
      spineThickness: 1.5,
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
    },
    expected: {
      yapp: "1/2\"",
      foldover: "1/4\"",
      coverWidth: "11\"",
      coverHeight: "10 1/4\"",
      linerWidth: "10 1/2\"",
      linerHeight: "10\""
    }
  },
  {
    name: "Fixed Foldover Value (MM)",
    settings: {
      units: "millimeters",
      bibleWidth: 240,
      textBlockHeight: 230,
      spineThickness: 38.1,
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
    },
    expected: {
      yapp: "9.5mm",
      foldover: "6.0mm",
      coverWidth: "271.0mm",
      coverHeight: "261.0mm",
      linerWidth: "259.0mm",
      linerHeight: "249.0mm"
    }
  },
  {
    name: "Hinge Allowance Only (Inches)",
    settings: {
      units: "inches",
      bibleWidth: 9.5,
      textBlockHeight: 9,
      spineThickness: 1.5,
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
    },
    expected: {
      yapp: "3/8\"",
      foldover: "3/16\"",
      coverWidth: "10 3/4\"",
      coverHeight: "9 7/8\"",
      linerWidth: "10 3/8\"",
      linerHeight: "9 1/2\""
    }
  },
  {
    name: "Fudge Factor Only (MM)",
    settings: {
      units: "millimeters",
      bibleWidth: 240,
      textBlockHeight: 230,
      spineThickness: 38.1,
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
    },
    expected: {
      yapp: "9.5mm",
      foldover: "4.8mm",
      coverWidth: "274.9mm",
      coverHeight: "264.9mm",
      linerWidth: "265.4mm",
      linerHeight: "255.4mm"
    }
  },
  {
    name: "All Options Enabled (Inches)",
    settings: {
      units: "inches",
      bibleWidth: 9.5,
      textBlockHeight: 9,
      spineThickness: 1.5,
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
    },
    expected: {
      yapp: "1/2\"",
      foldover: "1/4\"",
      coverWidth: "11 3/8\"",
      coverHeight: "10 1/2\"",
      linerWidth: "10 7/8\"",
      linerHeight: "10 1/4\""
    }
  },
  {
    name: "Extreme Measurements (MM)",
    settings: {
      units: "millimeters",
      bibleWidth: 300,
      textBlockHeight: 350,
      spineThickness: 60,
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
    },
    expected: {
      yapp: "18.0mm",
      foldover: "10.8mm",
      coverWidth: "369.0mm",
      coverHeight: "424.3mm",
      linerWidth: "354.7mm",
      linerHeight: "392.7mm"
    }
  },
  {
    name: "Single Rib (Inches)",
    settings: {
      units: "inches",
      bibleWidth: 8,
      textBlockHeight: 10,
      spineThickness: 2,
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
    },
    expected: {
      yapp: "13/32\"",
      foldover: "5/32\"",
      coverWidth: "9 1/8\"",
      coverHeight: "11 1/8\"",
      linerWidth: "8 13/16\"",
      linerHeight: "10 13/16\""
    }
  },
  {
    name: "Zero Ribs (MM)",
    settings: {
      units: "millimeters",
      bibleWidth: 200,
      textBlockHeight: 180,
      spineThickness: 25,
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
    },
    expected: {
      yapp: "3.8mm",
      foldover: "1.7mm",
      coverWidth: "210.9mm",
      coverHeight: "190.9mm",
      linerWidth: "207.5mm",
      linerHeight: "187.5mm"
    }
  }
];

// Function to run UI tests in the browser
async function runImprovedUITests() {
  console.log("===== CALCULATOR UI ACCURACY TESTS (IMPROVED) =====");
  
  // Get references to key form elements using more specific and robust selectors
  const getElements = () => {
    // Unit selector
    const unitSelect = document.querySelector('select#unit-select');
    
    // Basic measurements
    const bibleWidthInput = document.querySelector('input#bible-width');
    const textHeightInput = document.querySelector('input#text-height');
    const spineThicknessInput = document.querySelector('input#spine-thickness');
    
    // Yapp settings
    const yappPercentageInput = document.querySelector('input#yappPercentage');
    const useFixedYappCheckbox = document.querySelector('input#use-fixed-yapp');
    const fixedYappSelect = document.querySelector('select#fixed-yapp');
    
    // Foldover settings
    const foldoverPercentageInput = document.querySelector('input#foldoverPercentage');
    const useFixedFoldoverCheckbox = document.querySelector('input#use-fixed-foldover');
    const fixedFoldoverSelect = document.querySelector('select#fixed-foldover');
    
    // Additional options
    const hingeAllowanceCheckbox = document.querySelector('input#hinge-allowance');
    const hingeAllowanceSelect = document.querySelector('select#hinge-allowance-value');
    const fudgeFactorCheckbox = document.querySelector('input#fudge-factor');
    const numberOfRibsInput = document.querySelector('input#number-of-ribs');
    
    // Results - find by text label then get the adjacent value
    const getResultValueByLabel = (label) => {
      const elements = Array.from(document.querySelectorAll('.bg-white span.text-sm'));
      const element = elements.find(el => el.textContent.includes(label));
      return element?.nextElementSibling?.textContent?.trim() || "";
    };
    
    // For Yapp and Foldover, they're in their own sections
    const yappResultText = document.querySelector('div.bg-leather-light span.font-medium');
    const foldoverResultText = document.querySelector('div.bg-leather-light:not(:first-of-type) span.font-medium');
    
    // Get all value spans in the cover dimensions section
    const coverValueSpans = Array.from(document.querySelectorAll('.bg-white:nth-of-type(1) span.font-medium'));
    const coverWidthSpan = coverValueSpans[0];
    const coverHeightSpan = coverValueSpans[1];
    
    // Get all value spans in the liner dimensions section
    const linerValueSpans = Array.from(document.querySelectorAll('.bg-white:nth-of-type(2) span.font-medium'));
    const linerWidthSpan = linerValueSpans[0];
    const linerHeightSpan = linerValueSpans[1];
    
    return {
      unitSelect,
      bibleWidthInput,
      textHeightInput,
      spineThicknessInput,
      yappPercentageInput,
      useFixedYappCheckbox,
      fixedYappSelect,
      foldoverPercentageInput,
      useFixedFoldoverCheckbox,
      fixedFoldoverSelect,
      hingeAllowanceCheckbox,
      hingeAllowanceSelect,
      fudgeFactorCheckbox,
      numberOfRibsInput,
      yappResultText,
      foldoverResultText,
      coverWidthSpan,
      coverHeightSpan,
      linerWidthSpan,
      linerHeightSpan
    };
  };
  
  // Helper for triggering events
  const triggerEvent = (element, eventType) => {
    if (!element) return;
    const event = new Event(eventType, { bubbles: true });
    element.dispatchEvent(event);
  };
  
  // Run a single test case
  const runTestCase = async (testCase) => {
    console.log(`\n----- Testing: ${testCase.name} -----`);
    
    // Get all form elements
    const elements = getElements();
    
    // Set units first
    if (elements.unitSelect) {
      elements.unitSelect.value = testCase.settings.units;
      triggerEvent(elements.unitSelect, 'change');
    
      // Wait for unit change to propagate
      await new Promise(resolve => setTimeout(resolve, 300));
    }
    
    // Set basic measurements
    if (elements.bibleWidthInput) {
      elements.bibleWidthInput.value = testCase.settings.bibleWidth;
      triggerEvent(elements.bibleWidthInput, 'input');
      triggerEvent(elements.bibleWidthInput, 'change');
    }
    
    if (elements.textHeightInput) {
      elements.textHeightInput.value = testCase.settings.textBlockHeight;
      triggerEvent(elements.textHeightInput, 'input');
      triggerEvent(elements.textHeightInput, 'change');
    }
    
    if (elements.spineThicknessInput) {
      elements.spineThicknessInput.value = testCase.settings.spineThickness;
      triggerEvent(elements.spineThicknessInput, 'input');
      triggerEvent(elements.spineThicknessInput, 'change');
    }
    
    // Set yapp settings
    if (elements.yappPercentageInput) {
      elements.yappPercentageInput.value = testCase.settings.yappPercentage;
      triggerEvent(elements.yappPercentageInput, 'input');
      triggerEvent(elements.yappPercentageInput, 'change');
    }
    
    if (elements.useFixedYappCheckbox) {
      elements.useFixedYappCheckbox.checked = testCase.settings.useFixedYapp;
      triggerEvent(elements.useFixedYappCheckbox, 'change');
    
      // Wait for checkbox change to propagate
      await new Promise(resolve => setTimeout(resolve, 200));
    }
    
    if (testCase.settings.useFixedYapp && elements.fixedYappSelect) {
      // For fixed yapp, set the dropdown value
      // This needs to be adapted based on actual options in the dropdown
      const fixedYappOptions = Array.from(elements.fixedYappSelect.options);
      const closestOption = fixedYappOptions.find(option => 
        parseFloat(option.value) === testCase.settings.fixedYappValue
      );
      
      if (closestOption) {
        elements.fixedYappSelect.value = closestOption.value;
        triggerEvent(elements.fixedYappSelect, 'change');
      } else {
        // If exact match not found, use a convenience button
        const buttons = document.querySelectorAll('button');
        const yappButtons = Array.from(buttons).filter(btn => 
          btn.textContent.includes('"') || btn.textContent.includes('mm')
        );
        
        if (testCase.settings.fixedYappValue === 0.25) {
          yappButtons[0]?.click();
        } else if (testCase.settings.fixedYappValue === 0.375) {
          yappButtons[1]?.click();
        } else if (testCase.settings.fixedYappValue === 0.5) {
          yappButtons[2]?.click();
        }
        
        await new Promise(resolve => setTimeout(resolve, 200));
      }
    }
    
    // Set foldover settings
    if (elements.foldoverPercentageInput) {
      elements.foldoverPercentageInput.value = testCase.settings.foldoverPercentage;
      triggerEvent(elements.foldoverPercentageInput, 'input');
      triggerEvent(elements.foldoverPercentageInput, 'change');
    }
    
    if (elements.useFixedFoldoverCheckbox) {
      elements.useFixedFoldoverCheckbox.checked = testCase.settings.useFixedFoldover;
      triggerEvent(elements.useFixedFoldoverCheckbox, 'change');
    
      // Wait for checkbox change to propagate
      await new Promise(resolve => setTimeout(resolve, 200));
    }
    
    if (testCase.settings.useFixedFoldover && elements.fixedFoldoverSelect) {
      // For fixed foldover, set the dropdown value
      // This needs to be adapted based on actual options in the dropdown
      const fixedFoldoverOptions = Array.from(elements.fixedFoldoverSelect.options);
      const closestOption = fixedFoldoverOptions.find(option => 
        parseFloat(option.value) === testCase.settings.fixedFoldoverValue
      );
      
      if (closestOption) {
        elements.fixedFoldoverSelect.value = closestOption.value;
        triggerEvent(elements.fixedFoldoverSelect, 'change');
      } else {
        // Try using the buttons
        const buttons = document.querySelectorAll('button');
        const foldoverButtons = Array.from(buttons).filter(btn => 
          (btn.textContent.includes('"') || btn.textContent.includes('mm')) &&
          !btn.textContent.includes('Export')
        );
        
        // Use the buttons that come after the yapp buttons
        if (testCase.settings.fixedFoldoverValue === 0.25) {
          foldoverButtons[3]?.click();
        } else if (testCase.settings.fixedFoldoverValue === 0.375) {
          foldoverButtons[4]?.click();
        } else if (testCase.settings.fixedFoldoverValue === 0.5) {
          foldoverButtons[5]?.click();
        }
        
        await new Promise(resolve => setTimeout(resolve, 200));
      }
    }
    
    // Set additional options
    if (elements.hingeAllowanceCheckbox) {
      elements.hingeAllowanceCheckbox.checked = testCase.settings.hingeAllowance;
      triggerEvent(elements.hingeAllowanceCheckbox, 'change');
    
      // Wait for checkbox change to propagate
      await new Promise(resolve => setTimeout(resolve, 200));
    }
    
    if (testCase.settings.hingeAllowance && elements.hingeAllowanceSelect) {
      // Set hinge allowance value from dropdown
      const hingeOptions = Array.from(elements.hingeAllowanceSelect.options);
      const closestOption = hingeOptions.find(option => 
        parseFloat(option.value) === testCase.settings.hingeAllowanceValue
      );
      
      if (closestOption) {
        elements.hingeAllowanceSelect.value = closestOption.value;
        triggerEvent(elements.hingeAllowanceSelect, 'change');
      }
    }
    
    if (elements.fudgeFactorCheckbox) {
      elements.fudgeFactorCheckbox.checked = testCase.settings.fudgeFactor;
      triggerEvent(elements.fudgeFactorCheckbox, 'change');
    }
    
    if (elements.numberOfRibsInput) {
      elements.numberOfRibsInput.value = testCase.settings.numberOfRibs;
      triggerEvent(elements.numberOfRibsInput, 'input');
      triggerEvent(elements.numberOfRibsInput, 'change');
    }
    
    // Give time for calculations to update
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Get the results
    const elements2 = getElements(); // Get a fresh reference
    const uiResults = {
      yapp: elements2.yappResultText?.textContent?.trim() || "",
      foldover: elements2.foldoverResultText?.textContent?.trim() || "",
      coverWidth: elements2.coverWidthSpan?.textContent?.trim() || "",
      coverHeight: elements2.coverHeightSpan?.textContent?.trim() || "",
      linerWidth: elements2.linerWidthSpan?.textContent?.trim() || "",
      linerHeight: elements2.linerHeightSpan?.textContent?.trim() || ""
    };
    
    // Compare with expected values
    console.log("UI Results:");
    console.log(uiResults);
    console.log("\nExpected Results:");
    console.log(testCase.expected);
    
    // Check if values match
    const matches = {
      yapp: uiResults.yapp === testCase.expected.yapp,
      foldover: uiResults.foldover === testCase.expected.foldover,
      coverWidth: uiResults.coverWidth === testCase.expected.coverWidth,
      coverHeight: uiResults.coverHeight === testCase.expected.coverHeight,
      linerWidth: uiResults.linerWidth === testCase.expected.linerWidth,
      linerHeight: uiResults.linerHeight === testCase.expected.linerHeight
    };
    
    // Display test outcome
    console.log("\nTest Results:");
    for (const [key, match] of Object.entries(matches)) {
      console.log(`${key}: ${match ? "✓ MATCHED" : "❌ MISMATCH"}`);
      if (!match) {
        console.log(`  Expected: ${testCase.expected[key]}`);
        console.log(`  Actual  : ${uiResults[key]}`);
      }
    }
    
    const passed = Object.values(matches).every(m => m);
    console.log(`\nTest ${passed ? "PASSED" : "FAILED"}`);
    
    return passed;
  };
  
  // Run all test cases
  const runAllTests = async () => {
    let passCount = 0;
    const results = [];
    
    for (let i = 0; i < testCases.length; i++) {
      const testCase = testCases[i];
      const passed = await runTestCase(testCase);
      
      results.push({ name: testCase.name, passed });
      if (passed) passCount++;
      
      // Wait between tests
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    
    // Display final results
    console.log("\n===== FINAL RESULTS =====");
    results.forEach(result => {
      console.log(`${result.passed ? "✓" : "❌"} ${result.name}`);
    });
    
    console.log(`\nPASSED: ${passCount}/${testCases.length} (${Math.round(passCount/testCases.length*100)}%)`);
  };
  
  // Start the tests
  await runAllTests();
  return "All tests completed!";
}

console.log("Improved calculator UI test script loaded. Run runImprovedUITests() in the console to start tests.");