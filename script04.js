// DOM Slection
// document.getElementByTagName()
// document.getElementTagName()
//Document.getElementClassName()

// document.qurySelector() -> element
// const p4 = document.querySelector('#b p');
// p4.computedStyleMap.color = 'green';
// p4.computedStyleMap.fontSize = '30px';

// const li2 = document.querySelector('selection#b ul li:nth-child(2)');
// li2.style.backgroundColor = 'orange';

// const p = document.querySelector('p');
// p.innerHTML = 'ini diubah melalui javascript';

// document.querySelectorALL()
// const p = document.querySelectorAll('p');
// for( let i = 0; i < p.length; i++ ) {
    // p[i].style.backgroundColor = 'lightblue';
// }

const sectionB = document.querySelector('section#b')
const p4 = sectionB.getElementsByTagName('p')[0];
p4.style.backgroundColor = 'orange';