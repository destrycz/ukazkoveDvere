const socket = io();


let scaState = JSON.parse(localStorage.getItem('settings-state-sca'));

let keyState = JSON.parse(localStorage.getItem('settings-state-key-nearby'));
let sensorEnabled = JSON.parse(localStorage.getItem('settings-state-sensor-enabled'));


document.addEventListener('DOMContentLoaded', () => {
    switchSet();
    function switchSet() {
        scaBtn = document.getElementById('SCA');
        keyBtn = document.getElementById('er');
        sensorEnabledBtn= document.getElementById('presenceSensor')

        if (scaState === null) {
            localStorage.setItem('settings-state-sca', true)
            scaState = true;
            scaBtn.checked = true;
        }

        if (keyState === null) {
            localStorage.setItem('settings-state-key-nearby', true)
            keyState = false;
            keyBtn.checked = false;
        }
        if (sensorEnabled === null) {
            localStorage.setItem('settings-state-sensor-enabled', true)
            sensorEnabled = false;
            sensorEnabledBtn.checked = false;
        }

        console.log('status SCA', scaState);
        console.log('status klic pobliz', keyState);
        console.log('status sensor pritomnosti povolen', sensorEnabled);
        socket.emit('sca-state',{scaState})
        socket.emit('keyNearby-state',{keyState})
        socket.emit('sensorEnabled-state',{sensorEnabled})
        if (scaState === true) {
            scaBtn.checked = true;
        }
        else {
            scaBtn.checked = false;
        }

        if (keyState === true) {
            keyBtn.checked = true;
        }
        else {
            keyBtn.checked = false;
        }
        if (sensorEnabled === true) {
            sensorEnabledBtn.checked = true;
        }
        else {
            sensorEnabledBtn.checked = false;
        }
    };

    localStorageSet();
    function localStorageSet() {
        scaBtn = document.getElementById('SCA');
        keyBtn = document.getElementById('er');
        sensorEnabledBtn = document.getElementById('presenceSensor');

        scaBtn.addEventListener('click', () => {
            if (scaBtn.checked) {
                localStorage.setItem('settings-state-sca', true)
                console.log('status SCA', true);
                socket.emit('sca-state',{scaState:true});
            } else {localStorage.setItem('settings-state-sca', false)
            console.log('status SCA', false);
            socket.emit('sca-state',{scaState:false});}
                
                
                
        })

        keyBtn.addEventListener('click', () => {
            
            if (keyBtn.checked) {
                localStorage.setItem('settings-state-key-nearby', true)
                console.log('status klic pobliz', true);
                socket.emit('keyNearby-state',{keyState:true});
            } else {localStorage.setItem('settings-state-key-nearby', false)
            console.log('status klic pobliz', false);
            socket.emit('keyNearby-state',{keyState:false});
        }
        })

        sensorEnabledBtn.addEventListener('click', () => {
            if (sensorEnabledBtn.checked) {
                localStorage.setItem('settings-state-sensor-enabled', true)
                console.log('status sensor pritomnosti povolen', true);
                socket.emit('settings-state-sensor-enabled',{sensorEnabled:true});
            } else {localStorage.setItem('settings-state-sensor-enabled', false)
            console.log('status sensor pritomnosti povolen', false);
            socket.emit('settings-state-sensor-enabled',{sensorEnabled:false});}
                
                
                
        })

    }
})


