// ===============================
// Typing Animation
// ===============================

const words = [
    "AI & Data Science Student",
    "Full Stack Developer",
    "Machine Learning Enthusiast",
    "Web Developer",
    "Problem Solver",
    "Tech Explorer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const typing = document.querySelector(".typing");

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typing.textContent = currentWord.substring(0, charIndex++);

        if (charIndex > currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;

        }

    }

    else {

        typing.textContent = currentWord.substring(0, charIndex--);

        if (charIndex < 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length)
                wordIndex = 0;

        }

    }

    setTimeout(typeEffect, deleting ? 60 : 120);

}

typeEffect();


// ===============================
// Scroll Animation
// ===============================

const cards = document.querySelectorAll(
".about-card,.project,.card,.cert,.edu-box,.contact-box,.skill"
);

function reveal(){

    cards.forEach(card=>{

        const top = card.getBoundingClientRect().top;

        if(top < window.innerHeight - 80){

            card.style.opacity = "1";
            card.style.transform = "translateY(0px)";

        }

    });

}

cards.forEach(card=>{

    card.style.opacity="0";
    card.style.transform="translateY(60px)";
    card.style.transition="1s";

});

window.addEventListener("scroll",reveal);

reveal();


// ===============================
// Floating Particles
// ===============================

const particleContainer = document.getElementById("particles");

for(let i=0;i<70;i++){

    let particle=document.createElement("span");

    let size=Math.random()*6+2;

    particle.style.width=size+"px";
    particle.style.height=size+"px";

    particle.style.position="absolute";

    particle.style.left=Math.random()*100+"%";
    particle.style.top=Math.random()*100+"%";

    particle.style.background="#00d9ff";

    particle.style.borderRadius="50%";

    particle.style.opacity=Math.random();

    particle.style.animation=
    "float "+(Math.random()*10+8)+"s linear infinite";

    particleContainer.appendChild(particle);

}

const style=document.createElement("style");

style.innerHTML=`

#particles span{

position:absolute;

box-shadow:0 0 15px cyan;

}

@keyframes float{

0%{

transform:translateY(0px);

}

100%{

transform:translateY(-1200px);

}

}

`;

document.head.appendChild(style);


// ===============================
// Active Navigation
// ===============================

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top=section.offsetTop-150;

if(scrollY>=top){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")=="#"+current){

link.classList.add("active");

}

});

});


// ===============================
// Active Link CSS
// ===============================

const navStyle=document.createElement("style");

navStyle.innerHTML=`

nav a.active{

color:#00d9ff;

border-bottom:2px solid cyan;

padding-bottom:5px;

}

`;

document.head.appendChild(navStyle);


// ===============================
// Back To Top Button
// ===============================

const topBtn=document.createElement("button");

topBtn.innerHTML="↑";

topBtn.id="topBtn";

document.body.appendChild(topBtn);

topBtn.style.position="fixed";
topBtn.style.bottom="30px";
topBtn.style.right="30px";
topBtn.style.width="55px";
topBtn.style.height="55px";
topBtn.style.border="none";
topBtn.style.borderRadius="50%";
topBtn.style.background="#00d9ff";
topBtn.style.color="#000";
topBtn.style.fontSize="22px";
topBtn.style.cursor="pointer";
topBtn.style.display="none";
topBtn.style.boxShadow="0 0 20px cyan";
topBtn.style.zIndex="1000";

window.addEventListener("scroll",()=>{

if(window.scrollY>400){

topBtn.style.display="block";

}

else{

topBtn.style.display="none";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};


// ===============================
// Mouse Glow Effect
// ===============================

document.addEventListener("mousemove",(e)=>{

let glow=document.getElementById("glow");

if(!glow){

glow=document.createElement("div");

glow.id="glow";

document.body.appendChild(glow);

glow.style.position="fixed";
glow.style.width="250px";
glow.style.height="250px";
glow.style.borderRadius="50%";
glow.style.pointerEvents="none";
glow.style.background="radial-gradient(circle,rgba(0,217,255,.15),transparent 70%)";
glow.style.zIndex="-1";

}

glow.style.left=e.clientX-125+"px";
glow.style.top=e.clientY-125+"px";

});


// ===============================
// Console Message
// ===============================

console.log("%cWelcome to Divyadarsini's Portfolio",
"color:#00d9ff;font-size:22px;font-weight:bold;");

console.log("%cDesigned with ❤️ using HTML CSS JavaScript",
"color:white;font-size:14px;");