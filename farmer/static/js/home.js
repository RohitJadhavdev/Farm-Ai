// =========================================
// Scroll To Top Button
// =========================================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {

    if (window.scrollY > 250) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.onclick = function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};

// =========================================
// AI Chat Redirect
// =========================================

const sendBtn = document.getElementById("heroSend");
const inputBox = document.getElementById("heroMessage");

function openChat() {

    const question = inputBox.value.trim();

    if (question === "") {

        alert("Please enter your farming question.");

        return;

    }

    localStorage.setItem("farmerQuestion", question);

    // Change this later to Django URL

    // window.location.href = chatPage;
    // window.location.href = "{% url 'ai_chat' %}";
window.location.href = "/ai-chat/";


}

sendBtn.addEventListener("click", openChat);

inputBox.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {

        openChat();

    }

});

// =========================================
// Quick Buttons
// =========================================

const quickBtns = document.querySelectorAll(".quick-buttons button");

quickBtns.forEach(btn => {

    btn.addEventListener("click", function () {

        inputBox.value = this.innerText;

        inputBox.focus();

    });

});

// =========================================
// Navbar Active Link
// =========================================

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

    link.addEventListener("click", function () {

        navLinks.forEach(item => {

            item.classList.remove("active");

        });

        this.classList.add("active");

    });

});

// =========================================
// Header Shadow on Scroll
// =========================================

const header = document.querySelector(".header");

window.addEventListener("scroll", function () {

    if (window.scrollY > 80) {

        header.style.boxShadow = "0 8px 25px rgba(0,0,0,.12)";

    } else {

        header.style.boxShadow = "0 5px 15px rgba(0,0,0,.05)";

    }

});

// =========================================
// Fade Animation
// =========================================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.2

});

const elements = document.querySelectorAll(

    ".hero-left,.hero-right,.stat-card,.footer-box"

);

elements.forEach(el => {

    el.classList.add("hidden");

    observer.observe(el);

});

// =========================================
// Typing Placeholder Animation
// =========================================

const placeholders = [

    "Ask about crop...",
    "Ask about fertilizer...",
    "Ask about weather...",
    "Ask about disease...",
    "Ask about market price..."

];

let i = 0;

setInterval(() => {

    inputBox.setAttribute("placeholder", placeholders[i]);

    i++;

    if (i >= placeholders.length) {

        i = 0;

    }

}, 2500);

// =========================================
// Counter Animation
// =========================================

const counters = document.querySelectorAll(".stat-card h2");

counters.forEach(counter => {

    const target = parseInt(counter.innerText);

    if (isNaN(target)) return;

    let count = 0;

    const update = () => {

        count += Math.ceil(target / 100);

        if (count < target) {

            counter.innerText = count + "+";

            requestAnimationFrame(update);

        } else {

            counter.innerText = target + "+";

        }

    };

    update();

});