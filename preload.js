const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  selectImage: () => ipcRenderer.invoke('select-image'),
  saveCSS: (css) => ipcRenderer.invoke('save-css', css),
  saveHTML: (html) => ipcRenderer.invoke('save-html', html)
});
