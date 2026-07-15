export function createMenu(){
const container=document.querySelector('#content');
const menu=document.querySelector('#M');
menu.classList='menu';
const item1=document.createElement('div');
const headline=document.createElement('h1');
headline.textContent="Menu";
headline.classList="headline";
menu.appendChild(headline);
item1.style.height='200px';
item1.style.width='200px';
item1.classList="item1";
menu.appendChild(item1)
const item2=document.createElement('div');
item2.style.height='200px';
item2.style.width='200px';
item2.classList="item2";
menu.appendChild(item2);

const item3=document.createElement('div');
item3.style.height='200px';
item3.style.width='200px';
item3.classList="item3";
menu.appendChild(item3);

const item4=document.createElement('div');
item4.style.height='200px';
item4.style.width='200px';
item4.classList="item4";
menu.appendChild(item4);

const item5=document.createElement('div');
item5.style.height='200px';
item5.style.width='200px';
item5.classList="item5";
menu.appendChild(item5);

const item6=document.createElement('div');
item6.style.height='200px';
item6.style.width='200px';
item6.classList="item6";
menu.appendChild(item6);

const title1=document.createElement('h2');
title1.textContent="Burger";
title1.style.color="white";
item1.appendChild(title1)

const title2=document.createElement('h2');
title2.textContent="Club sandwich";
title2.style.color="white";
item2.appendChild(title2)

const title3=document.createElement('h2');
title3.textContent="Chicken";
title3.style.color="white";
item3.appendChild(title3)

const title4=document.createElement('h2');
title4.textContent="Salad";
title4.style.color="white";
item4.appendChild(title4)

const title5=document.createElement('h2');
title5.textContent="Omeleltte";
title5.style.color="white";
item5.appendChild(title5)

const title6=document.createElement('h2');
title6.textContent="Pizza";
title6.style.color="white";
item6.appendChild(title6)

}



