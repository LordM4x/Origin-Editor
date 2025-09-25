import { BrowserWindow, BrowserWindowConstructorOptions } from "electron";
import DatapackManager, { DatapackData } from "./datapack/Datapack";
import { nativeImage } from 'electron';
import path, { join } from "path";

export default class EditorWindowManager {
    private editorWindows: Map<String, EditorWindow> = new Map();
    
    addEditorWindow(name: string, window: EditorWindow): void {
        this.editorWindows.set(name, window);
    }
    
    focusEditorWindow(name: string): void {
        const window = this.editorWindows.get(name);
        if (window) {
            window.focus();
        }
    }
    
    containsEditorWindow(name: string): boolean {
        return this.editorWindows.has(name);
    }

    checkForClosedWindows(): void {
        for (const name in this.editorWindows) {
            if (this.editorWindows.get(name)?.isDestroyed()) {
                delete this.editorWindows[name];
            }
        }
    }

    //#region Sending IPC Messages
    private sendMessage(name: string, channel: string, ...args: any[]): void {
        let window = this.editorWindows.get(name);
        if (window) {
            window.webContents.send(channel, ...args);
        }
    }

    sendDatapack(name: string, datapack: DatapackData): void {
        this.sendMessage(name, "load-datapack", datapack);
    }
    
    
}

export class EditorWindow extends BrowserWindow {
    private static icon = nativeImage.createFromPath(path.join(__dirname, '../../resources/Icon.png'));
    private dataPack: DatapackManager | undefined;

    constructor(dataPack: DatapackManager) {
        let tIcon = EditorWindow.icon;
        let tOptions: BrowserWindowConstructorOptions = {
            title: 'Origin Datapack Maker',
            width: 900,
            height: 670,
            show: false,
            autoHideMenuBar: false,
            fullscreenable: true,
            titleBarStyle: 'customButtonsOnHover',
            ...(process.platform !== 'darwin' ? { titleBarOverlay: true } : {}),
            ...(process.platform === 'linux' ? { tIcon } : {}),
            webPreferences: {
              preload: join(__dirname, '../preload/index.js'),
              sandbox: false
            }
        };
        super(tOptions);
        this.updateDataPack(dataPack);
    }

    get DataPack(): DatapackManager {
        return this.dataPack? this.dataPack : new DatapackManager();
    }

    updateDataPack(dataPack: DatapackManager): void {
        this.dataPack = dataPack;
        this.webContents.send("load-datapack", dataPack);
    }
}