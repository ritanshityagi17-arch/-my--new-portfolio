// Typing Animation

const typingText = document.getElementById("typing");

const words = [
    "Web Developer",
    "AI & ML Enthusiast",
    "AWS Student Leader",
    "Open Source Contributor",
    "UI/UX Learner"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!isDeleting) {
        typingText.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {
            isDeleting = true;

            setTimeout(typeEffect, 1500);
            return;
        }
    }
    else {

        typingText.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {
            isDeleting = false;
            wordIndex++;

            if (wordIndex >= words.length) {
                wordIndex = 0;
            }
        }
    }

    setTimeout(
        typeEffect,
        isDeleting ? 50 : 100
    );
}

typeEffect();


// Dark / Light Mode

const themeBtn =
    document.getElementById("theme-toggle");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if (
        document.body.classList.contains(
            "light-mode"
        )
    ) {
        themeBtn.textContent = "☀️";
    } else {
        themeBtn.textContent = "🌙";
    }
});


// Scroll Reveal Animation

const observer =
new IntersectionObserver(

(entries) => {

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.style.opacity = "1";

entry.target.style.transform =
"translateY(0px)";

}

});

},

{
threshold: 0.15
}

);

const sections =
document.querySelectorAll(
".section, .card, .timeline-content, .cert-card"
);

sections.forEach(item => {

item.style.opacity = "0";

item.style.transform =
"translateY(40px)";

item.style.transition =
"all 0.8s ease";

observer.observe(item);

});


// Navbar Active Link

const navLinks =
document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

let current = "";

document
.querySelectorAll("section")
.forEach(section => {

const sectionTop =
section.offsetTop - 150;

if (
pageYOffset >= sectionTop
) {
current = section.getAttribute("id");
}

});

navLinks.forEach(link => {

link.classList.remove("active");

if (
link.getAttribute("href") ===
"#" + current
) {
link.classList.add("active");
}

});

});


// Smooth Fade On Load

window.addEventListener("load", () => {

document.body.style.opacity = "0";

setTimeout(() => {

document.body.style.transition =
"opacity 1s ease";

document.body.style.opacity = "1";

}, 100);

});


// Floating Effect On Hero Image

const heroImage =
document.querySelector(".hero-image img");

if(heroImage){

setInterval(() => {

heroImage.animate(

[
{
transform:
"translateY(0px)"
},
{
transform:
"translateY(-10px)"
},
{
transform:
"translateY(0px)"
}
],

{
duration:3000,
iterations:1
}

);

},3000);

}


// Button Hover Glow

const buttons =
document.querySelectorAll(".btn");

buttons.forEach(btn => {

btn.addEventListener("mouseenter", () => {

btn.style.boxShadow =
"0 0 25px rgba(0,212,255,0.6)";

});

btn.addEventListener("mouseleave", () => {

btn.style.boxShadow =
"none";

});

});


// Console Message

console.log(
"Welcome to Ritanshi Tyagi's Portfolio 🚀"
);


