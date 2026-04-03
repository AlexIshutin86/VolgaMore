// Получаем элементы
const carousel = document.querySelector(".videoCarousel-container");
const arrowBtns = document.querySelectorAll("#scrollLeft, #scrollRight"); // Исправлено
let firstCardWidth;

// Ждем загрузки DOM
document.addEventListener("DOMContentLoaded", () => {
    if (carousel) {
        firstCardWidth = carousel.querySelector(".card").offsetWidth;
    }
});

// Кнопки навигации
if (arrowBtns.length > 0 && carousel) {
    arrowBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const scrollAmount = btn.id === "scrollLeft" ? -firstCardWidth : firstCardWidth;
            carousel.scrollBy({
                left: scrollAmount,
                behavior: "smooth"
            });
        });
    });
}

// Drag and drop функционал
if (carousel) {
    let isDragging = false;
    let startX;
    let startScrollLeft;
    
    // Для мыши
    const dragStart = (e) => {
        isDragging = true;
        carousel.classList.add("dragging");
        startX = e.pageX - carousel.offsetLeft;
        startScrollLeft = carousel.scrollLeft;
        carousel.style.cursor = 'grabbing';
    }
    
    const dragging = (e) => {
        if (!isDragging) return;
        e.preventDefault();
        
        const x = e.pageX - carousel.offsetLeft;
        const walk = (x - startX) * 1.5;
        carousel.scrollLeft = startScrollLeft - walk;
    }
    
    const dragStop = () => {
        isDragging = false;
        carousel.classList.remove("dragging");
        carousel.style.cursor = 'grab';
    }
    
    // Для touch (мобильные устройства)
    const touchStart = (e) => {
        isDragging = true;
        carousel.classList.add("dragging");
        startX = e.touches[0].pageX - carousel.offsetLeft;
        startScrollLeft = carousel.scrollLeft;
    }
    
    const touchMove = (e) => {
        if (!isDragging) return;
        e.preventDefault();
        
        const x = e.touches[0].pageX - carousel.offsetLeft;
        const walk = (x - startX) * 1.5;
        carousel.scrollLeft = startScrollLeft - walk;
    }
    
    // Обработчики для мыши
    carousel.addEventListener("mousedown", dragStart);
    window.addEventListener("mousemove", dragging);
    window.addEventListener("mouseup", dragStop);
    
    // Обработчики для touch
    carousel.addEventListener("touchstart", touchStart);
    window.addEventListener("touchmove", touchMove);
    window.addEventListener("touchend", dragStop);
    
    // Защита от случайных кликов
    let hasMoved = false;
    
    carousel.addEventListener("mousemove", () => {
        hasMoved = true;
    });
    
    carousel.addEventListener("mouseup", (e) => {
        if (hasMoved) {
            e.preventDefault();
            hasMoved = false;
        }
    });
    
    carousel.style.cursor = 'grab';
}