export function displayTodos(data) {
  let container = document.getElementById("todos-container");
  container.innerHTML = "";

  data.forEach(todo => {
    let div = document.createElement("div");
    div.style.border = "1px solid gray";
    div.style.padding = "10px";
    div.style.margin = "10px";

    let title = document.createElement("h4");
    title.innerText = todo.title;

    let status = document.createElement("p");
    status.innerText = todo.completed ? "✅ Completed" : "❌ Not Completed";

    div.append(title, status);
    container.append(div);
  });
}
