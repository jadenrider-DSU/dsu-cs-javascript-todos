
const ADDITEMBUTTON = document.getElementById("add");
const LIST = document.getElementById("list");

function deleteElement(element) {
    element.remove();
}

ADDITEMBUTTON.onclick = () => {
    const NEWITEM = prompt("Item Name");
    const NEWITEMID = NEWITEM.replaceAll(" ", "_");
    const DESCRIPTION = prompt("Description");
    LIST.innerHTML += '<li id=' + NEWITEMID + '>' + NEWITEM +  ' <br><p>' + DESCRIPTION + '</p> <button onclick="'+ NEWITEMID +'.remove()">Complete</button><br><br></li>';
}