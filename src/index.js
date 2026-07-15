import './style.css';
import { createHome } from "./home.js";
import { createMenu } from "./menu.js";
import { createAbout } from "./about.js";

const homeDiv = document.querySelector('#h');
const menuDiv = document.querySelector('#M');
const aboutDiv = document.querySelector('#Ab');

const homeBtn = document.querySelector('#ho a');
const aboutBtn = document.querySelector('#ab a');
const menuBtn = document.querySelector('#me a');

function hideAllPages() {
  homeDiv.style.display = 'none';
  menuDiv.style.display = 'none';
  aboutDiv.style.display = 'none';
}

homeBtn.addEventListener('click', (e) => {
  e.preventDefault(); 
  hideAllPages();
  homeDiv.style.display = '';
});

aboutBtn.addEventListener('click', (e) => {
  e.preventDefault();
  hideAllPages();
  aboutDiv.style.display = '';
});

menuBtn.addEventListener('click', (e) => {
  e.preventDefault();
  hideAllPages();
  menuDiv.style.display = '';
});

function init() {

  createHome();
  createMenu();
  createAbout();

 
  hideAllPages();
  homeDiv.style.display = 'block';
}

init();
