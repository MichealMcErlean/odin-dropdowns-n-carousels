import "./styles.css"
import { greeting } from "./greeting.js";

console.log(greeting);

let dropdownTargets = document.querySelectorAll('.dropdown-target');
const dropdownButtons = document.querySelectorAll('.dropdown-menu>li>button');
const carouselList = document.querySelector(".carousel-list");
const linkCircles = document.querySelectorAll(".link-circle");
const navLeft = document.querySelector('.nav-left');
const navRight = document.querySelector('.nav-right');
const firstCircle = document.querySelector('.lc-1');
const lastCircle = document.querySelector('.lc-5');

dropdownTargets.forEach(target => {
  target.addEventListener('click', () => {
    const menu = target.nextElementSibling;
    if (menu.style.display === "block") {
      menu.style.display = "none";
    } else {
      menu.style.display = "block";
    }
  });
});

dropdownButtons.forEach(target => {
  target.addEventListener('click', () => {
    alert('YES! VICTORY!');
    const menu = target.parentElement.parentElement;
    menu.style.display = "none";
  });
});

linkCircles.forEach((target, index) => {
  target.addEventListener('click', () => {
    const targetSiblings = target.parentElement.querySelectorAll('.link-circle');
    targetSiblings.forEach(sibling => {
      if (sibling.classList.contains('active')) {
        sibling.classList.remove('active');
      } 
    });
    target.classList.add('active'); 
    carouselList.classList.remove('image-1', 'image-2', 'image-3', 'image-4', 'image-5');
    carouselList.classList.add(`image-${index + 1}`);
  });
});

navLeft.addEventListener('click', () => {
  let activeLC;
  linkCircles.forEach((target) => {
    if (target.classList.contains('active')) {
      activeLC = target;
      console.log(activeLC);
      console.log(activeLC.previousElementSibling);
    }
  });
  if (activeLC.previousElementSibling.classList.contains('link-circle')) {
    activeLC.previousElementSibling.click();
  } else {
    lastCircle.click();
  }
});

navRight.addEventListener('click', () => {
  let activeLC;
  linkCircles.forEach(target => {
    if (target.classList.contains('active')) {
      activeLC = target;
    }
  });
  if (activeLC.nextElementSibling.classList.contains('link-circle')) {
    activeLC.nextElementSibling.click();
  } else {
    firstCircle.click();
  }
});

function autoClick() {
  navRight. click();
}
firstCircle.click();
setInterval(autoClick, 5000);