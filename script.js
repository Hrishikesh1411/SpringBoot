const label = document.getElementById("myID");
const up = document.getElementById("myUP");
const down = document.getElementById("myDown");
const reset = document.getElementById("myReset");

let count = 0;

up.onclick = function(){
    count++;
    document.getElementById("myID").textContent = count;
}

down.onclick = function(){
    if(count > 0){
      count--;
    }
    document.getElementById("myID").textContent = count;
}

reset.onclick = function(){
    count =0;
    document.getElementById("myID").textContent = count;
}

function sayHello() {
 alert("Hello World");
}
const paragraph = document.querySelector(".info");
paragraph.style.color = "blue";

