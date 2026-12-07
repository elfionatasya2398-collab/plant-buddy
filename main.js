require('electron-reload')(__dirname) // electron-reload
const { app, BrowserWindow } = require('electron');

function createWindow() {
    const window = new BrowserWindow({
        width: 320,
        height: 420,
        resizable: false,
        maximizable: false,
        fullscreenable: false,
        center: true,
        alwaysOnTop: true,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false
        }
    });

    window.loadFile("index.html");
    window.webContents.openDevTools();

};

app.whenReady().then(createWindow);
