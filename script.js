// =========================
// MUSIC
// =========================

const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");

musicBtn.addEventListener("click", () => {

bgMusic.play();

musicBtn.innerHTML = "❤️ Playing... ❤️";

setTimeout(() => {
autoScroll();
},1000);

});

// =========================
// REVEAL TEXT
// =========================

const reveals =
document.querySelectorAll(".reveal");

function revealText(){

reveals.forEach(item => {

const top =
item.getBoundingClientRect().top;

if(top < window.innerHeight - 250){

item.classList.add("active");

}

});

}

window.addEventListener(
"scroll",
revealText
);

// =========================
// LOVE COUNTER
// =========================

function updateCounter(){

const startDate =
new Date("2025-03-13T00:00:00");

const now = new Date();

const diff = now - startDate;

const days =
Math.floor(diff/(1000*60*60*24));

const hours =
Math.floor((diff/(1000*60*60))%24);

const minutes =
Math.floor((diff/(1000*60))%60);

const seconds =
Math.floor((diff/1000)%60);

document.getElementById("counter")
.innerHTML =

`${days} Days ❤️<br>
${hours} Hours ❤️<br>
${minutes} Minutes ❤️<br>
${seconds} Seconds ❤️`;

}

setInterval(updateCounter,1000);

updateCounter();

// =========================
// FLOATING HEARTS
// =========================

function createHeart(){

const heart =
document.createElement("div");

heart.classList.add("heart");

heart.innerHTML = "❤️";

heart.style.left =
Math.random()*100 + "vw";

heart.style.fontSize =
(Math.random()*20 + 15) + "px";

heart.style.animationDuration =
(Math.random()*4 + 5) + "s";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},9000);

}

setInterval(createHeart,700);

// =========================
// PHOTO SLIDESHOW
// =========================

const images = [

"image1.jpeg",
"image2.jpeg",
"image3.jpeg",
"image4.jpeg",
"image5.jpeg",
"image6.jpeg"

];

const captions = [

"One of my favorite memories ❤️",

"Every moment with you feels special ❤️",

"A smile I'll never forget ❤️",

"You make ordinary days beautiful ❤️",

"My favorite person ❤️",

"And My Favorite Future ❤️"

];

let slideshowStarted = false;

const slideImage =
document.getElementById("slideImage");

const photoCaption =
document.getElementById("photoCaption");

// =========================
// AUTO SCROLL
// =========================

let scrolling;

function autoScroll(){

scrolling = setInterval(()=>{

window.scrollBy(0,2);

const photoSection =
document.getElementById("photoSection");

const rect =
photoSection.getBoundingClientRect();

if(
rect.top < 80 &&
!slideshowStarted
){

clearInterval(scrolling);

slideshowStarted = true;

startSlideshow();

}

if(
window.innerHeight +
window.scrollY >=
document.body.scrollHeight
){

clearInterval(scrolling);

}

},20);

}

// =========================
// START SLIDESHOW
// =========================

function startSlideshow(){

let count = 0;

const slideInterval = setInterval(()=>{

slideImage.style.opacity = 0;

setTimeout(()=>{

slideImage.src =
images[count];

photoCaption.innerHTML =
captions[count];

slideImage.className = "";

if(count % 3 === 0){

slideImage.classList.add(
"fadeIn"
);

}
else if(count % 3 === 1){

slideImage.classList.add(
"zoomIn"
);

}
else{

slideImage.classList.add(
"slideIn"
);

}

slideImage.style.opacity = 1;

},500);

count++;

if(count >= images.length){

clearInterval(slideInterval);

setTimeout(()=>{

photoCaption.innerHTML =
"Thank You For These Beautiful Memories ❤️";

setTimeout(()=>{

photoCaption.innerHTML =
"And Many More Memories To Come ❤️";

setTimeout(()=>{

autoScroll();

},2000);

},2000);

},2000);

}

},3000);

}

// =========================
// BLOW CANDLE
// =========================

function blowCandle(){

const cake =
document.getElementById(
"cakeVisual"
);

const msg =
document.getElementById(
"wishMessage"
);

cake.innerHTML = "🎂";

msg.innerHTML =
"✨ Wish Accepted ❤️ ✨";

setTimeout(()=>{

cake.innerHTML = "🔪 🎂";

},1000);

setTimeout(()=>{

cake.innerHTML =
"🍰 &nbsp;&nbsp; 🍰";

msg.innerHTML =
"🎉 Happy Birthday Sherlin ❤️ 🎉";

launchConfetti();

},2000);

}

// =========================
// CONFETTI
// =========================

function launchConfetti(){

for(let i=0;i<60;i++){

const heart =
document.createElement("div");

heart.classList.add(
"heart"
);

const emojis = [

"❤️",
"💖",
"💘",
"✨",
"🎉"

];

heart.innerHTML =

emojis[
Math.floor(
Math.random() *
emojis.length
)
];

heart.style.left =
Math.random()*100 + "vw";

heart.style.fontSize =
(Math.random()*25 + 20)
+ "px";

document.body.appendChild(
heart
);

setTimeout(()=>{

heart.remove();

},5000);

}

}