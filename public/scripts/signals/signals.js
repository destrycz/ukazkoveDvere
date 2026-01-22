const socket = io();
let arrs;
items = document.getElementsByClassName("item");

readInputs();

function inputs(arrInputs, elemClass) {
    console.log(arrInputs);
    
    items = document.getElementsByClassName(`${elemClass}`);
    

    for (let i = 0; i < 10; i++) {
        console.log("ledka",i);
        item = items[i].childNodes[1];
        if (arrInputs[i] === 10) {
            
            item.className = item.className.replace("green led", "red led");

        } else {
            item.className = item.className.replace("red led", "green led");
        }
    }
}

function readInputs() {
    
    setInterval(() => {
        
         
        
        socket.emit('read-inputs', null, (response) => {
            if (!response || response.status === false) {
                console.log("vstupy nacteny",false);
                return;;

            } else {
                console.log("vstupy nacteny",response.data);
                arrs = response.data;
                console.log("hello");
                inputs(arrs[0], 'item');
            }
        });


    }, 2000);

}