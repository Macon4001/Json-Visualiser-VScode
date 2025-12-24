# Getting Started with JSON Visualiser

## Testing the Extension

### 1. Open in VS Code
Open this folder in VS Code:
```bash
code .
```

### 2. Run the Extension
Press `F5` to launch a new VS Code window with the extension loaded.

### 3. Try It Out
In the new window:
1. Open the included `sample.json` file
2. Press `Ctrl+Shift+J` (or `Cmd+Shift+J` on Mac)
3. The JSON Visualiser panel will open

### 4. Explore Features

#### Tree View
- Click arrows to expand/collapse nodes
- Click any node to copy its JSON path
- Use the search box to filter
- Click expand all (⤢) or collapse all (⤡)

#### Graph View
- Click the "🔗 Graph" button to switch views
- Drag nodes to rearrange
- Scroll to zoom in/out
- Click and drag background to pan
- Click nodes to copy their paths
- Use the minimap in the bottom-right for navigation

#### Search
- Type in the search box to filter by keys, values, or paths
- Matching nodes will be highlighted and auto-expanded
- Click the X to clear search

## Development

### File Structure
```
json-visualiser/
├── src/                      # Extension source code
│   ├── extension.ts          # Entry point
│   └── JsonVisualiserPanel.ts # Webview controller
├── webview/                  # React application
│   ├── src/
│   │   ├── App.tsx          # Main component
│   │   ├── components/      # UI components
│   │   └── utils/           # Helper functions
│   └── dist/                # Built files
├── out/                     # Compiled extension
└── sample.json              # Test file
```

### Making Changes

#### Extension Code
1. Edit files in `src/`
2. Run `npm run compile` or `npm run watch`
3. Press `Ctrl+R` (or `Cmd+R`) in the debug window to reload

#### Webview Code
1. Edit files in `webview/src/`
2. Run `cd webview && npm run build`
3. Press `Ctrl+R` (or `Cmd+R`) in the debug window to reload

### Continuous Development
For faster development:
```bash
# Terminal 1: Watch extension code
npm run watch

# Terminal 2: Watch webview code
cd webview && npm run dev
```

Then just reload the debug window after changes.

## Testing with Your Own JSON

1. Open any JSON file in VS Code
2. Press `Ctrl+Shift+J` / `Cmd+Shift+J`
3. Or select JSON text and run the command

You can also use the Command Palette:
- Press `Ctrl+Shift+P` / `Cmd+Shift+P`
- Type "Visualise JSON"
- Press Enter

## Troubleshooting

### Extension doesn't activate
- Make sure you pressed `F5` to run in debug mode
- Check the Debug Console for errors

### Webview is blank
- Make sure you built the webview: `cd webview && npm run build`
- Check if `webview/dist/` contains `index.js` and `index.css`

### JSON doesn't parse
- Ensure your JSON is valid
- Try using a JSON validator first

### Changes not showing
- Press `Ctrl+R` / `Cmd+R` in the debug window
- Rebuild the extension or webview if needed

## Next Steps

### Features to Add
- Export graph as image
- Edit values inline
- Compare two JSON files
- Validate against JSON schema
- Format/prettify JSON
- Support for JSON Lines (.jsonl)
- Syntax highlighting in tree view
- Keyboard navigation

### Publishing
When ready to publish:
1. Update version in `package.json`
2. Update `CHANGELOG.md`
3. Create extension package: `vsce package`
4. Publish: `vsce publish`

See [VS Code Publishing Guide](https://code.visualstudio.com/api/working-with-extensions/publishing-extension)

## Resources

- [VS Code Extension API](https://code.visualstudio.com/api)
- [Webview API](https://code.visualstudio.com/api/extension-guides/webview)
- [React Flow Documentation](https://reactflow.dev/)

Happy coding! 🚀
