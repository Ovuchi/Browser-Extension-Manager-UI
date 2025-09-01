"use strict";
const body = document.querySelector("body");
const mode = document.querySelector(".moon");
const current = document.querySelector(".current");
const moonIcon = document.querySelector(".moon-icon");
const paragraphs = document.querySelectorAll("p");

// const init = function () {
//   body.style.background = "var(--bg-body)";

//   document.querySelectorAll(".nav-bar, .btn, .ex").forEach((el) => {
//     el.style.background = "var(--bg-primary)";
//   });

//   document.querySelectorAll("h1, h3, .btn").forEach((el) => {
//     el.style.color = "var(--text-primary)";
//   });

//   current.style.backgroundColor = "hsl(3, 71%, 56%)";

//   current.style.color = "var(--bg-primary)";
// };

// init();

// mode.addEventListener("click", function () {
//   body.style.background = "linear-gradient(180deg, #040918 0%, #091540 100%)";

//   document.querySelectorAll(".nav-bar, .btn, .ex").forEach((el) => {
//     el.style.background = "hsl(226, 25%, 17%)";
//   });

//   document.querySelectorAll("h1, h3, .btn").forEach((el) => {
//     el.style.color = "hsl(200, 60%, 99%)";
//   });

//   paragraphs.forEach((p) => {
//     p.style.color = "hsl(0, 0%, 78%)";
//   });

//   current.style.backgroundColor = "hsl(3, 71%, 56%)";

//   current.style.color = "var(--text-primary)";

//   current.style.border = "none";

//   mode.style.backgroundColor = "hsl(225, 23%, 24%)";

//   moonIcon.src = "./assets/images/icon-sun.svg";
// });

const toggleBtn = document.getElementById("theme-toggle");
const icon = document.getElementById("moon-icon");
const btnAll = document.querySelector(".btn-all");
const btnActive = document.querySelector(".btn-active");
const btnInactive = document.querySelector(".btn-inactive");

const activeItems = document.querySelectorAll(".ex.active");
const inactiveItems = document.querySelectorAll(".ex.inactive");

toggleBtn.addEventListener("click", function () {
  //switch betweem light and dark
  document.body.classList.toggle("dark");
  current.style.border = "none";

  //change icon based on mode
  if (document.body.classList.contains("dark")) {
    icon.src = "./assets/images/icon-sun.svg";
    current.style.color = "hsl(227, 75%, 14%)";
  } else {
    icon.src = "./assets/images/icon-moon.svg";
    current.style.color = "var(--bg-primary)";
  }
  current.style.backgroundColor = "hsl(3, 71%, 56%)";
});

//Show ALL
btnAll.addEventListener("click", function () {
  activeItems.forEach((item) => item.classList.remove("hide"));
  inactiveItems.forEach((item) => item.classList.remove("hide"));
});

//Show ONLY active
btnActive.addEventListener("click", function () {
  activeItems.forEach((item) => item.classList.remove("hide"));
  inactiveItems.forEach((item) => item.classList.add("hide"));
});

//Show ONLY inactive
btnInactive.addEventListener("click", function () {
  inactiveItems.forEach((item) => item.classList.remove("hide"));
  activeItems.forEach((item) => item.classList.add("hide"));
});
