

const ADDITEMBUTTON = document.getElementById("add");
const LIST = document.getElementById("list");

ADDITEMBUTTON.onclick = () => {
    const NEWITEM = prompt("What is the next todo item? ");
    LIST.innerHTML += "<li>" + NEWITEM + " 8==o <button class=\"done\">Complete</button>" + "</li>";
}