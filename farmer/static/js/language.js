// languages
const translations = {

en:{
    home:"Home",
    about:"About",
    services:"Services",
    contact:"Contact",
    login:"Login",
    title:"AI Farming Assistant",
    para:"Helping farmers with AI-powered crop advice, weather prediction, disease detection and smart farming."
},

hi:{
    home:"होम",
    about:"हमारे बारे में",
    services:"सेवाएं",
    contact:"संपर्क",
    login:"लॉगिन",
    title:"एआई कृषि सहायक",
    para:"एआई आधारित फसल सलाह, मौसम पूर्वानुमान, रोग पहचान और स्मार्ट खेती।"
},

mr:{
    home:"मुख्यपृष्ठ",
    about:"आमच्याबद्दल",
    services:"सेवा",
    contact:"संपर्क",
    login:"लॉगिन",
    title:"एआय कृषी सहाय्यक",
    para:"एआयच्या मदतीने पीक सल्ला, हवामान अंदाज, रोग ओळख आणि स्मार्ट शेती."
},

gu:{
    home:"મુખપૃષ્ઠ",
    about:"અમારા વિશે",
    services:"સેવાઓ",
    contact:"સંપર્ક",
    login:"લૉગિન",
    title:"એઆઈ કૃષિ સહાયક",
    para:"એઆઈ આધારિત પાક સલાહ, હવામાન આગાહી, રોગ ઓળખ અને સ્માર્ટ ખેતી."
},

pa:{
    home:"ਮੁੱਖ ਪੰਨਾ",
    about:"ਸਾਡੇ ਬਾਰੇ",
    services:"ਸੇਵਾਵਾਂ",
    contact:"ਸੰਪਰਕ",
    login:"ਲਾਗਇਨ",
    title:"ਏਆਈ ਖੇਤੀ ਸਹਾਇਕ",
    para:"ਏਆਈ ਰਾਹੀਂ ਫਸਲ ਸਲਾਹ, ਮੌਸਮ ਭਵਿੱਖਬਾਣੀ ਅਤੇ ਬਿਮਾਰੀ ਦੀ ਪਛਾਣ।"
},

bn:{
    home:"হোম",
    about:"আমাদের সম্পর্কে",
    services:"সেবা",
    contact:"যোগাযোগ",
    login:"লগইন",
    title:"এআই কৃষি সহায়ক",
    para:"এআই ভিত্তিক ফসল পরামর্শ, আবহাওয়ার পূর্বাভাস এবং রোগ শনাক্তকরণ।"
},

ta:{
    home:"முகப்பு",
    about:"எங்களை பற்றி",
    services:"சேவைகள்",
    contact:"தொடர்பு",
    login:"உள்நுழை",
    title:"ஏஐ விவசாய உதவியாளர்",
    para:"ஏஐ மூலம் பயிர் ஆலோசனை, வானிலை முன்னறிவிப்பு மற்றும் நோய் கண்டறிதல்."
},

te:{
    home:"హోమ్",
    about:"మా గురించి",
    services:"సేవలు",
    contact:"సంప్రదించండి",
    login:"లాగిన్",
    title:"ఏఐ వ్యవసాయ సహాయకుడు",
    para:"ఏఐ ఆధారిత పంట సలహా, వాతావరణ సూచన మరియు వ్యాధి గుర్తింపు."
},

kn:{
    home:"ಮುಖಪುಟ",
    about:"ನಮ್ಮ ಬಗ್ಗೆ",
    services:"ಸೇವೆಗಳು",
    contact:"ಸಂಪರ್ಕ",
    login:"ಲಾಗಿನ್",
    title:"ಎಐ ಕೃಷಿ ಸಹಾಯಕ",
    para:"ಎಐ ಆಧಾರಿತ ಬೆಳೆ ಸಲಹೆ, ಹವಾಮಾನ ಮುನ್ಸೂಚನೆ ಮತ್ತು ರೋಗ ಪತ್ತೆ."
},

ml:{
    home:"ഹോം",
    about:"ഞങ്ങളേക്കുറിച്ച്",
    services:"സേവനങ്ങൾ",
    contact:"ബന്ധപ്പെടുക",
    login:"ലോഗിൻ",
    title:"എഐ കാർഷിക സഹായി",
    para:"എഐ ഉപയോഗിച്ച് വിള നിർദേശം, കാലാവസ്ഥ പ്രവചനം, രോഗനിർണയം."
}

};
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