// Survey Auto-Filler Content Script

(function() {
  // Helper function to get element by XPath
  function getElementByXPath(xpath) {
    return document.evaluate(xpath, document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
  }

  // Helper function to click an element
  function clickElement(xpath) {
    const element = getElementByXPath(xpath);
    if (element) {
      element.click();
      return true;
    }
    console.log('Element not found:', xpath);
    return false;
  }

  // Helper function to fill textarea
  function fillTextarea(xpath, text = 'N/A') {
    const element = getElementByXPath(xpath);
    if (element) {
      element.value = text;
      element.dispatchEvent(new Event('input', { bubbles: true }));
      element.dispatchEvent(new Event('change', { bubbles: true }));
      return true;
    }
    return false;
  }

  // Helper function to add delay
  function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Page 1 edge cases - tables that need a different button (td[4] or td[3] instead of td[1])
  const page1EdgeCases = {
    2: 4,   // table[2] -> td[4]
    7: 4,   // table[7] -> td[4]
    10: 3,  // table[10] -> td[3]
    17: 4,  // table[17] -> td[4]
    19: 4,  // table[19] -> td[4]
    23: 4,  // table[23] -> td[4]
    25: 4,  // table[25] -> td[4]
    37: 4   // table[37] -> td[4]
  };

  // Fill Page 1 (56 tables in fieldset[1])
  async function fillPage1() {
    console.log('Starting to fill Page 1...');
    
    for (let i = 1; i <= 56; i++) {
      // Determine which td to click (edge cases use different positions)
      const tdPosition = page1EdgeCases[i] || 1;
      
      // Try radio button first
      const radioXPath = `/html/body/div[3]/div[2]/form/fieldset[1]/table[${i}]/tbody/tr/td[3]/table/tbody/tr/td[${tdPosition}]/input`;
      const radioElement = getElementByXPath(radioXPath);
      
      if (radioElement) {
        clickElement(radioXPath);
        console.log(`Clicked radio button in table ${i}, td[${tdPosition}]`);
      } else {
        // Try textarea if radio button doesn't exist
        const textareaXPath = `/html/body/div[3]/div[2]/form/fieldset[1]/table[${i}]/tbody/tr/td[3]/table/tbody/tr/td/textarea`;
        if (fillTextarea(textareaXPath)) {
          console.log(`Filled textarea in table ${i}`);
        } else {
          console.log(`No input found in table ${i}`);
        }
      }
      
      // Small delay to prevent overwhelming the page
      await delay(50);
    }
    
    console.log('Page 1 filling complete!');
  }

  // Click the "Next Page" button for Page 1
  function goToPage2() {
    const nextButtonXPath = '/html/body/div[3]/div[2]/form/fieldset[1]/p/a';
    if (clickElement(nextButtonXPath)) {
      console.log('Clicked Next button to go to Page 2');
      return true;
    }
    console.log('Could not find Next button for Page 1');
    return false;
  }

  // Fill Page 2 (16 tables in fieldset[2])
  async function fillPage2() {
    console.log('Starting to fill Page 2...');
    
    for (let i = 1; i <= 16; i++) {
      // No edge cases in Page 2, always use td[1]
      const radioXPath = `/html/body/div[3]/div[2]/form/fieldset[2]/table[${i}]/tbody/tr/td[3]/table/tbody/tr/td[1]/input`;
      const radioElement = getElementByXPath(radioXPath);
      
      if (radioElement) {
        clickElement(radioXPath);
        console.log(`Clicked radio button in table ${i}`);
      } else {
        // Try textarea if radio button doesn't exist
        const textareaXPath = `/html/body/div[3]/div[2]/form/fieldset[2]/table[${i}]/tbody/tr/td[3]/table/tbody/tr/td/textarea`;
        if (fillTextarea(textareaXPath)) {
          console.log(`Filled textarea in table ${i}`);
        } else {
          console.log(`No input found in table ${i}`);
        }
      }
      
      // Small delay to prevent overwhelming the page
      await delay(50);
    }
    
    console.log('Page 2 filling complete!');
  }

  // Click the "Next Page" button for Page 2
  function goToPage3() {
    const nextButtonXPath = '/html/body/div[3]/div[2]/form/fieldset[2]/p/a[2]';
    if (clickElement(nextButtonXPath)) {
      console.log('Clicked Next button to go to Page 3');
      return true;
    }
    console.log('Could not find Next button for Page 2');
    return false;
  }

  // Fill Page 3 (10 tables in fieldset[3])
  async function fillPage3() {
    console.log('Starting to fill Page 3...');
    
    for (let i = 1; i <= 10; i++) {
      // No edge cases in Page 3, always use td[1]
      const radioXPath = `/html/body/div[3]/div[2]/form/fieldset[3]/table[${i}]/tbody/tr/td[3]/table/tbody/tr/td[1]/input`;
      const radioElement = getElementByXPath(radioXPath);
      
      if (radioElement) {
        clickElement(radioXPath);
        console.log(`Clicked radio button in table ${i}`);
      } else {
        // Try textarea if radio button doesn't exist
        const textareaXPath = `/html/body/div[3]/div[2]/form/fieldset[3]/table[${i}]/tbody/tr/td[3]/table/tbody/tr/td/textarea`;
        if (fillTextarea(textareaXPath)) {
          console.log(`Filled textarea in table ${i}`);
        } else {
          console.log(`No input found in table ${i}`);
        }
      }
      
      // Small delay to prevent overwhelming the page
      await delay(50);
    }
    
    console.log('Page 3 filling complete!');
  }

  // Click the "Finish" button for Page 3
  function finishSurvey() {
    const finishButtonXPath = '/html/body/div[3]/div[2]/form/fieldset[3]/p/input';
    if (clickElement(finishButtonXPath)) {
      console.log('Clicked Finish button to complete survey');
      return true;
    }
    console.log('Could not find Finish button for Page 3');
    return false;
  }

  // Main function to handle different actions
  window.surveyAutoFiller = async function(action) {
    switch (action) {
      case 'fillPage1':
        await fillPage1();
        goToPage2();
        break;
      case 'fillPage2':
        await fillPage2();
        goToPage3();
        break;
      case 'fillPage3':
        await fillPage3();
        finishSurvey();
        break;
      case 'fillAll':
        await fillPage1();
        goToPage2();
        // Wait for page navigation/update
        await delay(1000);
        await fillPage2();
        goToPage3();
        // Wait for page navigation/update
        await delay(1000);
        await fillPage3();
        finishSurvey();
        break;
      default:
        console.log('Unknown action:', action);
    }
  };

  console.log('Survey Auto-Filler loaded!');
})();
