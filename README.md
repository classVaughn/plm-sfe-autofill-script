# PLM SFE Auto-Fill Script

A Chrome browser extension that automatically fills out survey forms for testing purposes.

## Features

- **Page-by-page filling**: Fill each survey page individually
- **Full automation**: Fill all pages in sequence with one click
- **Smart input detection**: Automatically detects radio buttons and textareas
- **Edge case handling**: Handles special cases where different options need to be selected

## Installation

1. Download or clone this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable **Developer mode** (toggle in the top-right corner)
4. Click **Load unpacked**
5. Select the folder containing this extension

## Usage

1. Navigate to the survey page
2. Click the extension icon in your browser toolbar
3. Choose an option:
   - **Fill Page 1** - Fills page 1 and navigates to page 2
   - **Fill Page 2** - Fills page 2 and navigates to page 3
   - **Fill Page 3** - Fills page 3 and clicks finish
   - **Fill All Pages** - Automatically fills all pages in sequence

## Survey Structure

The extension is configured to handle:

| Page | Tables | Fieldset | Notes |
|------|--------|----------|-------|
| 1 | 56 | fieldset[1] | Has edge cases for tables 2, 7, 10, 17, 19, 23, 25, 37 |
| 2 | 16 | fieldset[2] | No edge cases |
| 3 | 10 | fieldset[3] | No edge cases |

## Files

- `manifest.json` - Extension configuration
- `popup.html` - Extension popup UI
- `popup.js` - Popup button handlers
- `content.js` - Main auto-fill logic

## Disclaimer

This extension is intended for testing purposes only. Use responsibly and in accordance with the terms of service of any website you use it on.

## License

MIT License
