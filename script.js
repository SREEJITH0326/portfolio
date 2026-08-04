// Welcome message
const words = [
    "AI Engineer"
    
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingElement = document.querySelector(".typing");

function typeEffect(){

    const currentWord = words[wordIndex];

    if(isDeleting){

        typingElement.textContent =
        currentWord.substring(0,charIndex--);

    }

    else{

        typingElement.textContent =
        currentWord.substring(0,charIndex++);

    }

    let speed = 120;

    if(!isDeleting && charIndex===currentWord.length+1){

        speed = 1800;

        isDeleting = true;

    }

    else if(isDeleting && charIndex===0){

        isDeleting=false;

        wordIndex=(wordIndex+1)%words.length;

    }

    setTimeout(typeEffect,speed);

}

typeEffect();


const reveals = document.querySelectorAll(".reveal");

function revealSections() {

    reveals.forEach(section => {

        const windowHeight = window.innerHeight;
        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop < windowHeight - 100) {
            section.classList.add("active");
        }

    });

}

window.addEventListener("scroll", revealSections);
window.addEventListener("load", revealSections);