let fsFrame = document.querySelectorAll(".countFrame span")[0];
let secFrame =  document.querySelectorAll(".countFrame span")[1];
let thirdFrame  = document.querySelectorAll(".countFrame span")[2];

let hour = 0;
let min = 0 ;
let second = 0;

setInterval( function(){
    second++;

      if(second == 60){
        second = 0;
        min++;
    }
    if(min == 60){
        min = 0;
        hour++;
    }

    if(hour == 24){
        hour = 0;
    }

    fsFrame.innerText = hour;
    secFrame.innerText = min;
    thirdFrame.innerText = second;

},1000);