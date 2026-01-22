const socket = io();


const STARTING_TIME_arr = [56, 1.0];
const DESIRED_TIME_arr = [72.0, 23];


let isOpen;
let dblLock = false;
let currentState = 0;

socket.on('main-state', (data) => {
    
    videoEle = document.getElementById("video-1");
    statusEle = document.getElementById("status");
    console.log(data);
    currentState = parseInt(data);

    if(videoEle.paused === true){

    switch (currentState) {
        case 10: 
        videoEle.currentTime = 43;
        isOpen = true
        console.log("Dvere otevreny")
        statusEle.innerHTML = "Dveře otevřeny";
        break;
        case 20:
            videoEle.currentTime = 52;
            isOpen = true;
            console.log("")
            statusEle.innerHTML = "Dveře zavřeny na 1 zub";
            break;
        case 30: 
        videoEle.currentTime = 56;
        videoEle.pause();
        isOpen = true
        console.log("Dvere dovreny",videoEle.currentTime)
        statusEle.innerHTML = "Dveře odemčeny, zavřeny";
        
            break;
        case 40: isOpen = false
            console.log("Dvere zamceny")
            statusEle.innerHTML = "Dveře zamčeny";
            videoEle.currentTime = 1;
            break;
        default:
            statusEle.innerHTML = "Neznamy stav dveri. Zkontrolujte vstupy PLC";
            throw new Error('Stav dveři neznamy');
    }
}
});




document.addEventListener("DOMContentLoaded", () => {

    const btn1 = document.getElementById("close");
    btn1.addEventListener("click", async function onClickedBtn() {
        if (!isOpen) {
            return;
        }
        disableButtons();
        btn1.classList.add("active");

        //
        
        await videoControlls("video-1", isOpen, STARTING_TIME_arr, DESIRED_TIME_arr);
        enableButtons();

        //

        
        btn1.classList.remove("active");
        isOpen = false;
      //  localStorage.setItem('lock-state', JSON.stringify({ isOpen: false }))
    });
    btn1.addEventListener('dblclick',async function onDblClickedBtn(){
        console.log("double lock", dblLock);
        disableButtons();
        btn1.classList.add("active");
        await videoControlls("video-1", isOpen, STARTING_TIME_arr, DESIRED_TIME_arr);
        enableButtons();
        dblLock = true;
        console.log("double lock", dblLock);
    })

    const btn2 = document.getElementById("open");
    btn2.addEventListener("click", async function onClickedBtn() {
        if (isOpen) {
            return;
        }
        btn2.classList.add("active");
        disableButtons();
        await videoControlls("video-1", isOpen, STARTING_TIME_arr, DESIRED_TIME_arr);
        enableButtons();
        btn2.classList.remove("active");
        isOpen = true;
       
    });

    function disableButtons() {
        btn1.disabled = true;
        btn2.disabled = true;
    }
    function enableButtons() {
        btn1.disabled = false;
        btn2.disabled = false;
    }

    async function videoControlls(wichVideo, isOpen, STARTING_TIME, DESIRED_TIME,) {
        const video = document.getElementById(`${wichVideo}`)
        if (isOpen === true) {
            await playVideo(video, STARTING_TIME[0], DESIRED_TIME[0]);

            socket.emit("close-lock", null, (response) => {
                if (!response || response.status === false) {
                    console.log("err on open-lock");
                    return;
                }
                console.log(response.mess); /
            });
            
            console.log('ende -> on true');
        }
        else if (isOpen === false){
        

            await playVideo(video, STARTING_TIME[1], DESIRED_TIME[1]);

            socket.emit("open-lock", null, (response) => {
                if (!response || response.status === false) {
                    console.log("err on close-lock");
                    
                    return;
                }
                
            
                
            });
           
            console.log('ende -> on false');
        }
        else if (dblLock === true){
            console.log("double looock");
            await playVideo(video, STARTING_TIME[1], DESIRED_TIME[1]);

            socket.emit("dbl-lock", null, (response) => {
                if (!response || response.status === false) {
                    console.log("err on dbl-lock");
                    
                    return;
                }})
        }
    }
    async function playVideo(video, startingTime, desiredTime) {
        
        return new Promise(resolve => {
            video.currentTime = startingTime;
            video.muted = true;
            video.playbackRate = 5;
            video.play();
            video.addEventListener("timeupdate", function onTimeUpdate() {
                if (video.currentTime >= desiredTime) {
                    video.pause();
                    video.removeEventListener("timeupdate", onTimeUpdate)
                    resolve();
                }
                console.log(video.currentTime);
            });
        })
    }
})




