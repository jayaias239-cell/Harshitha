document.addEventListener("DOMContentLoaded", () => {
    const bgAudio = document.getElementById('audio-bgm');
    const voiceAudio = document.getElementById('audio-voice');

    const voiceScript = `Hi ra..
Ee photo gurthunda?

Nee Graduation roju nuvvu ah certificate theesukuntunte... nee face lo unna ah smile chusi, nee kanna ekkuva proud ga feel ayyindi nene.. oka rakanga cheppali ante sontha chelli kante ekkuva..

Manam kalisi digina ee okka photo... naa daggara unna athi pedda memory.

Ippudu B.Tech aipoindi... Career lo settle avvali, manchi position ki vellali ane thapana neelo entha undo naaku telusu. Kaani ee journey lo eppudaina neeku bhayam vesina, ledha dhairyam kavali ana... okkasari ee photo chudu...

Nee venaka... nee nammakam ga, nee dhairyam ga, nee ANNA eppudu unnadu ani marchipoku. Nee gamyam edaina, nee lakshyam edaina... nee prati adugu lo nenu neeku thodu ga unta ani eeroju promise chesthunna...

Life lo nuvu akashamantha ethuki edagali... Kaani eppudu okkadanive ani mathram anukoku. I am always, ALWAYS proud of you, my little sister!
Eppudu ilaage navvuthu undu... FOREVER`;

    function switchScreen(oldId, newId) {
        const oldScreen = document.getElementById(oldId);
        const newScreen = document.getElementById(newId);
        oldScreen.classList.remove('active-screen');
        oldScreen.classList.add('hidden-screen');
        setTimeout(() => {
            newScreen.classList.remove('hidden-screen');
            newScreen.classList.add('active-screen');
        }, 2000); 
    }

    window.launchRocket = function() {
        gsap.to("#rocket-btn", { y: -500, x: 200, rotation: 45, scale: 0.5, opacity: 0, duration: 1.5, ease: "power2.in" });
        gsap.to(".intro-content h1, .intro-content p", { opacity: 0, duration: 1 });
        try { if(bgAudio) { bgAudio.volume = 0.5; bgAudio.play().catch(e=>e); } } catch(err) {}
        setTimeout(() => { switchScreen('intro-screen', 'gallery-screen'); startGallery(); }, 1500);
    }

    function startGallery() {
        const slides = document.querySelectorAll('.slide');
        let current = 0;
        const slideInterval = setInterval(() => {
            slides[current].classList.remove('active-slide');
            current++;
            if(current < 4) {
                slides[current].classList.add('active-slide');
            } else {
                clearInterval(slideInterval);
                setTimeout(() => {
                    switchScreen('gallery-screen', 'grad-screen');
                    playCoreHeart();
                }, 2500);
            }
        }, 5000); 
    }

    function playCoreHeart() {
        if(typeof gsap !== 'undefined') gsap.to(bgAudio, { volume: 0, duration: 2, onComplete: () => bgAudio.pause() });
        setTimeout(() => {
            try { if(voiceAudio) { voiceAudio.volume = 1.0; voiceAudio.play().catch(e=>e); } } catch(e){}
            startTypingSync();
            setTimeout(endCoreHeart, 64000);
        }, 2000);
    }

    function startTypingSync() {
        const textEl = document.getElementById('voice-text');
        const container = document.querySelector('.typing-container');
        let i = 0;
        const audioDurationMs = 62000; 
        const delayPerChar = audioDurationMs / voiceScript.length;

        function type() {
            if (i < voiceScript.length) {
                if(voiceScript.charAt(i) === '\n') textEl.innerHTML += '<br>';
                else textEl.innerHTML += voiceScript.charAt(i);
                
                container.scrollTop = container.scrollHeight;
                i++;
                setTimeout(type, delayPerChar);
            } else {
                document.getElementById('cursor').style.display = 'none';
            }
        }
        type();
    }

    function endCoreHeart() {
        try { if(bgAudio) { bgAudio.play().catch(e=>e); gsap.to(bgAudio, { volume: 0.6, duration: 3 }); } } catch(e){} 
        switchScreen('grad-screen', 'finale-screen');
        setTimeout(playCinematicFinale, 2000);
    }

    function playCinematicFinale() {
        const tl = gsap.timeline();

        tl.fromTo("#returning-rocket", 
            { x: -200, y: 100, rotation: 45, opacity: 1, scale: 0.5 },
            { x: window.innerWidth / 2, y: -100, scale: 1.5, duration: 1.5, ease: "power2.in" }
        )
        .add(() => {
            document.getElementById('returning-rocket').style.display = 'none';
            confetti({ particleCount: 150, spread: 360, origin: { y: 0.4 }, colors: ['#FFD700', '#FFF', '#DAA520'], gravity: 0.5, scalar: 1.2 });
        })
        
        .fromTo("#star-anna", { x: -200, y: -150, opacity: 0, scale: 0.5 }, { x: -30, y: 0, opacity: 1, scale: 1.5, duration: 1, ease: "back.out(1.7)" })
        .fromTo("#star-chelli", { x: 200, y: -150, opacity: 0, scale: 0.5 }, { x: 30, y: 0, opacity: 1, scale: 1.5, duration: 1, ease: "back.out(1.7)" }, "<")
        .to("#star-anna", { x: 0, duration: 0.5, ease: "power4.in" }, "+=0.5")
        .to("#star-chelli", { x: 0, duration: 0.5, ease: "power4.in" }, "<")
        .add(() => {
            document.querySelector('.twin-stars-box').style.display = 'none';
            confetti({ particleCount: 80, spread: 100, origin: { y: 0.4 }, colors: ['#D4AF37', '#F3E5AB', '#FFF'] });
        })

        .fromTo("#name1", { scale: 0, opacity: 0, filter: "blur(10px)" }, { scale: 1, opacity: 1, filter: "blur(0px)", duration: 1.5, ease: "elastic.out(1, 0.4)" })
        .fromTo("#name2", { scale: 0, opacity: 0, filter: "blur(10px)" }, { scale: 1, opacity: 1, filter: "blur(0px)", duration: 1.5, ease: "elastic.out(1, 0.4)" }, "<0.2")

        .to("#thread-path", { strokeDashoffset: 0, duration: 1, ease: "power2.out" })
        .to("#rakhi-knot", { opacity: 1, scale: 1.5, duration: 0.5, yoyo: true, repeat: 1 })
        .to("#rakhi-knot", { scale: 1, duration: 0.2 })

        .fromTo("#origami-butterfly", 
            { scale: 0, opacity: 0, x: -20, y: 10 }, 
            { scale: 1, opacity: 1, x: 60, y: -25, rotation: 15, duration: 1.5, ease: "power2.out" }
        )
        .to("#origami-butterfly svg", { rotateY: 60, duration: 0.2, repeat: -1, yoyo: true, ease: "sine.inOut" })

        .fromTo("#hourglass-box", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power2.out" }, "-=0.5")
        .fromTo("#wa-box", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power2.out" }, "-=0.5");
    }
});