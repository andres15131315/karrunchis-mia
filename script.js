const cover=document.querySelector(".cover");
const page=document.querySelector(".page");
const volver=document.getElementById("volver");

cover.addEventListener("click",()=>{

cover.classList.add("open");

setTimeout(()=>{

page.style.display="block";

},500);

});

volver.addEventListener("click",()=>{

page.style.display="none";

cover.classList.remove("open");

});

const hearts=document.querySelector(".hearts");

function crearCorazon(){

const heart=document.createElement("span");

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"%";

heart.style.animationDuration=(Math.random()*3+5)+"s";

heart.style.fontSize=(Math.random()*20+15)+"px";

hearts.appendChild(heart);

setTimeout(()=>{

heart.remove();

},8000);

}

setInterval(crearCorazon,400);