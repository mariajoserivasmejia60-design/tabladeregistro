const{app, BrowserWindow} = require('electron');

app.createWindow = function(){
    let win = new BrowserWindow({
        width: 800,
        height: 600,

    });

    win.loadFile('index.html');
}

app.whenReady().then(app.createWindow);

