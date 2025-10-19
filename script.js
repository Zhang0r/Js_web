//  Part 1: Introduction 
console.log("Student: Sailaubek Zhangir, Group: SE-2434");
alert("Hello, JavaScript World!");

// Task 1: Variables & Operators
let name = "Zhangir";
let age = 18;
let isStudent = true;
console.log("Name:", name);
console.log("Age + 5 =", age + 5);
console.log("Is Student:", isStudent);
console.log("Greeting:", "Hello, " + name + "!");

//  Part 2: DOM Manipulation 
// Task 2
function changeText() {
  document.getElementById("text").innerText = "Text has been changed!";
}

// Task 3
function changeColor() {
  document.getElementById("colorBox").style.backgroundColor = "purple";
}
function changeFont() {
  document.getElementById("colorBox").style.fontSize = "24px";
}

// Task 4
function addItem() {
  const li = document.createElement("li");
  li.textContent = "New Item";
  document.getElementById("myList").appendChild(li);
}
function removeItem() {
  const list = document.getElementById("myList");
  if (list.lastElementChild) list.removeChild(list.lastElementChild);
}

// Part 3: Events 
// Task 5
const hoverBox = document.getElementById("hoverBox");
hoverBox.addEventListener("mouseover", () => hoverBox.style.backgroundColor = "purple");
hoverBox.addEventListener("mouseout", () => hoverBox.style.backgroundColor = "lightgray");

// Task 6
const inputField = document.getElementById("inputField");
const liveText = document.getElementById("liveText");
inputField.addEventListener("keyup", () => {
  liveText.textContent = inputField.value;
});

// Task 7
function add() {
  result(Number(num1.value) + Number(num2.value));
}
function sub() {
  result(Number(num1.value) - Number(num2.value));
}
function mul() {
  result(Number(num1.value) * Number(num2.value));
}
function div() {
  result(Number(num1.value) / Number(num2.value));
}
function result(val) {
  document.getElementById("calcResult").innerText = "Result: " + val;
}

//  Part 4: To-Do List 
let tasks = [];
function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();
  if (taskText === "") return alert("Please enter a task!");

  tasks.push(taskText);
  const li = document.createElement("li");
  li.textContent = taskText;

  li.onclick = () => li.classList.toggle("completed");

  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.onclick = () => li.remove();

  li.appendChild(delBtn);
  document.getElementById("taskList").appendChild(li);

  input.value = "";
}
