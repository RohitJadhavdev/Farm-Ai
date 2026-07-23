/* ===================================
        KRUSHI AI CHAT JAVASCRIPT
=================================== */



// Get Elements

const input = document.getElementById("userInput");

const chatBox = document.querySelector(".chat-box");

const darkBtn = document.getElementById("darkMode");

const voiceBtn = document.querySelector(".voice");

const uploadBtn = document.querySelector(".upload");





/* ===================================
        SEND MESSAGE
=================================== */


function sendMessage(){


    let message = input.value.trim();


    if(message === "")
    {
        return;
    }



    // Farmer message

    createMessage(
        "👨‍🌾",
        "Farmer",
        message,
        "farmer"
    );



    input.value="";



    // AI thinking delay

    setTimeout(()=>{


        createAIResponse(message);


    },1000);



}






/* ===================================
        CREATE MESSAGE
=================================== */


function createMessage(icon,name,text,type){



    let div=document.createElement("div");


    div.className="message "+type;



    div.innerHTML=`

    <div class="avatar">
        ${icon}
    </div>


    <div class="bubble">

    <h4>${name}</h4>

    <p>
    ${text}
    </p>

    </div>

    `;



    chatBox.appendChild(div);



    chatBox.scrollTop=chatBox.scrollHeight;


}







/* ===================================
        AI RESPONSE
=================================== */


function createAIResponse(question){



let response = `

<p>
I analyzed your farming question.
</p>


<div class="result-card">


<h3>
🌱 AI Recommendation
</h3>


<p>
Based on available agricultural knowledge,
here is my suggestion.
</p>


<span>
Confidence: 90%
</span>


</div>



<h4>
Suggested Actions:
</h4>


<ul>

<li>Check crop condition carefully</li>

<li>Maintain proper water management</li>

<li>Consult local agriculture expert if needed</li>


</ul>

`;





let div=document.createElement("div");


div.className="message ai";



div.innerHTML=`

<div class="avatar">
🤖
</div>


<div class="bubble">


<h4>
Krushi AI
</h4>


${response}


</div>

`;



chatBox.appendChild(div);


chatBox.scrollTop=chatBox.scrollHeight;



}







/* ===================================
        ENTER KEY SEND
=================================== */


input.addEventListener(
"keypress",
function(event){


if(event.key==="Enter")
{

sendMessage();

}


});








/* ===================================
        DARK MODE
=================================== */


darkBtn.addEventListener(
"click",
()=>{


document.body.classList.toggle("dark");


}

);







/* ===================================
        IMAGE UPLOAD
=================================== */


uploadBtn.addEventListener(
"click",
()=>{


let inputFile=document.createElement("input");


inputFile.type="file";


inputFile.accept="image/*";



inputFile.click();




inputFile.onchange=function(e){



let file=e.target.files[0];



if(file){



createMessage(

"👨‍🌾",

"Farmer",

"📷 Uploaded crop image: "+file.name,

"farmer"

);



setTimeout(()=>{


createAIResponse(
"image disease detection"
);


},1200);



}


};



});








/* ===================================
        VOICE INPUT
=================================== */


voiceBtn.addEventListener(
"click",
()=>{


if(!('webkitSpeechRecognition' in window))
{

alert(
"Voice recognition not supported"
);

return;

}




let recognition =
new webkitSpeechRecognition();



recognition.lang="en-IN";


recognition.start();



recognition.onresult=function(event){


let voiceText =
event.results[0][0].transcript;



input.value=voiceText;



};


});









/* ===================================
        QUICK ACTION BUTTONS
=================================== */


document
.querySelectorAll(".quick-actions button")
.forEach(button=>{


button.addEventListener(
"click",
()=>{


input.value =
button.innerText;


sendMessage();


});


});