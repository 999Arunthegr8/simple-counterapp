const Dcrbtn= document.getElementById("Dcrbtn");
const Rstbtn= document.getElementById("Rstbtn");
const Incrbtn= document.getElementById("Incrbtn");
const counter= document.getElementById("counter");

let count=0;

Incrbtn.onclick = function(){
    count++;
    counter.textContent= count;
}
Dcrbtn.onclick = function(){
    count--;
    counter.textContent= count;
}
Rstbtn.onclick = function(){
    count=0;
    counter.textContent= count;
}