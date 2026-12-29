// 1
document.getElementById("mainTitle").innerText = "Welcome to JavaScript DOM";

// 2
document.getElementById("introText").textContent = "Practice DOM manipulation today.";

// 3
document.getElementById("messageBox").innerHTML = "<strong>Learning JavaScript is fun!</strong>";

// 4
document.getElementById("learnLink").setAttribute("class", "highlight");

// 5
let link = document.getElementById("learnLink").getAttribute("href");
document.getElementById("linkText").innerText = link;

// 6
document.getElementById("aboutText").style.color = "blue";

// 7
document.getElementById("noticeBox").style.backgroundColor = "lightgreen";

// 8
let cards = document.getElementsByClassName("card");
for (let i = 0; i < cards.length; i++) {
    cards[i].style.border = "3px dashed black";
}

// 9
let headings = document.getElementsByTagName("h2");
for (let i = 0; i < headings.length; i++) {
    headings[i].style.fontStyle = "italic";
}

// 10
document.querySelector(".skill").style.color = "red";

// 11
let skills = document.querySelectorAll(".skill");
skills.forEach(function(skill) {
    skill.style.margin = "10px";
});

// 12
let li = document.createElement("li");
li.textContent = "Python";
document.getElementById("skillList").appendChild(li);

// 13
let box = document.getElementById("noteBox");
let note = document.getElementById("oldNote");
box.removeChild(note);

// 14
let newP = document.createElement("p");
newP.textContent = "Registration is now open.";
let box2 = document.getElementById("updateBox");
let old = document.getElementById("oldMessage");
box2.replaceChild(newP, old);

// 15
let li2 = document.createElement("li");
li2.textContent = "Git";
let list = document.getElementById("skillList");
let css = document.getElementById("cssSkill");
list.insertBefore(li2, css);

// 16
let value = document.getElementById("messageBox").innerHTML;
document.getElementById("linkText").textContent = value;

// 17
document.getElementById("learnLink").style.textDecoration = "none";

// 18
document.querySelector("p").textContent = "Welcome, web developers!";

// 19
let allCards = document.querySelectorAll("div.card");
allCards.forEach(function(card) {
    card.style.backgroundColor = "lightblue";
});

// 20
let paragraphs = document.getElementsByTagName("p");
for (let i = 0; i < paragraphs.length; i++) {
    paragraphs[i].style.margin = "10px";
}
// 21. section, ID aboutSection: Create a <p> containing "We offer beginner-friendly courses." and append it to the section.
const aboutPara = document.createElement("p");
aboutPara.textContent = "We offer beginner-friendly courses.";
document.getElementById("aboutSection").appendChild(aboutPara);

// 22. li, ID jsSkill: Delete the JavaScript list item using remove().
document.getElementById("jsSkill").remove();

// 23. div, class card: Select the first course card using querySelector() and remove it from the page.
document.querySelector("div.card").remove();

// 24. li, ID htmlSkill: Create a new <li> containing "Web Design" and replace htmlSkill inside skillList using replaceChild().
const skillList = document.getElementById("skillList");
const htmlSkill = document.getElementById("htmlSkill");
const webDesignLi = document.createElement("li");
webDesignLi.textContent = "Web Design";
skillList.replaceChild(webDesignLi, htmlSkill);

// 25. p, ID oldMessage: Create a <p> containing "Important update!" and insert it before oldMessage inside updateBox using insertBefore().
const updateBox = document.getElementById("updateBox");
const oldMessage = document.getElementById("oldMessage");
const importantPara = document.createElement("p");
importantPara.textContent = "Important update!";
updateBox.insertBefore(importantPara, oldMessage);