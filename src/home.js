import ritualImgPath from './Ritual.jpg'
 export function createHome(){
const container=document.querySelector('#content');
const home=document.querySelector('#h');
const headline=document.createElement('h1');
headline.textContent="Laker's Cafe";
headline.style.color=' brown';
headline.style.textAlign = "center";
home.appendChild(headline);
const subHeadline=document.createElement('h2');
subHeadline.textContent=" Welcome to Laker's Cafe";
subHeadline.style.color='brown';
subHeadline.style.textAlign = "center";
home.appendChild(subHeadline);
const image=document.createElement('img');
image.src=ritualImgPath;
image.style.width="1264.5px";
image.style.height="600px"
home.appendChild(image); 
}

