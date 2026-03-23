const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const fs = require('fs');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1000,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true
    }
  });

  win.loadFile('index.html');
}

app.whenReady().then(createWindow);

ipcMain.handle('select-image', async () => {
  const result = await dialog.showOpenDialog({
    properties: ['openFile'],
    filters: [{ name: 'Images', extensions: ['png', 'jpg', 'jpeg'] }]
  });

  if (result.canceled) return null;

  const filePath = result.filePaths[0];
  const buffer = fs.readFileSync(filePath);
  return buffer.toString('base64');
});

ipcMain.handle('save-css', async (event, css) => {
  const result = await dialog.showSaveDialog({
    defaultPath: 'style.css'
  });

  if (result.canceled) return;

  fs.writeFileSync(result.filePath, css);
});

ipcMain.handle('save-html', async (event, html) => {
  const result = await dialog.showSaveDialog({
    defaultPath: 'index.html'
  });

  if (result.canceled) return;

  fs.writeFileSync(result.filePath, html);
});
