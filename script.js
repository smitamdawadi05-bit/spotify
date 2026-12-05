let dis = document.getElementsByClassName('dis');
let myAudio = document.querySelectorAll('.myAudio');
let img = document.getElementById('main')
let myBar = document.getElementById('myBar');
let song = document.querySelector('.song');
let btn1 = document.getElementById('btn1');
let playButton = document.getElementById('myPlayBtn');
let currentIndex = -1;


    for (let i = 0; i < dis.length; i++) {
    dis[i].addEventListener('click',function(){
        myAudio[i].play();
        console.log("clicked");
        currentIndex =  i;
        myprogress()
 })
    }

       btn1.addEventListener('click',()=>{

        let a = myAudio[currentIndex];
        myprogress()
        if(a.paused || a.currentTime <= 0)
        {
            a.play();
            playButton.classList.remove('fa-solid','fa-play')
            playButton.classList.add('fa-solid', 'fa-pause')
        }else{
            a.pause();
            playButton.classList.remove('fa-solid','fa-pause')
            playButton.classList.add('fa-solid' ,'fa-play')
            
        }
    })

    function myprogress()
    {
        let a = myAudio[currentIndex]

        a.addEventListener('timeupdate',()=>{
            
            let myInt = parseInt((a.currentTime / a.duration)*100);
            myBar.value = myInt;

            myBar.addEventListener('input',()=>{
                a.currentTime = parseInt((myBar.value * a.duration)/100);
            })
    })
    }
    
   
   