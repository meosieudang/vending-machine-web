const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  listPorts: () => ipcRenderer.invoke('serial:list'),
  connectPort: (path) => ipcRenderer.invoke('serial:connect', path),
  ping: () => ipcRenderer.invoke('serial:ping'),
  closePort: () => ipcRenderer.invoke('serial:close'),
});
