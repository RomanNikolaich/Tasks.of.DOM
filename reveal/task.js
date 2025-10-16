const reveals = document.querySelectorAll('.reveal');

function showBlock() {
    reveals.forEach(reveal => {
    revealRect = reveal.getBoundingClientRect();
    console.log(revealRect);
    if (revealRect.top < window.innerHeight && revealRect.bottom > 0) {
        reveal.classList.add('reveal_active');
    } else {
        reveal.classList.remove('reveal_active');
}});
}

window.addEventListener('scroll', showBlock);