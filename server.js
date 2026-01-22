//pro vpuela do budoucna
//nodejs express framework setup
//importnes express
const snap7 = require('node-snap7');

const express = require('express');
//assignes express instanci do promenne
const app = express();
//pro praci s path knihovnou
const path = require('path');
//Socket setup
//importnes HTTP interface
const http = require('http');
//vytvoris HTTP server instanci na expressu, aby handloval req, res  
const server = http.createServer(app);
//importnes SocketIO Server jako SocketServer
const { Server: SocketServer } = require('socket.io');
//vytvoris novou instanci SocketServeru na predchozim HTTP serveru, ktery je attached na express
const io = new SocketServer(server);
const snap = require('./server/controllers/snap');
// const gpio = require('./server/controllers/pi-gpio')
//let gpio = require('./server/controllers/pi-gpio');
const client =  new snap7.S7Client();
//...pokud si na 192.168.0.110:8000 tak ...
app.use(express.static('./public'));

app.get('/', (req, res) => {
    const filePath = './public/views/tablet/tablet.html'
    const file = path.join(__dirname, filePath);
    res.sendFile(file);
    // res.status(200);
})
app.get('/signals', (req, res) => {
    const filePath = './public/views/signals/signals.html'
    const file = path.join(__dirname, filePath);
    res.sendFile(file);
    // res.status(200);
})
app.get('/settings', (req, res) => {
    const filePath = './public/views/settings/settings.html'
    const file = path.join(__dirname, filePath);
    res.sendFile(file);
    // res.status(200);
})



//lokace, ze které server servuje socketIO pokud si to klient requestne
app.get('/socket.io/socket.io.js', (req, res) => {
    res.sendFile(path.join(__dirname, '/node_modules/socket.io-client/dist/socket.io.js'));
});

//event, který se invokne pri úspěšném server-client handshaku
let prom = false;
io.on('connection', (socket) => {
    try {
        
        console.log('Socket connected:', socket.id);
      
        socket.on('open-lock', (payload, callback) => {
          
            console.log("oteviram");
            snap.cmdOL();
            
            callback({
                mess: "Zamek odemcen.",
                status: true
            })

        });
        socket.on('close-lock', (payload, callback) => {
           snap.cmdCL();
           
           
            console.log("Zamykam");
            
            callback({
                mess: "Zamek zamcen.",
                status: true
            })
        });



        socket.on('read-inputs',(payload,callback)=>{
           let latchState = snap.readInputs();
            console.log("ctu");
            callback:{
                data: latchState;
            }
            
        })
    
        snap.readMainState(socket);

        

        socket.on('sca-state',(data)=>{
            console.log("snap");
            if(data.scaState === true){
            snap.scaEnable();
            console.log("sca enabled");
            }
            else{
            snap.scaDisable();
                console.log("SCA disabled");
            }
                console.log(data);
        })
        socket.on('keyNearby-state',(data)=>{
            if(data.keyState === true){
                snap.erEnable();
                console.log("key nearby enabled");
                }
                else{
               snap.erDisable();
                    console.log("key nearby disabled");
                }
                    console.log(data);
    })
    socket.on('settings-state-sensor-enabled',(data)=>{
        if(data.sensorEnabled === true){
            snap.sensorEnable();
            console.log("Presence sensor enabled");
            }
            else{
           snap.sensorDisable();
                console.log("Presence sensor disabled");
            }
                console.log(data);
})
    socket.on('dbl-lock',()=>{
        snap.cmdDL();
        console.log('double lock command');
    })
        
        
        socket.on("disconnect", () => {
            snap.client.Disconnect();
            console.log('client disconnected', socket.id); 
        });
    }
    catch (err) {
        console.error(err);
    }
})

app.get('*', (req, res) => {
    res.redirect('/');
    // res.status(200);
})
//config
// const IP = '192.168.0.176';
const port = 8000;

server.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
