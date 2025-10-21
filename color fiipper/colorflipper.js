var box=document.getElementById("box");
var btn=document.getElementById("btn");
var cname=document.getElementById("cname");

var color=[0,1,2,3,4,5,6,7,8,9,"A","B","C","D","E","F",];

// console.log(Math.floor(Math.random()*10));

function getcolor(){
    var rc=Math.floor(Math.random()*16);
    return color[rc];
}
function changecolor(){
    var c="#";
    for(var i=0;i<6;i++){
        c += getcolor();
    }
    box.style.backgroundColor=c;
    cname.innerText=c;
}
changecolor();
btn.addEventListener("click",changecolor);