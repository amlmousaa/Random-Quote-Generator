var quotes =[
{
    quote: "If you tell the truth, you don't have to remember anything.",
    author: "- Mark Twain"
},
{
    quote: "Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.",
    author: "- Albert Einstein"   
},
{
    quote: "To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment.",
    author: "- Ralph Waldo Emerson"
},
{
    quote: "Logic will get you from A to Z; imagination will get you everywhere.",
    author: "- Albert Einstein"
},
{
    quote: "Never tell the truth to people who are not worthy of it.",
    author: "- Mark Twain"
},
{
    quote: "When someone loves you, the way they talk about you is different. You feel safe and comfortable.",
    author: "- Jess C. Scott"
},
{
    quote: "Never love anyone who treats you like you're ordinary.",
    author: "- Oscar Wilde"
},
{
    quote: "If you expect nothing from somebody you are never disappointed.",
    author: "- Sylvia Plath"
}
];

var typingInterval;

function typeWriter(text) {

    clearInterval(typingInterval);

    var i = 0;

    document.getElementById("quote").innerHTML = "";

    typingInterval = setInterval(() => {

        if (i < text.length) {

            document.getElementById("quote").innerHTML += text.charAt(i);

            i++;

        } else {

            clearInterval(typingInterval);

        }

    }, 30);
}





function showQuote() {
    // هات رقم عشوائي صحيح من أول 0 لحد آخر عنصر في الـ Array، عشان أستخدمه وأجيب Quote عشوائية
    var randomIndex= Math.floor(Math.random()* quotes.length);

    // console.log(randomIndex);

    typeWriter(quotes[randomIndex].quote);

    document.getElementById("author").innerHTML = quotes[randomIndex].author;
}

function themBtn(){
    document.body.classList.toggle("dark-mode");

    var icon = document.getElementById("themeIcon");

    if(document.body.classList.contains("dark-mode")){

        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun" );

    }else{

        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");

    }


}



// window.onload = showQuote;
showQuote();