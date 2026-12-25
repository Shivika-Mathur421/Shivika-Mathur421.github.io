// 1. Mobile menu: show or hide the links
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", function () {
  const isOpen = menu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", isOpen);
});

menu.addEventListener("click", function () {
  menu.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", false);
});

// 2. Project filter: hide projects that don't match
const filterButtons = document.querySelectorAll(".filters button");
const projects = document.querySelectorAll("article");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    filterButtons.forEach(function (b) { b.classList.remove("active"); });
    button.classList.add("active");

    const chosen = button.dataset.filter;
    projects.forEach(function (project) {
      const match = chosen === "all" || project.dataset.type === chosen;
      project.classList.toggle("hidden", !match);
    });
  });
});

// 3. Contact form: check the fields, then open an email draft
document.getElementById("contactForm").addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const status = document.getElementById("status");

  if (name === "" || email === "" || message === "") {
    status.textContent = "Please fill in all three fields.";
  } else if (!email.includes("@") || !email.includes(".")) {
    status.textContent = "Please enter a valid email address.";
  } else {
    const body = message + "\n\nFrom: " + name + " (" + email + ")";
    window.open("https://mail.google.com/mail/?view=cm&fs=1&to=sshivika10@gmail.com&su=Portfolio%20message&body=" + encodeURIComponent(body), "_blank");
    status.textContent = "Gmail should open in a new tab. Press send there.";
  }
});
