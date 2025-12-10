import { navbar } from "../components/navbar.js";
import { footer } from "../components/footer.js";

document.getElementById("navbar").innerHTML = navbar();
document.getElementById("footer").innerHTML = footer();

window.login = function () {
  let storedUser = JSON.parse(localStorage.getItem("user"));

  if (
    storedUser.email === email.value &&
    storedUser.password === password.value
  ) {
    alert("Login Successful");
    localStorage.setItem("loggedIn", true);
    window.location.href = "todos.html";
  } else {
    alert("Wrong Credentials");
  }
};
