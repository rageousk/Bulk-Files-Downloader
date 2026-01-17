# 📥 Bulk LMS File Downloader

A simple JavaScript snippet to batch download lecture slides and documents from LMS platforms (like Canvas, Blackboard, Moodle) directly from the browser console.

**Supports:** `.pdf`, `.doc`, `.docx`

---

## ⚠️ Pre-requisite: Browser Settings
To prevent your browser from opening a "Save As" popup for every single file (which will pause the script), you must temporarily **disable** the download prompt.

### 🟢 Chrome
1. Go to `chrome://settings/downloads`
2. Toggle **OFF**: "Ask where to save each file before downloading"

### 🔵 Edge
1. Go to `edge://settings/downloads`
2. Toggle **OFF**: "Ask me what to do with each download"

### 🦁 Brave
1. Go to `brave://settings/downloads`
2. Toggle **OFF**: "Ask where to save each file before downloading"

### 🦊 Firefox
1. Go to Settings (`about:preferences`)
2. Search for "Downloads"
3. Select **"Save files to [Downloads]"** (Ensure "Always ask you where to save files" is **unchecked**)

---

## 🚀 How to Use

1. Navigate to the course page containing the list of files.
2. Open **Developer Tools** (`F12` or `Ctrl + Shift + I`).
3. Click the **Console** tab.
4. **Unlock Pasting** (New Security Feature):
   - If you see a warning, type `allow pasting` and hit Enter.
5. Copy and paste the script from `script.js` into the console.
6. Hit **Enter**.

### Troubleshooting
* **"0 Files Found":** You might be inside an iframe. In the DevTools Console top bar, change the context dropdown from `top` to the relevant iframe (e.g., `tool_content`).
* **Downloads Stopping:** If the downloads stop halfway, refresh the page and increase the delay in the script (change `2000` to `3000` ms).
