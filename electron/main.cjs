const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
try {
    if (require('electron-squirrel-startup')) {
        app.quit();
    }
} catch (e) {
    // electron-squirrel-startup is optional
}

// Keep a global reference of the window object
let mainWindow = null;

// Determine if we're in development mode
const isDev = process.env.NODE_ENV === 'development' || !app.isPackaged;

// Get the library storage directory
function getLibraryDir() {
    // Use app.getPath('userData') for app-specific data
    // This is typically: ~/Library/Application Support/CozyHabitTracker on macOS
    // Or: %APPDATA%/CozyHabitTracker on Windows
    const userDataPath = app.getPath('userData');
    const libraryDir = path.join(userDataPath, 'library');

    // Ensure the directory exists
    if (!fs.existsSync(libraryDir)) {
        fs.mkdirSync(libraryDir, { recursive: true });
    }

    return libraryDir;
}

// Get the library file path
function getLibraryFilePath() {
    return path.join(getLibraryDir(), 'library.json');
}

function createWindow() {
    // Create the browser window.
    mainWindow = new BrowserWindow({
        width: 1400,
        height: 900,
        minWidth: 800,
        minHeight: 600,
        icon: path.join(__dirname, '../public/icon.png'),
        webPreferences: {
            preload: path.join(__dirname, 'preload.cjs'),
            nodeIntegration: false,
            contextIsolation: true,
            webSecurity: true,
        },
        show: false, // Don't show until ready
        titleBarStyle: 'hiddenInset', // macOS style
        backgroundColor: '#f5f0e8', // Match app background
    });

    // Load the app
    if (isDev) {
        // Development: load from Vite dev server
        mainWindow.loadURL('http://localhost:3010');
        // Open DevTools in development
        mainWindow.webContents.openDevTools();
    } else {
        // Production: load the built files
        mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
    }

    // Show window when ready to prevent visual flash
    mainWindow.once('ready-to-show', () => {
        mainWindow.show();
    });

    // Handle window closed
    mainWindow.on('closed', () => {
        mainWindow = null;
    });

    // Handle external links
    mainWindow.webContents.setWindowOpenHandler(({ url }) => {
        require('electron').shell.openExternal(url);
        return { action: 'deny' };
    });
}

// This method will be called when Electron has finished initialization
app.whenReady().then(() => {
    createWindow();

    // On macOS, re-create window when dock icon is clicked
    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow();
        }
    });
});

// Quit when all windows are closed, except on macOS
app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

// Handle any IPC messages from renderer
ipcMain.handle('get-app-version', () => {
    return app.getVersion();
});

ipcMain.handle('get-platform', () => {
    return process.platform;
});

// ========== Library File System Handlers ==========

// Get the library storage path
ipcMain.handle('get-library-path', () => {
    return getLibraryFilePath();
});

// Read library data from file
ipcMain.handle('read-library', async () => {
    try {
        const filePath = getLibraryFilePath();

        if (!fs.existsSync(filePath)) {
            // Return empty library if file doesn't exist
            return { trackers: [], folders: [] };
        }

        const data = fs.readFileSync(filePath, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Failed to read library:', error);
        return { trackers: [], folders: [] };
    }
});

// Write library data to file
ipcMain.handle('write-library', async (event, libraryData) => {
    try {
        const filePath = getLibraryFilePath();
        const jsonData = JSON.stringify(libraryData, null, 2);
        fs.writeFileSync(filePath, jsonData, 'utf-8');
        return { success: true };
    } catch (error) {
        console.error('Failed to write library:', error);
        return { success: false, error: error.message };
    }
});

// Security: prevent navigation to external URLs
app.on('web-contents-created', (event, contents) => {
    contents.on('will-navigate', (event, navigationUrl) => {
        const parsedUrl = new URL(navigationUrl);
        // Allow localhost for development
        if (parsedUrl.hostname !== 'localhost') {
            event.preventDefault();
        }
    });
});
