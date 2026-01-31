const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
    // Get app version
    getAppVersion: () => ipcRenderer.invoke('get-app-version'),

    // Get platform info
    getPlatform: () => ipcRenderer.invoke('get-platform'),

    // Check if running in Electron
    isElectron: true,

    // Platform detection helpers
    platform: {
        isMac: process.platform === 'darwin',
        isWindows: process.platform === 'win32',
        isLinux: process.platform === 'linux',
    },

    // Library file system operations
    library: {
        // Get the library storage path
        getPath: () => ipcRenderer.invoke('get-library-path'),

        // Read library data from file
        read: () => ipcRenderer.invoke('read-library'),

        // Write library data to file
        write: (data) => ipcRenderer.invoke('write-library', data),
    }
});

// Log that preload script has been loaded
console.log('Preload script loaded successfully');
