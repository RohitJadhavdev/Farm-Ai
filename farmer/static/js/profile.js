// =============================
// Farmer Profile Validation
// =============================

const form = document.getElementById("profileForm");

form.addEventListener("submit", function(event){

    event.preventDefault();

    const fullname = document.getElementById("fullname").value.trim();

    const mobile = document.getElementById("mobile").value.trim();

    const age = document.getElementById("age").value.trim();

    const village = document.getElementById("village").value.trim();

    const soil = document.getElementById("soil").value;

    const crop = document.getElementById("crop").value;

    const language = document.getElementById("language").value;

    const about = document.getElementById("about").value.trim();


    if(fullname === ""){

        alert("Please enter your full name.");

        return;

    }

    const mobilePattern = /^[0-9]{10}$/;

    if(!mobilePattern.test(mobile)){

        alert("Please enter a valid 10-digit mobile number.");

        return;

    }

    if(age < 18 || age > 100){

        alert("Please enter a valid age.");

        return;

    }

    if(village === ""){

        alert("Please enter your village.");

        return;

    }

    if(about.length < 10){

        alert("Please write a short description about your farm.");

        return;

    }

    alert("✅ Profile Saved Successfully!");

    console.log({

        fullname,

        mobile,

        age,

        village,

        soil,

        crop,

        language,

        about

    });

});