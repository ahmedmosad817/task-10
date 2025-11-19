

let qoutes = [
    {content: " “Be yourself; everyone else is already taken.” " , Name:" ― Oscar Wilde"},

    {content: " “So many books, so little time.” " , Name:"― Frank Zappa"},

    {content: " “Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.” " , Name:"― Albert Einstein"},

    {content: " “You only live once, but if you do it right, once is enough.” " , Name:"― Mae West"},

    {content: " “A friend is someone who knows all about you and still loves you.” " , Name:" ― Elbert Hubbard"},

    {content: " “Always forgive your enemies; nothing annoys them so much.” " , Name:" ― Oscar"}
]


function getQoutes() {
    var num = Math.floor(Math.random()*6+1 );
    document.getElementById("qoute").innerHTML = qoutes[num].content;
    document.getElementById("qoute-2").innerHTML =  qoutes[num].Name;

}











