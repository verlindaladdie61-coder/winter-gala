

// ====================================
// Winter Gala Opening V3
// ====================================

const openingScreen = document.getElementById("opening-screen");
const openingImage = document.querySelector(".opening-image");
const mainContent = document.getElementById("main-content");

let entered = false;





// -----------------------------
// Lock page
// -----------------------------

document.body.style.overflow = "hidden";

// -----------------------------
// Opening Animation
// -----------------------------


window.addEventListener("load", () => {
    
    openingImage.style.opacity = "0";
    openingImage.style.transform = "scale(.92)";

    setTimeout(() => {

        openingImage.style.transition =
            "transform 1.2s ease, opacity 1.2s ease";

        openingImage.style.opacity = "1";
        openingImage.style.transform = "scale(1)";

    },200);

});

// -----------------------------
// Mouse 3D
// -----------------------------


document.addEventListener("mousemove",(e)=>{

    if(entered) return;

    const x=(e.clientX/window.innerWidth-.5)*12;
    const y=(e.clientY/window.innerHeight-.5)*-12;

    openingImage.style.transform=
    `
    perspective(1800px)
    rotateY(${x}deg)
    rotateX(${y}deg)
    scale(1)
    `;

});

// -----------------------------
// Return Center
// -----------------------------

document.addEventListener("mouseleave",()=>{

    if(entered) return;

    openingImage.style.transform=
    `
    perspective(1800px)
    rotateX(0deg)
    rotateY(0deg)
    scale(1)
    `;

});

// -----------------------------
// Hover Effect
// -----------------------------

openingImage.addEventListener("mouseenter",()=>{

    if(entered) return;

    openingImage.style.boxShadow=
    "0 55px 120px rgba(0,0,0,.55),0 0 80px rgba(255,215,120,.18)";

});

openingImage.addEventListener("mouseleave",()=>{

    if(entered) return;

    openingImage.style.boxShadow=
    "0 40px 100px rgba(0,0,0,.55),0 0 50px rgba(255,215,120,.08)";

});

// -----------------------------
// Click Enter
// -----------------------------


openingImage.addEventListener("click",()=>{

    if(entered) return;

    entered=true;

    openingImage.style.transition="all 1.2s ease";

    openingImage.style.transform=
    `
    perspective(1800px)
    scale(1.15)
    `;

    openingImage.style.filter="blur(8px)";
    openingImage.style.opacity="0";

    setTimeout(()=>{

        openingScreen.style.transition="opacity 1s ease";

        openingScreen.style.opacity="0";

    },500);

    setTimeout(()=>{

        openingScreen.style.display="none";

        mainContent.style.opacity="1";

        mainContent.style.filter="blur(0)";

        document.body.style.overflowY="auto";

    },1500);

});