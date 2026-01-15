// DOM Selection
// 1. document.getElementById() -> mengembalikan element
const judul = document.getElementById('judul');
judul.style.color = 'maroon';
judul.style.backgroundColor = '#ccc';
judul.innerHTML = 'Sandhika Galih';

// 2. document.getElementsByTagName() -> mengembalikan HTMLCollection
const p = document.getElementsByTagName('p');

for (let i = 0; i < p.length; i++) {
    p[i].style.backgroundColor = 'lightblue';
}

const h1 = document.getElementsByTagName('h1')[0];
h1.style.fontSize = '50px'; // Perbaikan: h1 (angka 1), bukan hl

// 3. document.getElementsByClassName() -> mengembalikan HTMLCollection
const p1 = document.getElementsByClassName('p1')[0];
p1.innerHTML = 'Ini diubah dari javascript'; // Perbaikan: p1 (angka 1), bukan pl