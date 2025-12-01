function showStatus(message, isError = false) {
  const status = document.getElementById('status');
  status.textContent = message;
  status.className = isError ? 'error' : 'success';
  status.style.display = 'block';
  setTimeout(() => {
    status.style.display = 'none';
  }, 3000);
}

async function executeScript(action) {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ['content.js']
    });
    
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: (action) => {
        if (typeof window.surveyAutoFiller !== 'undefined') {
          window.surveyAutoFiller(action);
        }
      },
      args: [action]
    });
    
    showStatus(`${action} completed!`);
  } catch (error) {
    showStatus(`Error: ${error.message}`, true);
  }
}

document.getElementById('fillPage1').addEventListener('click', () => {
  executeScript('fillPage1');
});

document.getElementById('fillPage2').addEventListener('click', () => {
  executeScript('fillPage2');
});

document.getElementById('fillPage3').addEventListener('click', () => {
  executeScript('fillPage3');
});

document.getElementById('fillAll').addEventListener('click', () => {
  executeScript('fillAll');
});
