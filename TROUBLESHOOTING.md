# Troubleshooting Guide

## Common Issues and Solutions

### ❌ "Failed to parse JSON" Error

**Symptoms**: The webview opens but shows "Failed to parse JSON" error message.

**Causes**:
1. No JSON file is open in the editor
2. The active editor switched to the webview panel before reading the JSON
3. The file contains invalid JSON syntax

**Solutions**:

#### Solution 1: Make sure a JSON file is open
1. Open a valid JSON file in VS Code
2. Click on the editor tab to make it active
3. Press `Ctrl+Shift+J` / `Cmd+Shift+J` again

#### Solution 2: Reload the extension (Latest version fixes this)
The latest version now captures the source editor before creating the panel. If you're still seeing this:
1. Make sure you've recompiled the extension: `npm run compile`
2. Press `Ctrl+R` / `Cmd+R` in the extension development window to reload

#### Solution 3: Validate your JSON
Use a JSON validator to check if your JSON is valid:
- [JSONLint](https://jsonlint.com/)
- Or in VS Code: Look for red squiggly lines in your JSON file

---

### ❌ Extension Doesn't Activate

**Symptoms**: Nothing happens when pressing `Ctrl+Shift+J` / `Cmd+Shift+J`.

**Solutions**:

1. **Check you're in the right window**
   - Make sure you're in the Extension Development Host window (the one that opened after pressing F5)
   - The original VS Code window won't have the extension loaded

2. **Check the extension is running**
   - In the main VS Code window, look for the debug toolbar
   - You should see "Extension Development Host" running
   - If not, press `F5` to start it

3. **Try the Command Palette**
   - Press `Ctrl+Shift+P` / `Cmd+Shift+P`
   - Type "Visualise JSON"
   - If the command doesn't appear, the extension isn't loaded

4. **Check for compilation errors**
   - Run `npm run compile` in the terminal
   - Look for any TypeScript errors

---

### ❌ Webview is Blank/White

**Symptoms**: The panel opens but shows a blank white or black screen.

**Solutions**:

1. **Build the webview**
   ```bash
   cd webview
   npm run build
   ```

2. **Check the dist folder exists**
   ```bash
   ls webview/dist/
   ```
   You should see: `index.js`, `index.css`, `index.html`

3. **Check browser console**
   - In the webview panel, press `Ctrl+Shift+I` / `Cmd+Option+I`
   - Check the Console tab for JavaScript errors

4. **Reload the window**
   - Press `Ctrl+R` / `Cmd+R` in the Extension Development Host window

---

### ❌ "No active editor" Error

**Symptoms**: Error message "No active editor" appears.

**Solutions**:

1. **Open a file first**
   - Make sure you have a JSON file open
   - The editor tab should be visible and active

2. **Click on the editor**
   - Click somewhere in the JSON file before pressing the shortcut
   - This ensures the editor is active

---

### ❌ Changes Don't Appear

**Symptoms**: You made code changes but they don't show up.

**Solutions**:

1. **For extension code changes**:
   ```bash
   npm run compile
   ```
   Then press `Ctrl+R` / `Cmd+R` in the Extension Development Host window

2. **For webview code changes**:
   ```bash
   cd webview
   npm run build
   ```
   Then press `Ctrl+R` / `Cmd+R` in the Extension Development Host window

3. **For both** (recommended during development):
   ```bash
   # Terminal 1
   npm run watch

   # Terminal 2
   cd webview && npm run build
   ```

---

### ❌ Search Not Working

**Symptoms**: Typing in the search box doesn't filter results.

**Solutions**:

1. **Make sure you're in Tree view**
   - Search filtering works best in Tree view
   - Click the "🌲 Tree" button if needed

2. **Try different search terms**
   - Search is case-insensitive
   - Searches keys, values, and paths

3. **Clear and re-type**
   - Click the X button to clear
   - Type your search term again

---

### ❌ Graph View Nodes Overlap

**Symptoms**: In Graph view, nodes are all on top of each other.

**Solutions**:

1. **Zoom out**
   - Scroll down/pinch out to zoom out
   - The layout might be larger than the visible area

2. **Use the minimap**
   - Check the minimap in the bottom-right
   - Click and drag to navigate

3. **Try a smaller JSON**
   - Very large JSON files can have complex graphs
   - Try with a smaller sample first

---

### ❌ Copy Path Not Working

**Symptoms**: Clicking nodes doesn't copy the path.

**Solutions**:

1. **Check clipboard permissions**
   - VS Code needs clipboard access
   - Check your OS privacy settings

2. **Look for the notification**
   - A small notification should appear when you copy
   - Bottom-right corner: "Copied path: $.user.name"

3. **Try pasting**
   - Sometimes the notification doesn't show but it still worked
   - Press `Ctrl+V` / `Cmd+V` to paste

---

### ❌ Extension Crashes

**Symptoms**: The extension stops working or VS Code crashes.

**Solutions**:

1. **Check the Debug Console**
   - In the main VS Code window
   - View → Debug Console
   - Look for error messages

2. **Reduce JSON size**
   - Very large JSON files (>5MB) might cause issues
   - Try with a smaller sample

3. **Restart the extension**
   - Click the restart button in the debug toolbar
   - Or press `Shift+F5` then `F5`

---

### ❌ Can't Install Dependencies

**Symptoms**: `npm install` fails with errors.

**Solutions**:

1. **Update Node.js**
   ```bash
   node --version  # Should be v18 or higher
   ```

2. **Clear npm cache**
   ```bash
   npm cache clean --force
   rm -rf node_modules
   npm install
   ```

3. **Try yarn instead**
   ```bash
   yarn install
   ```

---

## Debug Checklist

If something isn't working, go through this checklist:

- [ ] Node.js is installed (v18+)
- [ ] All dependencies installed: `npm install` and `cd webview && npm install`
- [ ] Extension compiled: `npm run compile`
- [ ] Webview built: `cd webview && npm run build`
- [ ] `out/` folder exists with .js files
- [ ] `webview/dist/` folder exists with index.js, index.css, index.html
- [ ] Extension running: Pressed F5 in main VS Code window
- [ ] JSON file is open in Extension Development Host window
- [ ] JSON file is valid (no syntax errors)

---

## Getting Help

If you're still having issues:

1. **Check the Debug Console**
   - Main VS Code window → View → Debug Console
   - Look for error messages

2. **Check the Webview Developer Tools**
   - In the webview panel: `Ctrl+Shift+I` / `Cmd+Option+I`
   - Check Console tab for errors

3. **Review the logs**
   - Extension Host logs show extension errors
   - Webview console shows React errors

4. **Create an issue**
   - Include error messages
   - Include your VS Code version
   - Include a sample JSON that causes the issue

---

## Performance Tips

### For Large JSON Files

1. **Use Tree view instead of Graph**
   - Graph view can be slow with >1000 nodes
   - Tree view is more efficient

2. **Collapse sections you don't need**
   - Use the collapse all button
   - Manually expand only what you need

3. **Use search to focus**
   - Search will filter to just matching nodes
   - Reduces visible items

### For Deep Nesting

1. **Use search to jump to deep paths**
   - Search for the key you're looking for
   - It will auto-expand to show it

2. **Use copy path for navigation**
   - Copy the path you want to revisit
   - Use search to find it again later

---

## Known Limitations

1. **File Size**: Best performance with files <1MB
2. **Nesting Depth**: Very deep nesting (>50 levels) may have layout issues in Graph view
3. **Array Size**: Arrays with >10,000 items may be slow to render
4. **Auto-refresh**: May be sluggish with very large files

---

**Still having issues?** Check [GETTING_STARTED.md](GETTING_STARTED.md) for development setup.
