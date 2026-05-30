
const timer = document.getElementById("timer");

setInterval(()=>{
    let currdate = new Date();
    let min = currdate.getMinutes();
    let hour = currdate.getHours();
    let sec = currdate.getSeconds();

    timer.textContent = hour%13 + ":" + (min < 10 ? "0"+ min : min) + ":" + (sec < 10 ? "0"+ sec : sec) + " " + (hour >= 12 ? "PM" : "AM");
},1000)