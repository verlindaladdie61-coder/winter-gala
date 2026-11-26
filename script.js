const eventDate = new Date("December 22, 2026 18:00:00").getTime();

setInterval(function(){

    const now = new Date().getTime();

    const distance = eventDate - now;

    const days = Math.floor(distance/(1000*60*60*24));

    const hours = Math.floor((distance%(1000*60*60*24))/(1000*60*60));

    const minutes = Math.floor((distance%(1000*60*60))/(1000*60));

    document.getElementById("days").innerHTML=days;
    document.getElementById("hours").innerHTML=hours;
    document.getElementById("minutes").innerHTML=minutes;

},1000);

const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    });
},{
    threshold:0.05

});

document.querySelectorAll("section").forEach(section=>{
    section.classList.add("hidden");
    observer.observe(section);
});

const cards=document.querySelectorAll(
".mission-box,.card,.time,.feature-card,.detail-card,.team-card"
);

cards.forEach((card,index)=>{

    const reveal=new IntersectionObserver((entries)=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting){

            

                    card.classList.add("show");


            }

        });

    },{
        threshold:.0
    });

    reveal.observe(card);

});

const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        nav.classList.add("scrolled");
    } else {
        nav.classList.remove("scrolled");
    }
});

function createSnow(){

    const snow = document.createElement("div");

    snow.className = "snowflake";

    snow.style.left = Math.random() * window.innerWidth + "px";

    const size = Math.random() * 4 + 2;

    snow.style.width = size + "px";
    snow.style.height = size + "px";

    snow.style.opacity = Math.random() * 0.6 + 0.2;

    snow.style.animationDuration =
        (8 + Math.random() * 8) + "s";

    document.body.appendChild(snow);

    setTimeout(() => {
        snow.remove();
    }, 16000);

}

setInterval(createSnow,700);