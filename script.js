
/* FLOATING HEARTS */

function createHeart() {

    const heart = document.createElement("span");

    heart.className = "heart";

    heart.textContent = ["❤️","💖","💞","👩‍❤️‍👨","💕","🌸"][
        Math.floor(Math.random()*5)
    ];

    heart.style.left = Math.random()*100+"%";
    heart.style.fontSize = (15+Math.random()*20)+"px";
    heart.style.animationDuration = (5+Math.random()*6)+"s";

    document.getElementById("background").appendChild(heart);

    setTimeout(() => heart.remove(), 12000);
}

setInterval(createHeart, 500);


/* FIREWORKS */

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];
let lastBurst = 0;

function resize() {

    const dpr = Math.min(devicePixelRatio || 1, 2);

    canvas.width = innerWidth*dpr;
    canvas.height = innerHeight*dpr;

    ctx.setTransform(dpr,0,0,dpr,0,0);
}

resize();
window.addEventListener("resize",resize);

function burst(x,y) {

    const hue = Math.random()*360;

    for(let i=0;i<65;i++) {

        const angle = Math.random()*Math.PI*2;
        const speed = 1.5+Math.random()*5;

        particles.push({
            x,y,
            vx:Math.cos(angle)*speed,
            vy:Math.sin(angle)*speed,
            life:80,
            hue:hue+Math.random()*35,
            size:2+Math.random()*3
        });
    }
}

function animate(time) {

    ctx.clearRect(0,0,innerWidth,innerHeight);

    if(time-lastBurst>900) {

        burst(
            Math.random()*innerWidth,
            Math.random()*innerHeight*.55+40
        );

        lastBurst=time;
    }

    particles = particles.filter(p=>p.life>0);

    for(const p of particles) {

        p.x+=p.vx;
        p.y+=p.vy;
        p.vx*=.985;
        p.vy*=.985;
        p.vy+=.035;
        p.life--;

        ctx.beginPath();

        ctx.fillStyle =
            `hsla(${p.hue},100%,65%,${p.life/80})`;

        ctx.shadowBlur=12;
        ctx.shadowColor=`hsl(${p.hue},100%,60%)`;

        ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
        ctx.fill();
    }

    ctx.shadowBlur=0;

    requestAnimationFrame(animate);
}

requestAnimationFrame(animate);


/* GIFT CONTENT */

const gifts = {

    letter: {
        icon: "💌",
        title: "A Letter For Jannu 💕",
        message: `
            Dear Jannu 💕,<br><br>

            Some people enter our lives
            and slowly become a beautiful part
            of our everyday happiness. 🥹<br><br>

            You are one of those special people in my life.<br><br>

            I hope you always keep smiling,
            keep dreaming and keep being yourself.<br><br>

            Never forget how special you are! 💖<br><br>

            With Love,<br>
            Sumu...❣️
        `
    },

    memory: {
        icon: "📸",
        title: "Our Memory Box",
        message: `
            Every little conversation,
            every silly moment,
            every laugh and every memory...<br><br>

            Some moments may look ordinary,
            but they become unforgettable
            because of the people in them. 🥹<br><br>

            Let's create many more
            beautiful memories together! ❤️<br><br>

            From Sumu...❣️
        `
    },

    wishes: {
        icon: "🌸",
        title: "8 Wishes For You",
        message: `
            🌸 May you always be happy.<br><br>

            💕 May all your dreams come true.<br><br>

            ❤️ May your heart always stay peaceful.<br><br>

            🥰 May you never run out of reasons to smile 😊.<br><br>

            🌈 May success follow you everywhere.<br><br>

            🌟 May every new day bring you countless reasons to smile.<br><br>

            🫂 May you always have courage to chase your dreams and strength to overcome every challenge.<br><br>

            💖 May 2027 become your most beautiful year!<br><br>

            Lots of wishes,<br>
            Sumu...❣️
        `
    },

    secret: {
        icon: "💖",
        title: "A Little Secret",
        message: `
            Hey Jannu 💕! 🥹<br><br>

            Do you know something?<br><br>

            Not every special feeling needs
            a name or explanation.<br><br>

            Some connections are simply
            different, beautiful and precious.<br><br>

            And I'm genuinely glad
            that you are a part of my story. ❤️<br><br>

            Stay the same, Jannu 💕!<br><br>

            Sumu...❣️
        `
    }

};


/* OPEN SELECTED GIFT ONLY */

function openGift(name) {

    const gift = gifts[name];

    if(!gift) return;

    document.getElementById("giftIcon").textContent = gift.icon;

    document.getElementById("giftTitle").textContent = gift.title;

    document.getElementById("giftMessage").innerHTML = gift.message;

    document.getElementById("giftOverlay").classList.add("show");

    // Selected gift ke liye extra fireworks

    for(let i=0;i<5;i++) {

        setTimeout(()=>{

            burst(
                30+Math.random()*(innerWidth-60),
                50+Math.random()*innerHeight*.5
            );

        },i*180);
    }
}


/* CLOSE GIFT */

function closeGift() {

    document.getElementById("giftOverlay").classList.remove("show");

}


/* ESCAPE KEY */

document.addEventListener("keydown",function(event) {

    if(event.key==="Escape") {
        closeGift();
    }

});
