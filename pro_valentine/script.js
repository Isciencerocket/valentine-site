// Typing Effect
const music = document.getElementById("bgMusic");

// Start music on ANY user interaction
function startMusic() {
  music.play().catch(() => {});
  document.removeEventListener("click", startMusic);
  document.removeEventListener("touchstart", startMusic);
}

document.addEventListener("click", startMusic);
document.addEventListener("touchstart", startMusic);


const text = "From the moment you came into my life, everything became brighter ❤️";
let i = 0;

function typing() {
  if (i < text.length) {
    document.getElementById("typing").innerHTML += text.charAt(i);
    i++;
    setTimeout(typing, 60);
  }
}
typing();

// Moving NO button 😈
const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseover", () => {
  noBtn.style.position = "absolute";
  noBtn.style.top = Math.random() * 80 + "%";
  noBtn.style.left = Math.random() * 80 + "%";
});

// YES clicked
function yesClicked() {
  document.getElementById("lovePopup").classList.add("show");
}
function closePopup() {
  document.getElementById("lovePopup").classList.remove("show");
}


// Floating Hearts
const hearts = document.querySelector(".hearts");

setInterval(() => {
  const heart = document.createElement("div");
  heart.innerHTML = "❤️";
  heart.style.position = "absolute";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animation = "float 5s linear";
  heart.style.fontSize = (20 + Math.random()*20)+"px";
  hearts.appendChild(heart);

  setTimeout(() => heart.remove(), 5000);
}, 300);

// heart animation
const style = document.createElement('style');
style.innerHTML = `
@keyframes float {
  0% { transform: translateY(100vh); opacity:1; }
  100% { transform: translateY(-10vh); opacity:0; }
}`;
document.head.appendChild(style);

const slides = document.querySelectorAll(".slide");
let current = 0;

function changeSlide() {
  slides[current].classList.remove("active");

  current = (current + 1) % slides.length;

  slides[current].classList.add("active");
}

setInterval(changeSlide, 3000); // change every 3 sec
