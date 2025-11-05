// ტექსტის ფერის შეცვლა
const redBtn = document.querySelector(".btn-red");
const blueBtn = document.querySelector(".btn-blue");
const greenBtn = document.querySelector(".btn-green ");

redBtn.addEventListener("click", function () {
  headline.style.color = "red";
});
blueBtn.addEventListener("click", function () {
  headline.style.color = "blue";
});
greenBtn.addEventListener("click", function () {
  headline.style.color = "green";
});

// პროფილის დამალვა
const profile = document.querySelector(".profile-card");
const toggleBtn = document.querySelector("#toggleBtn");

toggleBtn.addEventListener("click", function () {
  if (profile.classList.contains("hidden")) {
    profile.classList.remove("hidden");
    toggleBtn.textContent = "Close";
  } else {
    profile.classList.add("hidden");
    toggleBtn.textContent = "Open";
  }
});

//სიმბოლოების დათვლა

const textarea = document.getElementById("text-area");
const counter = document.getElementById("counter");

textarea.addEventListener("input", function () {
  const textLength = textarea.value.length;
  counter.textContent = `სიმბოლოების რაოდენობა ${textLength}`;
});

//ფოტოების გალერია
const mainPhoto = document.querySelector("#mainImage");

btn1.addEventListener("click", function () {
  mainPhoto.src = "img/photo1.jpg";
});

btn2.addEventListener("click", function () {
  mainPhoto.src = "img/photo2.jpg";
});

btn3.addEventListener("click", function () {
  mainPhoto.src = "img/photo3.jpg";
});
