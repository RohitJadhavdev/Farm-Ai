// ================================
// Today's Date
// ================================

const today = new Date();

const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
};

document.getElementById("date").innerHTML =
today.toLocaleDateString("en-IN", options);


// ================================
// Refresh Weather Button
// ================================

const refreshBtn = document.getElementById("refreshBtn");

refreshBtn.addEventListener("click", function(){

    refreshBtn.innerHTML = "🔄 Refreshing...";

    setTimeout(function(){

        location.reload();

    },1000);

});


// ================================
// AI Farming Advice
// ================================

const temperature = 31;

const advice = document.querySelector(".advice ul");

if(temperature >= 35){

    advice.innerHTML = `

    <li>☀️ High temperature today.</li>

    <li>💧 Irrigate crops in the early morning or evening.</li>

    <li>🚫 Avoid spraying pesticides during the afternoon.</li>

    <li>🌱 Monitor soil moisture regularly.</li>

    `;

}

else if(temperature >= 25){

    advice.innerHTML = `

    <li>✅ Weather is suitable for farming activities.</li>

    <li>🌿 Good day for irrigation.</li>

    <li>🌾 Continue normal crop management.</li>

    <li>🚜 Suitable for fertilizer application.</li>

    `;

}

else{

    advice.innerHTML = `

    <li>🥶 Temperature is low.</li>

    <li>🌱 Protect sensitive crops.</li>

    <li>💧 Reduce irrigation if soil is wet.</li>

    <li>⚠ Watch for morning fog.</li>

    `;

}


// ================================
// Greeting
// ================================

const hour = new Date().getHours();

let greeting = "";

if(hour < 12){

    greeting = "🌅 Good Morning Farmer";

}

else if(hour < 17){

    greeting = "☀️ Good Afternoon Farmer";

}

else{

    greeting = "🌙 Good Evening Farmer";

}

const title = document.querySelector(".weather-page h1");

title.innerHTML = greeting + "<br>🌦 Today's Weather";