const translations={

}
//languaage change
const btn = document.getElementById("languageBtn");

const menu = document.getElementById("languageMenu");

const current = document.getElementById("currentLanguage");

btn.onclick = () => {

    menu.classList.toggle("show");

};

document.querySelectorAll(".language-item").forEach(item=>{

    item.onclick=()=>{

        current.innerHTML=item.innerHTML;

        menu.classList.remove("show");

        let lang=item.dataset.lang;

        changeLanguage(lang);

    }

});

function changeLanguage(lang){

    if(!translations[lang]){
        lang="en";
    }
    else{
    document.getElementById("home").innerText=translations[lang].home;
    document.getElementById("about").innerText=translations[lang].about;
    document.getElementById("services").innerText=translations[lang].services;
    document.getElementById("contact").innerText=translations[lang].contact;
    document.getElementById("login").innerText=translations[lang].login;
    document.getElementById("title").innerText=translations[lang].title;
    document.getElementById("description").innerText=translations[lang].para;
    localStorage.setItem("language",lang);
}
}