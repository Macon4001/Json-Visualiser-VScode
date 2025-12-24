import * as vscode from 'vscode';
import { JsonVisualiserPanel } from './JsonVisualiserPanel';

export function activate(context: vscode.ExtensionContext) {
    console.log('JSON Visualiser extension is now active');

    // Register the command to open the visualiser
    let openCommand = vscode.commands.registerCommand('jsonVisualiser.open', () => {
        JsonVisualiserPanel.createOrShow(context.extensionUri);
    });

    // Register the command to refresh the visualiser
    let refreshCommand = vscode.commands.registerCommand('jsonVisualiser.refresh', () => {
        JsonVisualiserPanel.refresh();
    });

    context.subscriptions.push(openCommand, refreshCommand);

    // Auto-refresh when the active editor changes
    context.subscriptions.push(
        vscode.window.onDidChangeActiveTextEditor(() => {
            if (JsonVisualiserPanel.currentPanel) {
                JsonVisualiserPanel.refresh();
            }
        })
    );

    // Auto-refresh when document changes
    context.subscriptions.push(
        vscode.workspace.onDidChangeTextDocument((e) => {
            if (JsonVisualiserPanel.currentPanel &&
                vscode.window.activeTextEditor?.document === e.document) {
                JsonVisualiserPanel.refresh();
            }
        })
    );
}

export function deactivate() {}
