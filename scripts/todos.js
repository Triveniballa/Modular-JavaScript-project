import { navbar } from "../components/navbar.js";
import { footer } from "../components/footer.js";
import { displayTodos } from "../modules/displayTodos.js";

// Protect Page
let isLoggedIn = localStorage.getItem("loggedIn");

if (!isLoggedIn) {
  alert("Please login first");
  window.location.href = "login.html";
}

// Load UI
document.getElementById("navbar").innerHTML = navbar();
document.getElementById("footer").innerHTML = footer();

// Fetch Todos
async function fetchTodos() {
  let res = await fetch("https://jsonplaceholder.typicode.com/todos");
  let data = await res.json();
  displayTodos(data.slice(0, 20));
}

fetchTodos();
