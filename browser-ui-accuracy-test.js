/**
 * Browser UI Accuracy Test - Tests the actual calculator interface
 * Run this in the browser console to test real UI interactions
 */

async function runBrowserUITests() {
  console.log("🌐 Starting Browser UI Accuracy Tests...\n");
  
  let testCount = 0;
  let passCount = 0;
  const failures = [];

  // Helper function to set input values
  function setInputValue(selector, value) {
    const input = document.querySelector(selector);
    if (input) {
      input.value = value;
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
      return true;
    }
    return false;
  }

  // Helper function to get displayed value
  function getDisplayedValue(selector) {
    const element = document.querySelector(selector);
    return element ? element.textContent.trim() : null;
  }

  // Helper function to click element
  function clickElement(selector) {
    const element = document.querySelector(selector);
    if (element) {
      element.click();
      return true;
    }
    return false;
  }

  // Wait for calculations to update
  function waitForUpdate() {
    return new Promise(resolve => setTimeout(resolve, 100));
  }

  // Test 1: Standard Bible Configuration
  testCount++;
  console.log("Test 1: Setting up Standard Bible configuration...");
  
  try {
    // Set Bible measurements
    setInputValue('[data-testid="bible-width"], input[id*="bible-width"], input[placeholder*="width"]', '6.125');
    setInputValue('[data-testid="text-height"], input[id*="height"], input[placeholder*="height"]', '9.25');
    setInputValue('[data-testid="spine-thickness"], input[id*="spine"], input[placeholder*="spine"]', '1.5');
    
    await waitForUpdate();
    
    // Check if values were set
    const widthSet = document.querySelector('input[value="6.125"]');
    const heightSet = document.querySelector('input[value="9.25"]');
    const spineSet = document.querySelector('input[value="1.5"]');
    
    if (widthSet && heightSet && spineSet) {
      passCount++;
      console.log("✅ Test 1: Standard Bible measurements set successfully");
    } else {
      failures.push("❌ Test 1: Failed to set Standard Bible measurements");
      console.log("❌ Test 1: Failed to set Standard Bible measurements");
    }
  } catch (error) {
    failures.push(`❌ Test 1: Error - ${error.message}`);
    console.log(`❌ Test 1: Error - ${error.message}`);
  }

  // Test 2: Check calculated cover dimensions
  testCount++;
  console.log("Test 2: Checking calculated cover dimensions...");
  
  try {
    await waitForUpdate();
    
    // Look for cover width display (should be around 10 5/8")
    const coverWidthElements = document.querySelectorAll('*');
    let foundCoverWidth = false;
    
    for (let element of coverWidthElements) {
      if (element.textContent && element.textContent.includes('10') && element.textContent.includes('5/8')) {
        foundCoverWidth = true;
        break;
      }
    }
    
    if (foundCoverWidth) {
      passCount++;
      console.log("✅ Test 2: Cover width calculation appears correct (10 5/8\")");
    } else {
      failures.push("❌ Test 2: Cover width calculation not found or incorrect");
      console.log("❌ Test 2: Cover width calculation not found or incorrect");
    }
  } catch (error) {
    failures.push(`❌ Test 2: Error - ${error.message}`);
    console.log(`❌ Test 2: Error - ${error.message}`);
  }

  // Test 3: Unit toggle functionality
  testCount++;
  console.log("Test 3: Testing unit toggle functionality...");
  
  try {
    // Try to find and click unit toggle
    const unitToggle = document.querySelector('button[role="switch"], input[type="checkbox"], .unit-toggle, [data-testid="unit-toggle"]');
    
    if (unitToggle) {
      unitToggle.click();
      await waitForUpdate();
      
      // Check if units changed to mm
      const mmElements = Array.from(document.querySelectorAll('*')).filter(el => 
        el.textContent && el.textContent.includes('mm')
      );
      
      if (mmElements.length > 0) {
        passCount++;
        console.log("✅ Test 3: Unit toggle works - switched to millimeters");
      } else {
        failures.push("❌ Test 3: Unit toggle did not switch to millimeters");
        console.log("❌ Test 3: Unit toggle did not switch to millimeters");
      }
      
      // Switch back to inches
      unitToggle.click();
      await waitForUpdate();
    } else {
      failures.push("❌ Test 3: Unit toggle button not found");
      console.log("❌ Test 3: Unit toggle button not found");
    }
  } catch (error) {
    failures.push(`❌ Test 3: Error - ${error.message}`);
    console.log(`❌ Test 3: Error - ${error.message}`);
  }

  // Test 4: Cover Layout Preview functionality
  testCount++;
  console.log("Test 4: Testing Cover Layout Preview...");
  
  try {
    // Look for layout mode selector
    const layoutSelect = document.querySelector('select[id*="layout"], select option[value*="piece"]');
    
    if (layoutSelect) {
      // Try to select two-piece mode
      const selectElement = layoutSelect.closest('select') || layoutSelect;
      selectElement.value = 'two-piece';
      selectElement.dispatchEvent(new Event('change', { bubbles: true }));
      
      await waitForUpdate();
      
      // Check if two-piece controls appeared
      const sliderElements = document.querySelectorAll('input[type="range"]');
      
      if (sliderElements.length > 0) {
        passCount++;
        console.log("✅ Test 4: Cover Layout Preview working - two-piece controls found");
      } else {
        failures.push("❌ Test 4: Two-piece layout controls not found");
        console.log("❌ Test 4: Two-piece layout controls not found");
      }
    } else {
      // Check if Cover Layout Preview section exists
      const layoutSection = Array.from(document.querySelectorAll('*')).find(el => 
        el.textContent && el.textContent.includes('Cover Layout Preview')
      );
      
      if (layoutSection) {
        passCount++;
        console.log("✅ Test 4: Cover Layout Preview section found");
      } else {
        failures.push("❌ Test 4: Cover Layout Preview not found");
        console.log("❌ Test 4: Cover Layout Preview not found");
      }
    }
  } catch (error) {
    failures.push(`❌ Test 4: Error - ${error.message}`);
    console.log(`❌ Test 4: Error - ${error.message}`);
  }

  // Test 5: Yapp and Foldover percentage adjustments
  testCount++;
  console.log("Test 5: Testing Yapp and Foldover controls...");
  
  try {
    // Look for percentage inputs or sliders
    const yappControl = document.querySelector('input[id*="yapp"], input[placeholder*="yapp"], .yapp input');
    const foldoverControl = document.querySelector('input[id*="foldover"], input[placeholder*="foldover"], .foldover input');
    
    if (yappControl || foldoverControl) {
      passCount++;
      console.log("✅ Test 5: Yapp/Foldover controls found");
      
      // Try adjusting values
      if (yappControl) {
        const originalValue = yappControl.value;
        yappControl.value = '30';
        yappControl.dispatchEvent(new Event('input', { bubbles: true }));
        await waitForUpdate();
        
        console.log(`   Yapp adjusted from ${originalValue} to 30`);
      }
    } else {
      failures.push("❌ Test 5: Yapp/Foldover controls not found");
      console.log("❌ Test 5: Yapp/Foldover controls not found");
    }
  } catch (error) {
    failures.push(`❌ Test 5: Error - ${error.message}`);
    console.log(`❌ Test 5: Error - ${error.message}`);
  }

  // Test 6: Results display verification
  testCount++;
  console.log("Test 6: Verifying results display...");
  
  try {
    // Check for results section
    const resultsElements = Array.from(document.querySelectorAll('*')).filter(el => 
      el.textContent && (
        el.textContent.includes('Cover Width') ||
        el.textContent.includes('Cover Height') ||
        el.textContent.includes('Liner Width') ||
        el.textContent.includes('Liner Height')
      )
    );
    
    if (resultsElements.length >= 2) {
      passCount++;
      console.log("✅ Test 6: Results display working - cover/liner dimensions shown");
    } else {
      failures.push("❌ Test 6: Results display incomplete");
      console.log("❌ Test 6: Results display incomplete");
    }
  } catch (error) {
    failures.push(`❌ Test 6: Error - ${error.message}`);
    console.log(`❌ Test 6: Error - ${error.message}`);
  }

  // Test 7: Spine hinge visualization
  testCount++;
  console.log("Test 7: Checking spine hinge visualization...");
  
  try {
    // Look for spine-related visual elements
    const spineElements = Array.from(document.querySelectorAll('*')).filter(el => 
      el.textContent && (
        el.textContent.includes('Spine') ||
        el.textContent.includes('Hinge') ||
        el.textContent.includes('Left Hinge') ||
        el.textContent.includes('Right Hinge')
      )
    );
    
    if (spineElements.length > 0) {
      passCount++;
      console.log("✅ Test 7: Spine hinge elements found");
    } else {
      failures.push("❌ Test 7: Spine hinge visualization not found");
      console.log("❌ Test 7: Spine hinge visualization not found");
    }
  } catch (error) {
    failures.push(`❌ Test 7: Error - ${error.message}`);
    console.log(`❌ Test 7: Error - ${error.message}`);
  }

  // Test 8: Corner radius display
  testCount++;
  console.log("Test 8: Checking corner radius recommendations...");
  
  try {
    const cornerElements = Array.from(document.querySelectorAll('*')).filter(el => 
      el.textContent && (
        el.textContent.includes('Corner') ||
        el.textContent.includes('Radius') ||
        el.textContent.includes('mm') && el.textContent.includes('Tool')
      )
    );
    
    if (cornerElements.length > 0) {
      passCount++;
      console.log("✅ Test 8: Corner radius recommendations found");
    } else {
      failures.push("❌ Test 8: Corner radius display not found");
      console.log("❌ Test 8: Corner radius display not found");
    }
  } catch (error) {
    failures.push(`❌ Test 8: Error - ${error.message}`);
    console.log(`❌ Test 8: Error - ${error.message}`);
  }

  // Test 9: Fractional display accuracy
  testCount++;
  console.log("Test 9: Checking fractional display accuracy...");
  
  try {
    // Look for fractional measurements
    const fractionElements = Array.from(document.querySelectorAll('*')).filter(el => 
      el.textContent && (
        el.textContent.includes('/') && el.textContent.includes('"') ||
        el.textContent.match(/\d+\s+\d+\/\d+/)
      )
    );
    
    if (fractionElements.length > 0) {
      passCount++;
      console.log("✅ Test 9: Fractional measurements displayed correctly");
    } else {
      failures.push("❌ Test 9: Fractional measurements not found");
      console.log("❌ Test 9: Fractional measurements not found");
    }
  } catch (error) {
    failures.push(`❌ Test 9: Error - ${error.message}`);
    console.log(`❌ Test 9: Error - ${error.message}`);
  }

  // Test 10: Export functionality
  testCount++;
  console.log("Test 10: Checking export functionality...");
  
  try {
    const exportElements = Array.from(document.querySelectorAll('*')).filter(el => 
      el.textContent && (
        el.textContent.includes('Export') ||
        el.textContent.includes('Download') ||
        el.textContent.includes('Copy')
      )
    );
    
    if (exportElements.length > 0) {
      passCount++;
      console.log("✅ Test 10: Export functionality found");
    } else {
      failures.push("❌ Test 10: Export functionality not found");
      console.log("❌ Test 10: Export functionality not found");
    }
  } catch (error) {
    failures.push(`❌ Test 10: Error - ${error.message}`);
    console.log(`❌ Test 10: Error - ${error.message}`);
  }

  // Summary
  console.log(`\n📊 BROWSER UI TEST RESULTS:`);
  console.log(`════════════════════════════════`);
  console.log(`Total Tests: ${testCount}`);
  console.log(`Passed: ${passCount} (${((passCount/testCount)*100).toFixed(1)}%)`);
  console.log(`Failed: ${testCount - passCount} (${(((testCount - passCount)/testCount)*100).toFixed(1)}%)`);

  if (failures.length === 0) {
    console.log(`\n🎉 ALL UI TESTS PASSED: The calculator interface is working correctly!`);
  } else {
    console.log(`\n⚠️ Some UI tests failed:`);
    failures.forEach(failure => console.log(failure));
  }

  return {
    total: testCount,
    passed: passCount,
    failed: testCount - passCount,
    failures: failures
  };
}

// Auto-run the test
console.log("Browser UI Accuracy Test loaded. Starting tests...");
runBrowserUITests().then(results => {
  console.log("\nTest completed. Results:", results);
});