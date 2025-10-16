const book = document.getElementById('book');
const fontControl = document.querySelectorAll('.font-size');

const fontColor = document.querySelectorAll('.color');
const fontBG = document.querySelectorAll('.book__control_background > .color');

let fontColorArray = Array.from(fontColor);

let fontBGArray = Array.from(fontBG);

let fontControlArray = Array.from(fontControl);

fontControlArray.forEach(font => {
    font.addEventListener('click', function(event) {
        event.preventDefault();
        fontControlArray.forEach(f => f.classList.remove('font-size_active'));
        
        font.classList.add('font-size_active');

        book.classList.remove('book_fs-small', 'book_fs-big');

        if (font.classList.contains('font-size_small')) {
            book.classList.add('book_fs-small');
        } else if (font.classList.contains('font-size_big')) {
            book.classList.add('book_fs-big');
        }

    });
});

fontColorArray.forEach(font => {
    font.addEventListener('click', function(event) {
        event.preventDefault();
        fontColorArray.forEach(f => f.classList.remove('color_active'));
        
        font.classList.add('color_active');

        book.classList.remove('book_color-black', 'book_color-gray', 'book_color-whitesmoke');

        const textColor = font.dataset.textColor;
        if (textColor) {
            book.classList.add(`book_color-${textColor}`);
        }
})});

fontBGArray.forEach(font => {
    font.addEventListener('click', function(event) {
        event.preventDefault();
        fontBGArray.forEach(f => f.classList.remove('color_active'));
        
        font.classList.add('color_active');

        book.classList.remove('book_bg-black', 'book_bg-black', 'book_bg-white');

        const bgColor = font.dataset.bgColor;
        if (bgColor) {
            book.classList.add(`book_bg-${bgColor}`);
        }
        
})});