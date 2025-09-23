import { app, shell, BrowserWindow, ipcMain, Menu, dialog } from 'electron'
import path, { join } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import { nativeImage } from 'electron';
import fs from 'fs';
import os from 'os';
import EditorWindowManager from '../classes/EditorWindowManager';
import { randomUUID } from 'crypto';
import unzipper from 'unzipper';

let mainWindow: BrowserWindow | null = null;
let editorWindowManager: EditorWindowManager = new EditorWindowManager();
const icon = nativeImage.createFromPath(path.join(__dirname, '../../resources/Icon.png'));

function createWindow(): void {
  // Create the browser window.
  mainWindow = new BrowserWindow({
    title: 'Origin Datapack Maker',
    width: 900,
    height: 670,
    show: false,
    autoHideMenuBar: false,
    fullscreenable: true,
    titleBarStyle: 'customButtonsOnHover',
    ...(process.platform !== 'darwin' ? { titleBarOverlay: true } : {}),
    ...(process.platform === 'linux' ? { icon } : {}),
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false
    },
  });
  mainWindow.setMenu(getBaseWindowMenuBar());

  

  mainWindow.on('ready-to-show', () => {
    mainWindow?.show()
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  // HMR for renderer base on electron-vite cli.
  // Load the remote URL for development or the local html file for production.
  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

async function newEditorWindow(filePath: string, name: string): Promise<void> {
  if (editorWindowManager.containsEditorWindow(name)) {
    let makeNew = await openNewWindowOrFocusOld(name);
      if (!makeNew) {
        editorWindowManager.focusEditorWindow(name);
        return;
      }
  }
  let tEditorWindow = new BrowserWindow({
    title: `Editor - ${name}`,
    show: false,
    autoHideMenuBar: false,
    width: 1200,
    height: 800,
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false
    }
  });
  if (process.env.VITE_DEV_SERVER_URL) {
    tEditorWindow.loadURL(`${process.env.VITE_DEV_SERVER_URL}editor.html`);
  } else {
    tEditorWindow.loadFile(join(__dirname, "../renderer/editor.html"));
  }

  tEditorWindow.on('ready-to-show', () => {
    tEditorWindow.webContents.send('setFilePath', filePath);
    tEditorWindow.show();
    tEditorWindow.focus();
    tEditorWindow.maximize();
  });

  tEditorWindow.webContents.on('did-finish-load', () => { tEditorWindow.webContents.send('editor-init', { name, path: filePath }); });

}

async function openNewWindowOrFocusOld(name: string): Promise<boolean> {
  let tResponse = await dialog.showMessageBox(mainWindow as BrowserWindow, {
    type: 'info',
    title: 'Info',
    message: `Window with ${name} is already open, do you want to open a new one?`,
    buttons: ['Yes', 'No'],
  })

  return tResponse.response === 0 ? true : false;
}

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  // Set app user model id for windows
  electronApp.setAppUserModelId('com.electron')

  // Default open or close DevTools by F12 in development
  // and ignore CommandOrControl + R in production.
  // see https://github.com/alex8088/electron-toolkit/tree/master/packages/utils
  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  // IPC test
  ipcMain.on('ping', () => console.log('pong'))

  createWindow()

  app.on('activate', function () {
    // On macOS it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

// ipcMain.on('openDirectoryDialog', (_event, path) => {
//   dialog.showOpenDialog({ properties: ["openDirectory", "createDirectory", "openFile"], filters: [{name: ".zip", extensions: [".zip"]}] }).then(result => {});
  
// })

function openDirectoryDialog(window: BrowserWindow) {
  dialog.showOpenDialog(window, { properties: ["openDirectory", "createDirectory", "dontAddToRecent"], }).then(result => {
    if (!result.canceled && result.filePaths.length === 1) {
      mainWindow?.minimize();
      let tName = result.filePaths[0].split(/(\/|\\)/).pop() || `unnamed-${randomUUID().toString()}`;
      newEditorWindow(result.filePaths[0], tName);
    }
  });
}
async function openFileDialog(window: BrowserWindow) {
  let tResult = await dialog.showOpenDialog(window, { properties: ["openFile"], filters: [{name: ".zip", extensions: ["zip"]}] })
    if (!tResult.canceled && tResult.filePaths.length === 1) {
      let tName = tResult.filePaths[0].split(/(\/|\\)/).pop()?.replace(".zip", "") || `unnamed-${randomUUID().toString()}`;
      let tFolder = fs.mkdtempSync(path.join(os.tmpdir(), `origindatapack-${tName}`));
      let tZip = (tResult.filePaths[0]);
      await new Promise<void>((resolve, reject) => {
        fs.createReadStream(tZip)
          .pipe(unzipper.Extract({ path: tFolder }))
          .on('close', resolve)
          .on('error', reject);
      });
      mainWindow?.minimize();
      newEditorWindow(tFolder, tName);
    }
}


function getBaseWindowMenuBar(): Menu {
  let tMenu = Menu.buildFromTemplate([
    {
      label: 'File',
      submenu: [
        {
          label: 'Open Folder',
          click: () => {
            if (mainWindow) openDirectoryDialog(mainWindow);
          }
        },
        {
          label: 'Open from Zip File',
          click: () => {
            if (mainWindow) openFileDialog(mainWindow);
          }
        },
        { type: 'separator' },
        {
          label: 'Exit',
          role: 'quit'
        }
      ]
    }
  ]);
    return tMenu;
  }

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})



// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and require them here.
