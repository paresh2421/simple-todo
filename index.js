const form = document.querySelector(".todo-form");
const todoInput = document.querySelector(".todo-field");
// const tasks = document.querySelector(".tasks");
const taskList = document.querySelector(".task-list");

// adding the close button
let myNodelist = document.getElementsByTagName("LI");
for (let i = 0; i < myNodelist.length; i++) {
  let span = document.createElement("SPAN");
  let txt = document.createTextNode("\u00D7");
  span.className = "close";
  span.appendChild(txt);
  myNodelist[i].appendChild(span);
}

var close = document.getElementsByClassName("close");
for (let i = 0; i < close.length; i++) {
  close[i].onclick = function () {
    var div = this.parentElement;
    div.style.display = "none";
  };
}

taskList.addEventListener(
  "click",
  function (ev) {
    if (ev.target.tagName === "LI") {
      ev.target.classList.toggle("checked");
    }
  },
  false
);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const todoItem = todoInput.value;
  const li = document.createElement("li");
  const text = document.createTextNode(todoItem);

  li.appendChild(text);
  if (todoItem === "") {
    alert("enter a task");
  } else {
    taskList.appendChild(li);
  }
  todoInput.value = "";

  let span = document.createElement("SPAN");
  let txt = document.createTextNode("\u00D7");
  span.className = "close";
  span.appendChild(txt);
  li.appendChild(span);
  for (let i = 0; i < close.length; i++) {
    close[i].onclick = function () {
      var div = this.parentElement;
      div.style.display = "none";
    };
  }
});
