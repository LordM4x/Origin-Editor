import { BrowserWindow } from "electron";

export default class EditorWindowManager {
    private editorWindows: {[name: string]: BrowserWindow} = {};

    addEditorWindow(name: string, window: BrowserWindow): void {
        this.editorWindows[name] = window;
    }

    focusEditorWindow(name: string): void {
        if (this.editorWindows[name]) {
            this.editorWindows[name].focus();
        }
    }

    containsEditorWindow(name: string): boolean {
        return this.editorWindows[name] !== undefined;
    }

    checkForClosedWindows(): void {
        for (const name in this.editorWindows) {
            if (this.editorWindows[name].isDestroyed()) {
                delete this.editorWindows[name];
            }
        }
    }
}