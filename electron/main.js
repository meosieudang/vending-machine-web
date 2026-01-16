const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const serial = require('./serial');

function createWindow() {
  const win = new BrowserWindow({
    width: 500,
    height: 500,
    fullscreen: false, // kiosk
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
    },
  });
  // win.loadURL('http://localhost:3000');
  win.loadFile(path.join(__dirname, '../dist/index.html'));
  win.webContents.openDevTools();
}

ipcMain.handle('serial:list', async () => {
  return await serial.listPorts();
});

ipcMain.handle('serial:connect', async (_, path) => {
  return await serial.connectPort(path);
});

ipcMain.handle('serial:ping', async () => {
  return await serial.sendPing();
});

ipcMain.handle('serial:close', () => {
  serial.closePort();
  return true;
});

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
