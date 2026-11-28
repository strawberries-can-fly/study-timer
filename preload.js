const { contextBridge, ipcRenderer } = require("electron");

// Exposes only the three window actions to the page, nothing else
contextBridge.exposeInMainWorld("winControls", {
  minimize: () => ipcRenderer.send("win:minimize"),
  maximize: () => ipcRenderer.send("win:maximize"),
  close: () => ipcRenderer.send("win:close"),
});
