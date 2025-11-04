document.addEventListener('DOMContentLoaded', function() {
    let slideIndex = 0;
    const slides = document.querySelector('.slides-marinenko');
    const slideElements = document.querySelectorAll('.slide-marinenko');
    const totalSlides = slideElements.length;
    
    // Функция показа текущего слайда
    function showSlide(index) {
        slideIndex = index;
        if (index >= totalSlides) {slideIndex = 0;}
        if (index < 0) {slideIndex = totalSlides - 1;}
        
        slides.style.transform = `translateX(-${slideIndex * 100}%)`;
    }
    
    // Обработчики для кнопок - только по клику
    document.querySelector('.slider-marinenko .next').addEventListener('click', () => {
        showSlide(slideIndex+1);
    });
    
    document.querySelector('.slider-marinenko .prev').addEventListener('click', () => {
        showSlide(slideIndex-1);
    });
    
    // Инициализация - показываем первый слайд
    showSlide(slideIndex);
});