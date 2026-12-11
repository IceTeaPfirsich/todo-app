const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const counter = document.getElementById("counter");
const clearDone = document.getElementById("clear-done");

let todos = JSON.parse(localStorage.getItem("todos") || "[]");

function save() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function render() {
  list.innerHTML = "";
  todos.forEach((todo, i) => {
    const li = document.createElement("li");
    if (todo.done) li.classList.add("done");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.done;
    checkbox.addEventListener("change", () => {
      todos[i].done = checkbox.checked;
      save(); render();
    });

    const text = document.createElement("span");
    text.textContent = todo.text;

    const del = document.createElement("button");
    del.className = "delete";
    del.textContent = "✕";
    del.title = "Löschen";
    del.addEventListener("click", () => {
      todos.splice(i, 1);
      save(); render();
    });

    li.append(checkbox, text, del);
    list.appendChild(li);
  });
  const open = todos.filter(t => !t.done).length;
  counter.textContent = `${open} offen`;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  todos.push({ text, done: false });
  input.value = "";
  save(); render();
});

clearDone.addEventListener("click", () => {
  todos = todos.filter(t => !t.done);
  save(); render();
});

render();
