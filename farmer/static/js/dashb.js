/* ===========================================
   LIVE CLOCK
=========================================== */

function updateClock() {

    const now = new Date();

    const time = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });

    const date = now.toDateString();

    document.getElementById("time").innerHTML = time;
    document.getElementById("date").innerHTML = date;
}

setInterval(updateClock,1000);

updateClock();

/* ===========================================
   GREETING
=========================================== */

function greeting(){

const hour = new Date().getHours();

let text = "";

if(hour<12){

text="Good Morning 🌞";

}
else if(hour<17){

text="Good Afternoon ☀";

}
else{

text="Good Evening 🌙";

}

document.querySelector(".topbar h1").innerHTML=text+", Rohit 👋";

}

greeting();

/* ===========================================
   GOAL PROGRESS
=========================================== */

const checkboxes=document.querySelectorAll(".goal-card input");

const progress=document.querySelector(".progress");

const progressText=document.querySelector(".goal-card strong");

function updateProgress(){

let checked=0;

checkboxes.forEach(box=>{

if(box.checked){

checked++;

}

});

let percent=(checked/checkboxes.length)*100;

progress.style.width=percent+"%";

progressText.innerHTML=Math.round(percent)+"%";

}

checkboxes.forEach(box=>{

box.addEventListener("change",updateProgress);

});

updateProgress();

/* ===========================================
   CARD ANIMATION
=========================================== */

const cards=document.querySelectorAll(".status-card,.stats-card,.market-card,.planner-card");

cards.forEach((card,index)=>{

card.style.opacity="0";

card.style.transform="translateY(40px)";

setTimeout(()=>{

card.style.transition=".6s";

card.style.opacity="1";

card.style.transform="translateY(0)";

},index*150);

});

/* ===========================================
   FLOATING AI BUTTON
=========================================== */

const ai=document.querySelector(".floating-ai");

ai.addEventListener("click",()=>{

alert("🤖 AI Assistant Coming Soon!");

});

/* ===========================================
   NOTIFICATION BUTTON
=========================================== */

const notify=document.querySelector(".notification-btn");

notify.addEventListener("click",()=>{

alert(

`🔔 Today's Alerts

🌧 Rain Tomorrow

💧 Water Tomato Today

🧪 Fertilizer Due

📈 Tomato Price Increased`

);

});

/* ===========================================
   WEATHER CARD EFFECT
=========================================== */

const weather=document.querySelector(".weather-box");

weather.addEventListener("mouseenter",()=>{

weather.style.transform="scale(1.05)";

});

weather.addEventListener("mouseleave",()=>{

weather.style.transform="scale(1)";

});

/* ===========================================
   BUTTON RIPPLE
=========================================== */

const buttons=document.querySelectorAll("button");

buttons.forEach(button=>{

button.addEventListener("click",function(e){

let circle=document.createElement("span");

let x=e.offsetX;

let y=e.offsetY;

circle.style.left=x+"px";

circle.style.top=y+"px";

circle.classList.add("ripple");

this.appendChild(circle);

setTimeout(()=>{

circle.remove();

},600);

});

});

/* ===========================================
   STATS COUNTER
=========================================== */

const numbers=document.querySelectorAll(".stats-card h1");

numbers.forEach(num=>{

let target=parseInt(num.innerText.replace(/\D/g,""));

if(isNaN(target)) return;

let count=0;

let speed=Math.ceil(target/80);

let update=()=>{

count+=speed;

if(count>=target){

count=target;

}

num.innerText=count;

if(count<target){

requestAnimationFrame(update);

}

};

update();

});

/* ===========================================
   TODAY
=========================================== */

console.log("AI Farmer Dashboard Loaded Successfully 🌾");
/* ==========================================
   CALENDAR HIGHLIGHT
========================================== */

const days = document.querySelectorAll(".day");

days.forEach(day => {

    day.addEventListener("click", function(){

        days.forEach(d=>d.classList.remove("selected"));

        this.classList.add("selected");

    });

});

/* ==========================================
   SAVE NOTES
========================================== */

const noteBox=document.querySelector(".notes-card textarea");

const saveBtn=document.querySelector(".notes-card button");

if(localStorage.getItem("farmNote")){

    noteBox.value=localStorage.getItem("farmNote");

}

saveBtn.addEventListener("click",()=>{

    localStorage.setItem("farmNote",noteBox.value);

    alert("✅ Note Saved Successfully");

});

/* ==========================================
   ACTIVITY HOVER TIME
========================================== */

const activities=document.querySelectorAll(".activity");

activities.forEach(item=>{

item.addEventListener("mouseenter",()=>{

item.style.background="#E8F5E9";

});

item.addEventListener("mouseleave",()=>{

item.style.background="white";

});

});

/* ==========================================
   ACHIEVEMENT ANIMATION
========================================== */

const achievements=document.querySelectorAll(".achievement-card");

achievements.forEach((card,index)=>{

setTimeout(()=>{

card.style.transform="scale(1.05)";

setTimeout(()=>{

card.style.transform="scale(1)";

},400);

},index*300);

});

/* ==========================================
   MARKET PRICE COLOR
========================================== */

const market=document.querySelectorAll(".market-card");

market.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.border="2px solid #4CAF50";

});

card.addEventListener("mouseleave",()=>{

card.style.border="none";

});

});

/* ==========================================
   TODAY'S TASK COUNTER
========================================== */

function completedTasks(){

let completed=0;

checkboxes.forEach(box=>{

if(box.checked){

completed++;

}

});

console.log("Completed Tasks :",completed);

}

checkboxes.forEach(box=>{

box.addEventListener("change",completedTasks);

});

/* ==========================================
   ALERT AUTO HIDE
========================================== */

const alertBox=document.querySelector(".alert-box");

setTimeout(()=>{

if(alertBox){

alertBox.style.opacity="0.2";

}

},12000);

/* ==========================================
   TOOL BUTTONS
========================================== */

const tools=document.querySelectorAll(".tool-container button");

tools.forEach(button=>{

button.addEventListener("click",()=>{

alert(button.innerText+" Feature Coming Soon 🚀");

});

});

/* ==========================================
   WEATHER REFRESH DEMO
========================================== */

const weatherCard=document.querySelector(".weather-card");

weatherCard.addEventListener("dblclick",()=>{

alert("🌦 Weather Updated");

});

/* ==========================================
   RANDOM AI TIPS
========================================== */

const tips=[

"💧 Water crops in the evening to reduce evaporation.",

"🌱 Check soil moisture before irrigation.",

"🐛 Inspect crop leaves every morning.",

"🧪 Use fertilizer only as recommended.",

"🌧 Rain expected? Delay watering."

];

setInterval(()=>{

const random=tips[Math.floor(Math.random()*tips.length)];

console.log("AI Tip :",random);

},10000);

console.log("Dashboard Interactive Features Loaded");