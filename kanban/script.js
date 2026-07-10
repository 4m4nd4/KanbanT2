//https://developer.mozilla.org/en-US/docs/Web/API/HTML_Drag_and_Drop_API
//querySelectorAll: is a JavaScript method used to select multiple elements from an HTML page at once.

const cards = document.querySelectorAll(".card");
const lists = document.querySelectorAll(".list");

//for (const card of cards): Creates a loop that iterates over each element in the `cards` collection (usually selected using `document.querySelectorAll`).
for (const card of cards) {
    card.addEventListener("dragstart", dragStart);
    card.addEventListener("dragend", dragEnd);
}

//Calling grag and drop functions/events
for (const list of lists) {
    list.addEventListener("dragover", dragOver);
    list.addEventListener("dragenter", dragEnter);
    list.addEventListener("dragleave", dragLeave);
    list.addEventListener("drop", dragDrop);
}

function dragStart(e) {
    //Allows the drop location to know which element is being moved when you release it
    e.dataTransfer.setData("text/plain", this.id);
}

function dragEnd() {
  console.log("Drag ended");
}

function dragOver(e) {
  //By default, browsers don't allow you to drop elements onto other elements.
  e.preventDefault();
}

//This: It is the HTML container (the drop zone div) that is receiving the dragged item.
function dragEnter(e) {
  e.preventDefault();
  this.classList.add("over");
}

function dragLeave(e) {
  this.classList.remove("over");
}

function dragDrop(e) {
  const id = e.dataTransfer.getData("text/plain");
  const card = document.getElementById(id);

  this.appendChild(card);
  this.classList.remove("over");
}