 export function createAbout(){
 const about=document.querySelector('#Ab');
const top=document.createElement('h1');
top.textContent="About Us";
top.classList="top";
about.appendChild(top);
const description=document.createElement('p');
description.textContent="Welcome to The Laker's cafe, where passion meets the plate. Nestled in the heart of the Addis, we pride ourselves on crafting exceptional dishes made from locally sourced, seasonal ingredients. Whether you are joining us for a relaxed family dinner, a romantic evening, or a lively celebration with friends, our warm ambiance and attentive service ensure a dining experience you won't soon forget. Come for the food, stay for the memories."
description.style.fontSize='20px'
description.classList='desc';
about.appendChild(description);  
}

