/* ==========================================
        AI FARMER ABOUT PAGE
========================================== */

// ===============================
// Counter Animation
// ===============================

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const counter = entry.target;
            const target = +counter.dataset.target;

            let count = 0;

            const speed = target / 100;

            const updateCounter = () => {

                if (count < target) {

                    count += speed;

                    counter.innerText = Math.ceil(count);

                    requestAnimationFrame(updateCounter);

                } else {

                    counter.innerText = target + "+";

                }

            };

            updateCounter();

            counterObserver.unobserve(counter);

        }

    });

}, {
    threshold: 0.5
});

counters.forEach(counter => {

    counterObserver.observe(counter);

});


// ===============================
// Scroll Reveal Animation
// ===============================

const revealElements = document.querySelectorAll(

".about,.mission,.features,.stats,.team,.cta,.feature-card,.mission-box,.member"

);

const revealObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.15
});

revealElements.forEach(el=>{

    el.classList.add("hidden");

    revealObserver.observe(el);

});


// ===============================
// Active Navbar Link
// ===============================

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link=>{

    link.addEventListener("click",()=>{

        navLinks.forEach(l=>l.classList.remove("active"));

        link.classList.add("active");

    });

});


// ===============================
// Smooth Scroll Buttons
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({

            behavior:"smooth"

        });

    });

});


// ===============================
// Floating Animation
// ===============================

const cards=document.querySelectorAll(".feature-card");

cards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform="translateY(-15px) scale(1.03)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="translateY(0) scale(1)";

    });

});


// ===============================
// Scroll To Top Button
// ===============================

const topBtn=document.createElement("button");

topBtn.innerHTML="↑";

topBtn.className="topBtn";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

    if(window.scrollY>500){

        topBtn.classList.add("showTop");

    }else{

        topBtn.classList.remove("showTop");

    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});


// ===============================
// Navbar Shadow
// ===============================

const header=document.querySelector("header");

window.addEventListener("scroll",()=>{

    if(window.scrollY>50){

        header.style.boxShadow="0 8px 25px rgba(0,0,0,.25)";

    }else{

        header.style.boxShadow="none";

    }

});


// ===============================
// Loading Animation
// ===============================

window.addEventListener("load",()=>{

    document.body.classList.add("loaded");

});


// ===============================
// Console Message
// ===============================

console.log("%c🌾 AI Farmer Advisory System",
"color:green;font-size:20px;font-weight:bold");

console.log("%cAbout Page Loaded Successfully",
"color:orange;font-size:14px;");