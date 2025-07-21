"use strict";
// const link = 'https://api.unsplash.com/search/photos?query=spring&client_id=SouHY7Uul-OxoMl3LL3c0NkxUtjIrKwf3tsGk1JaiVo';
// const url = 'https://api.unsplash.com/search/photos?query=spring&per_page=30&orientation=landscape&client_id=SouHY7Uul-OxoMl3LL3c0NkxUtjIrKwf3tsGk1JaiVo';
// const oneRandomFoto = 'https://api.unsplash.com/photos/random?query=spring&client_id=SouHY7Uul-OxoMl3LL3c0NkxUtjIrKwf3tsGk1JaiVo';
const UUrl = 'https://type.fit/api/quotes';

async function getData() {
    const res = await fetch(UUrl);
    const data = await res.json();
    alert(data);
    prompt(data.urls.regular, data.urls.regular);
}
getData();

// let content = document.querySelector('.main-container');
// // let img = document.createElement('img');
// function createImg() {
//     var img = new Image(); // Создаёт новый элемент img
//     img.className = 'image-class';
//     img.src = data.urls.regular;
//     content.append(img);
// }
// createImg();

