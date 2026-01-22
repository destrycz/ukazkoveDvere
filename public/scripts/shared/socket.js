//Socket.IO client instance and vytvoření WebSocket connection k serveru
//ktera se importuje primo v .html
// <script src="/socket.io/socket.io.js"></script>
const socket = io();

//promenna pro data, které chces posilat
const payload = { mess: 'zamek', statusek: true };

//.emit metoda invokne event 'open-lock'
//pokud existuje listener na druhé straně, jinak err
//druhý parametr je pro data
//třetí je obsah callback funkce z druhé strany



// socket.emit("open-lock", payload, (response) => {
//     if (!response || response.status === false) {
//         console.log("nic, jsme v píči");
//         return;
//     }
//     console.log(response.mess); //od serveru: jj, oteviram power software
// });

//samozrejme muzes aj naopak, takze poslouchat v klientovi socket.on(event)
//a emitovat ze serveru

