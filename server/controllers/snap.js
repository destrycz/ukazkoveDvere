let snap7 = require('node-snap7');
//let snap = require('napi-snap7');
let client = new snap7.S7Client();
exports.client = client;





exports.cmdCL = function () {
    if(!client.Connected ){client.ConnectTo('192.168.0.2', 0, 1);}
   // console.log('Connect to', res);
    client.WriteArea(0x84, 2, 4, 1, 0x01, new Buffer('1'), () => {
        console.log("Prikaz: CL");
    })

}



exports.cmdDL = function () {
    try{
    if(!client.Connected ){client.ConnectTo('192.168.0.2', 0, 1);}
   // console.log('Connect to', res);
    client.WriteArea(0x84, 2, 7, 1, 0x01, new Buffer('1'), () => {
        console.log("Prikaz: DL");
    })
}
catch(err){
    console.log(err);
}

}



exports.cmdOL = function () {

    if(!client.Connected ){client.ConnectTo('192.168.0.2', 0, 1);}
   // console.log('Connect to', res);
    client.WriteArea(0x84, 2, 5, 1, 0x01, new Buffer('1'), () => {
        console.log("Prikaz: OL");

    });
}
exports.inputTest = function () {
    let ar = new Array(0, 0, 0, 1, 0, 1, 1, 1, 0, 1);

    return ar;
}

exports.readInputs = function () {
    if(!client.Connected ){client.ConnectTo('192.168.0.2', 0, 1);}
    client.ReadArea(0x84, 2, 13, 1, 0x02, (err, data) => {
        if (err) return console.log(client.ErrorText(err));
        console.log("Data: ", data.toJSON().data[0]);
        return data.toJSON().data[0];
    })
}

exports.readBit = function (dbNum, Boff, b, bRes) {
    client.ConnectTo('192.168.1.12', 0, 1, async function (err) {
        if (err) {
            return console.log(' >> Connection failed. Code #' + err + ' - ' + s7client.ErrorText(err));
        }
        const buffer = Buffer.from[1];
        client.DBWrite(dbNum, Boff, b, buffer);

        await init(dbNum, Boff, bInitDone)
            .then((succ) => {
                console.log(succ);
            })
            .catch((err) => {
                console.log(err);
            })
            .finally(() => {
                console.log('Error during handshake.');
            })


    });
}

async function init(dbNum, Boff, bRes) {
    return new Promise((resolve, reject) => {

        const timeout = setTimeout(() => {
            console.log('timeout');
            clearTimeout(timeout);
            clearInterval(interval);
            reject('timer run out')
        }, 1000)

        const interval = setInterval(() => {
            let res = client.DBRead(dbNum, Boff, bRes, function () {
                return console.log("read");
                console.log('iteration');
            })

            if (res === true) {
                clearInterval(interval);
                clearTimeout(timeout);
                resolve();
                return;
            }
        }, 250);
    })
}


exports.scaEnable = function () {
    if(!client.Connected ){client.ConnectTo('192.168.0.2', 0, 1);}
    if( client.Connected){console.log('Connect to');}
    client.WriteArea(0x84, 1, 48, 1, 0x01, new Buffer('1'), () => {
        console.log("Prikaz: SCA Enable");


    })
}

exports.scaDisable = function () {
    if(!client.Connected ){client.ConnectTo('192.168.0.2', 0, 1);}
   // console.log('Connect to', res);

    client.WriteArea(0x84, 1, 48, 1, 0x01, new Buffer('\0'), () => {
        console.log("Prikaz: SCA Disable");
    })
}



exports.sensorEnable = function () {
    if(!client.Connected ){client.ConnectTo('192.168.0.2', 0, 1);}
   // console.log('Connect to', res);
    client.WriteArea(0x84, 1, 49, 1, 0x01, new Buffer('1'), () => {
        console.log("Prikaz: Sensor Enable");

    })
}

exports.sensorDisable = function () {
    if(!client.Connected ){client.ConnectTo('192.168.0.2', 0, 1);}
   // console.log('Connect to', res);
    client.WriteArea(0x84, 1, 49, 1, 0x01, new Buffer('\0'), () => {
        console.log("Prikaz: Sensor Disable");

    })
}

exports.erEnable = function () {
    if(!client.Connected ){client.ConnectTo('192.168.0.2', 0, 1);}
   // console.log('Connect to', res);
    client.WriteArea(0x84, 1, 50, 1, 0x01, new Buffer('1'), () => {
        console.log("Prikaz: Key nearby enable");
    })
}
exports.erDisable = function () {
    if(!client.Connected ){client.ConnectTo('192.168.0.2', 0, 1);}
  //  console.log('Connect to', res);
    client.WriteArea(0x84, 1, 50, 1, 0x01, new Buffer('\0'), () => {
        console.log("Prikaz: Key nearby Disable");
    })
}








exports.connect = async function () {
    if (this.isConnected()) return Promise.reject(new Error(`Already connected to ${this.opts.name}`));
    debug(`Connecting to ${this.opts.name} on ${this.opts.host}:${this.opts.port}, Rack=${this.opts.rack} Slot=${this.opts.slot}`);

    return (isIPv4(this.opts.host) ? Promise.resolve(this.opts.host) : client.dnsLookup(this.opts.host))
        .then(ip => new Promise((resolve, reject) => {
            this.client.ConnectTo(ip, this.opts.rack, this.opts.slot, (err) => {
                if (err) {
                    err = this.client.ErrorText(err).trim();
                    debug(`Connect-Error: ${err}`);
                    this.emit('connect_error', err);
                    return reject(err);
                }
                this._setupAliveCheck();
                debug(`Connected to ${this.opts.name}`);
                resolve(this.getCpuInfo().then(cpuInfo => {
                    this.emit('connect', cpuInfo);
                    return cpuInfo
                }));
            });
        }));
}


exports.readMainState = function (socket) {
    let mainState = 0;
    
    setInterval(() => {
        console.log("interval")
        if(!client.Connected ){client.ConnectTo('192.168.0.2', 0, 1);}
        if(client.Connected){console.log("connected. ")}
         client.ReadArea(0x84, 2, 13, 1, 0x02, (err, data) => {
            if (err) {
                let resd = client.Disconnect();
                if(resd){client.ConnectTo('192.168.0.2', 0, 1);}
                return console.log(client.ErrorText(err));}
            console.log("Data: ", data.toJSON().data[0]);
            let mainState = data.toJSON().data[0];
            //mainState check 
            emitMainState(mainState);

        })
       // let mainState = 30;
        function emitMainState(mainState) {
            socket.emit('main-state', JSON.stringify(mainState), (response) => {
                if (!response) {
                    throw new Error('didnt receive response [event:main-state]')
                }
            })
        }
      //  let resd = client.Disconnect();
        //console.log("Disconnected",resd)
    }, 1007)
}

