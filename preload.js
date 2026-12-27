const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('orvixDesktop', {
  minimize: () => ipcRenderer.invoke('win:minimize'),
  toggleMaximize: () => ipcRenderer.invoke('win:maximize'),
  close: () => ipcRenderer.invoke('win:close')
});