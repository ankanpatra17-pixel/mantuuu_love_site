function showPage(id){
    document.querySelectorAll(".page").forEach(p=>{
        p.classList.remove("active");
    });
    document.getElementById(id).classList.add("active");
}

/* PAGE FLOW */
function goPage2(){
    showPage("page2");
    document.getElementById("bg-music").play();
    startCountdown();
    showPhotos();
    startHearts("white"); // 🤍 only
}

function goPage3(){
    showPage("page3");
    showLines();
    startHearts("mix"); // ❤️🤍 mix
}

/* NO BUTTON */
let noBtn = document.getElementById("noBtn");

document.addEventListener("mousemove",(e)=>{
    let rect = noBtn.getBoundingClientRect();
    let dist = Math.hypot(e.clientX-rect.left, e.clientY-rect.top);

    if(dist < 80){
        noBtn.style.position="absolute";
        noBtn.style.left=Math.random()*80+"%";
        noBtn.style.top=Math.random()*60+"%";
    }
});

/* COUNTDOWN */
function startCountdown(){
    let target = new Date(2026,5,24).getTime();

    setInterval(()=>{
        let now = new Date().getTime();
        let diff = target-now;

        let d=Math.floor(diff/(1000*60*60*24));
        let h=Math.floor((diff/(1000*60*60))%24);
        let m=Math.floor((diff/(1000*60))%60);
        let s=Math.floor((diff/1000)%60);

        document.getElementById("countdown").innerText =
        `${d}d ${h}h ${m}m ${s}s`;
    },1000);
}

/* 📸 PHOTOS */
function showPhotos(){
    let container = document.getElementById("photo-area");

    let imgs=[
        "img1.jpeg",
        "img2.jpeg",
        "img3.jpeg",
        "img4.jpeg",
        "img5.jpeg"
    ];

    let positions = [
        {x:10,y:20},
        {x:40,y:20},
        {x:70,y:20},
        {x:25,y:50},
        {x:55,y:50}
    ];

    imgs.forEach((src,i)=>{
        let img=document.createElement("img");
        img.src=src;
        img.className="photo";

        img.style.left = positions[i].x + "%";
        img.style.top = positions[i].y + "%";

        container.appendChild(img);

        setTimeout(()=>{
            img.style.opacity=1;
            img.style.transform="scale(1)";
        }, i*600);
    });
}

/* 💌 LINES */
let lines=[
"Umm Mummyyyyyyyy....",
"Oi tui amake ar ager moto valobashis na re",
"Palaaaaaaaaa",
"Saradin ektao msg disni bol",
"Kotha bolte chas na ki amar sathe?",
"Kotha bolte chas na jodi bole de clearly",
"Tui atai chas ami msg na dei",
"Kichu hoini amar",
"Bye",
"Amake ar message korar kono proyojon nei",
"But still I love you 🥺❤️"
];

function showLines(){
    let container=document.getElementById("lines");

    lines.forEach((t,i)=>{
        setTimeout(()=>{
            let d=document.createElement("div");
            d.innerText=t;
            container.appendChild(d);
        }, i*2000);
    });
}

/* ❤️ HEARTS */
function startHearts(mode){
    const container=document.querySelector(".love-bg");

    setInterval(()=>{
        let heart=document.createElement("div");
        heart.className="love";

        if(mode==="white"){
            heart.innerText="🤍";
        } else {
            heart.innerText = Math.random()>0.5 ? "❤️" : "🤍";
        }

        heart.style.left=Math.random()*100+"vw";
        heart.style.fontSize=(15+Math.random()*25)+"px";
        heart.style.animationDuration=(4+Math.random()*4)+"s";

        container.appendChild(heart);

        setTimeout(()=>heart.remove(),8000);
    },250);
}