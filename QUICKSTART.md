# 🚀 Quick Start - JSON Visualiser

## Ready to Run! ✅

The extension is **fully built** and ready to test.

**🎨 NEW: Stunning Graph Visualization!**
- Beautiful Lucide icons
- Vibrant gradient colors
- 75% more compact layout with Dagre
- Smooth animations and hover effects
- Modern glassmorphism design

See [GRAPH_IMPROVEMENTS.md](GRAPH_IMPROVEMENTS.md) for full details.

Just follow these steps:

---

## 1️⃣ Open in VS Code

```bash
code "/Users/admin/Documents/SourceFiles/Json Visualiser ext"
```

Or:
1. Open VS Code
2. File → Open Folder
3. Select the "Json Visualiser ext" folder

---

## 2️⃣ Launch the Extension

Press **`F5`** on your keyboard

This will:
- Start the extension in debug mode
- Open a new VS Code window with the extension loaded
- Show a debug toolbar at the top

**Alternative**: Click "Run → Start Debugging" from the menu

---

## 3️⃣ Test with Sample Data

In the **new window** that just opened:

### Method 1: Use the Sample File
1. Open the file explorer (Ctrl+Shift+E / Cmd+Shift+E)
2. Look for `sample.json` in the workspace
3. Click to open it
4. Press **`Ctrl+Shift+J`** (Windows/Linux) or **`Cmd+Shift+J`** (Mac)
5. The JSON Visualiser panel opens! 🎉

### Method 2: Use Any JSON
1. Open any JSON file
2. Press **`Ctrl+Shift+J`** / **`Cmd+Shift+J`**

### Method 3: Command Palette
1. Press **`Ctrl+Shift+P`** / **`Cmd+Shift+P`**
2. Type "Visualise JSON"
3. Press Enter

---

## 4️⃣ Explore the Features

### 🌲 Tree View (Default)
- **Expand/Collapse**: Click the ▶/▼ arrows
- **Copy Path**: Click any node to copy its JSON path
- **Search**: Type in the search box to filter
- **Expand All**: Click the ⤢ button
- **Collapse All**: Click the ⤡ button

### 🔗 Graph View
- **Switch View**: Click the "🔗 Graph" button
- **Move Nodes**: Click and drag any node
- **Zoom**: Scroll with mouse/trackpad
- **Pan**: Click and drag the background
- **Minimap**: Use the small map in bottom-right corner
- **Copy Path**: Click any node

### 🔍 Search & Filter
- Type anything in the search box
- Matches are highlighted and auto-expanded
- Works on keys, values, and paths
- Click X to clear

---

## 5️⃣ Try Your Own JSON

Create a new file or paste JSON:

```json
{
  "user": {
    "name": "John Doe",
    "age": 30,
    "hobbies": ["coding", "reading", "gaming"],
    "address": {
      "city": "San Francisco",
      "country": "USA"
    }
  },
  "active": true,
  "score": 95.5
}
```

Then press **`Ctrl+Shift+J`** / **`Cmd+Shift+J`**

---

## 🎨 What You'll See

### Tree View
```
▼ root: { 3 keys }
  ▼ user: { 4 keys }
    • name: "John Doe"
    • age: 30
    ▼ hobbies: [ 3 items ]
      • [0]: "coding"
      • [1]: "reading"
      • [2]: "gaming"
    ▼ address: { 2 keys }
      • city: "San Francisco"
      • country: "USA"
  • active: true
  • score: 95.5
```

### Graph View
```
       [root]
          |
       [user]
       /  |  \
  [name][age][hobbies]...
```

---

## 🔧 Stopping the Extension

To stop the debug session:
- Click the red square ⏹ in the debug toolbar
- Or press **`Shift+F5`**
- Or close the extension development window

---

## 🐛 Troubleshooting

### Issue: "Extension didn't activate"
**Fix**: Make sure you pressed F5 in the **main** VS Code window (not the extension development window)

### Issue: "Webview is blank"
**Fix**: The webview is already built! If you see a blank page, check the Debug Console for errors.

### Issue: "Can't find sample.json"
**Fix**: Make sure you opened the extension folder, not a parent folder

### Issue: "Command not found"
**Fix**:
1. Press Ctrl+Shift+P / Cmd+Shift+P
2. Type "Developer: Reload Window"
3. Try again

### Issue: "Invalid JSON error"
**Fix**: Your JSON might have syntax errors. Use a JSON validator first.

---

## 📚 Next Steps

### Want to Modify the Extension?
See [GETTING_STARTED.md](GETTING_STARTED.md) for development workflow

### Want to Publish?
See README.md section on publishing to VS Code Marketplace

### Want More Features?
See PROJECT_SUMMARY.md for ideas and roadmap

---

## 💡 Pro Tips

1. **Auto-refresh**: The visualiser automatically updates when you edit the JSON file
2. **Selection mode**: Select a portion of JSON and run the command to visualize just that part
3. **Dark mode**: The extension automatically matches your VS Code theme
4. **Keyboard first**: Use Tab to navigate, Enter to expand/collapse in tree view
5. **Large files**: For files >1MB, consider using tree view for better performance

---

## ✅ Success Checklist

- [ ] Opened folder in VS Code
- [ ] Pressed F5 to launch extension
- [ ] New VS Code window opened
- [ ] Opened sample.json
- [ ] Pressed Ctrl+Shift+J / Cmd+Shift+J
- [ ] JSON Visualiser panel appeared
- [ ] Tried tree view features
- [ ] Switched to graph view
- [ ] Tested search functionality
- [ ] Copied a JSON path

---

## 🎉 You're All Set!

The extension is **fully functional** and ready to use. Enjoy visualizing your JSON!

If you have questions, check:
- [README.md](README.md) - User documentation
- [GETTING_STARTED.md](GETTING_STARTED.md) - Developer guide
- [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) - Technical overview

---

**Happy JSON visualizing! 📊✨**
