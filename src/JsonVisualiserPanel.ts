import * as vscode from 'vscode';
import * as path from 'path';
import * as fs from 'fs';

export class JsonVisualiserPanel {
    public static currentPanel: JsonVisualiserPanel | undefined;
    private static readonly viewType = 'jsonVisualiser';

    private readonly _panel: vscode.WebviewPanel;
    private readonly _extensionUri: vscode.Uri;
    private _disposables: vscode.Disposable[] = [];
    private _sourceEditor: vscode.TextEditor | undefined;

    public static createOrShow(extensionUri: vscode.Uri) {
        // Capture the source editor BEFORE creating the panel
        const sourceEditor = vscode.window.activeTextEditor;
        const column = sourceEditor
            ? sourceEditor.viewColumn
            : undefined;

        // If we already have a panel, show it
        if (JsonVisualiserPanel.currentPanel) {
            JsonVisualiserPanel.currentPanel._sourceEditor = sourceEditor;
            JsonVisualiserPanel.currentPanel._panel.reveal(column);
            JsonVisualiserPanel.currentPanel._update();
            return;
        }

        // Otherwise, create a new panel
        const panel = vscode.window.createWebviewPanel(
            JsonVisualiserPanel.viewType,
            'JSON Visualiser',
            vscode.ViewColumn.Two,
            {
                enableScripts: true,
                retainContextWhenHidden: true,
                localResourceRoots: [
                    vscode.Uri.joinPath(extensionUri, 'webview', 'dist')
                ]
            }
        );

        JsonVisualiserPanel.currentPanel = new JsonVisualiserPanel(panel, extensionUri, sourceEditor);
    }

    public static refresh() {
        if (JsonVisualiserPanel.currentPanel) {
            // Update source editor to current active editor if it's a JSON file
            const activeEditor = vscode.window.activeTextEditor;
            if (activeEditor && activeEditor.document.languageId === 'json') {
                JsonVisualiserPanel.currentPanel._sourceEditor = activeEditor;
            }
            JsonVisualiserPanel.currentPanel._update();
        }
    }

    private constructor(panel: vscode.WebviewPanel, extensionUri: vscode.Uri, sourceEditor?: vscode.TextEditor) {
        this._panel = panel;
        this._extensionUri = extensionUri;
        this._sourceEditor = sourceEditor;

        // Set the webview's initial html content
        this._panel.webview.html = this._getHtmlForWebview(this._panel.webview);

        // Send initial data after a delay to ensure webview is ready
        this._update();

        // Listen for when the panel is disposed
        this._panel.onDidDispose(() => this.dispose(), null, this._disposables);

        // Handle messages from the webview
        this._panel.webview.onDidReceiveMessage(
            message => {
                switch (message.command) {
                    case 'copyPath':
                        vscode.env.clipboard.writeText(message.path);
                        vscode.window.showInformationMessage(`Copied path: ${message.path}`);
                        return;
                    case 'error':
                        vscode.window.showErrorMessage(message.message);
                        return;
                }
            },
            null,
            this._disposables
        );
    }

    private _update() {
        const webview = this._panel.webview;

        // Get the JSON data from the active editor
        const jsonData = this._getJsonData();

        // Send the JSON data to the webview
        // Use setTimeout to ensure webview is ready
        setTimeout(() => {
            webview.postMessage({
                command: 'updateJson',
                ...jsonData
            });
        }, 100);
    }

    private _getJsonData(): { success: boolean; data?: any; error?: string } {
        // Use the stored source editor, or fall back to active editor
        const editor = this._sourceEditor || vscode.window.activeTextEditor;

        console.log('_getJsonData called');
        console.log('- _sourceEditor:', this._sourceEditor?.document.fileName);
        console.log('- activeTextEditor:', vscode.window.activeTextEditor?.document.fileName);
        console.log('- using editor:', editor?.document.fileName);

        if (!editor) {
            console.log('ERROR: No editor found');
            return { success: false, error: 'No active editor' };
        }

        // Get selected text or entire document
        const selection = editor.selection;
        const text = selection.isEmpty
            ? editor.document.getText()
            : editor.document.getText(selection);

        console.log('- text length:', text.length);
        console.log('- first 100 chars:', text.substring(0, 100));

        if (!text.trim()) {
            console.log('ERROR: No content');
            return { success: false, error: 'No content to visualize' };
        }

        try {
            const parsed = JSON.parse(text);
            console.log('SUCCESS: JSON parsed');
            return { success: true, data: parsed };
        } catch (error) {
            console.log('ERROR: JSON parse failed:', error);
            return {
                success: false,
                error: `Invalid JSON: ${error instanceof Error ? error.message : 'Unknown error'}`
            };
        }
    }

    private _getHtmlForWebview(webview: vscode.WebviewPanel['webview']): string {
        // Local path to script and css for the webview
        const webviewDistPath = vscode.Uri.joinPath(this._extensionUri, 'webview', 'dist');

        // Check if built files exist, otherwise use development version
        const scriptUri = webview.asWebviewUri(vscode.Uri.joinPath(webviewDistPath, 'index.js'));
        const styleUri = webview.asWebviewUri(vscode.Uri.joinPath(webviewDistPath, 'index.css'));

        // Use a nonce to only allow specific scripts to be run
        const nonce = getNonce();

        return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src ${webview.cspSource} 'unsafe-inline'; script-src 'nonce-${nonce}';">
    <link href="${styleUri}" rel="stylesheet">
    <title>JSON Visualiser</title>
</head>
<body>
    <div id="root"></div>
    <script nonce="${nonce}" src="${scriptUri}"></script>
</body>
</html>`;
    }

    public dispose() {
        JsonVisualiserPanel.currentPanel = undefined;

        this._panel.dispose();

        while (this._disposables.length) {
            const x = this._disposables.pop();
            if (x) {
                x.dispose();
            }
        }
    }
}

function getNonce() {
    let text = '';
    const possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    for (let i = 0; i < 32; i++) {
        text += possible.charAt(Math.floor(Math.random() * possible.length));
    }
    return text;
}
