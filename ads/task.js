const rotators = document.querySelectorAll('.rotator');

rotators.forEach(rotator => {
    const rots = rotator.querySelectorAll('.rotator__case');
    let index = 0;
    let interval;

    function rotate() {
        // Удаляется класс 'rotator__case_active' у всех
        rots.forEach(rot => {
            rot.classList.remove('rotator__case_active');
        });
        
        // Добавляем класс 'rotator__case_active' к текущему
        rots[index].classList.add('rotator__case_active');

        // Получаем значение data-атрибутов
        const dataSpeed = Number(rots[index].getAttribute('data-speed'));
        const dataColor = rots[index].getAttribute('data-color');
        rots[index].style.color = dataColor;
        
        // Переходим к следующему
        index++;
        if (index >= rots.length) {
            index = 0;
        }

        // Запускаем интервал
        clearInterval(interval);
        interval = setInterval(rotate, dataSpeed);
    };
    
    rotate()
});
    