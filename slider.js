// Слайдер с циклической прокруткой (связный список)
(function () {
    const container = document.querySelector('.services-cards');
    const prevBtn = document.querySelector('.services-navigation.prev');
    const nextBtn = document.querySelector('.services-navigation.next');
    
    if (!container || !prevBtn || !nextBtn) return;
  
    const originalCards = Array.from(container.querySelectorAll('.services-card'));
    if (originalCards.length === 0) return;
  
    const totalCards = originalCards.length;
    let currentIndex = 0;
    const cardWidth = 320; // 300px + 20px gap
    let isTransitioning = false;
  
    // Клонируем карточки для создания связного списка
    // Добавляем копии в конец для бесшовной прокрутки
    originalCards.forEach(card => {
        const clone = card.cloneNode(true);
        container.appendChild(clone);
    });
  
    // Получаем все карточки (оригиналы + клоны)
    const allCards = Array.from(container.querySelectorAll('.services-card'));
  
    // Устанавливаем начальную позицию
    container.style.transform = `translateX(0px)`;
    container.style.transition = 'transform 0.3s ease';
  
    // Функция прокрутки
    function scrollToIndex(index) {
        if (isTransitioning) return;
        isTransitioning = true;
        
        const offset = -index * cardWidth;
        container.style.transition = 'transform 0.3s ease';
        container.style.transform = `translateX(${offset}px)`;
        
        setTimeout(() => {
            // Если достигли клонов, мгновенно перемещаемся к оригиналам
            if (index >= totalCards) {
                // Переход с клонов на оригиналы
                currentIndex = index - totalCards;
                container.style.transition = 'none';
                container.style.transform = `translateX(${-currentIndex * cardWidth}px)`;
            } else if (index < 0) {
                // Переход назад
                currentIndex = totalCards - 1;
                container.style.transition = 'none';
                container.style.transform = `translateX(${-currentIndex * cardWidth}px)`;
            } else {
                currentIndex = index;
            }
            
            isTransitioning = false;
        }, 300);
    }
  
    // Обработчики кнопок
    prevBtn.addEventListener('click', () => {
        if (currentIndex === 0) {
            // Переходим на последнюю карточку
            currentIndex = totalCards - 1;
            const offset = -currentIndex * cardWidth;
            container.style.transition = 'none';
            container.style.transform = `translateX(${offset}px)`;
            
            setTimeout(() => {
                scrollToIndex(currentIndex - 1);
            }, 50);
        } else {
            scrollToIndex(currentIndex - 1);
        }
    });
    
    nextBtn.addEventListener('click', () => {
        scrollToIndex(currentIndex + 1);
    });
  
    // Клавиатурная навигация
    container.setAttribute('tabindex', '0');
    container.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
            e.preventDefault();
            nextBtn.click();
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            prevBtn.click();
        }
    });
  
    // Адаптивность
    function handleResize() {
        const screenWidth = window.innerWidth;
        if (screenWidth <= 1024) {
            prevBtn.style.display = 'none';
            nextBtn.style.display = 'none';
        } else {
            prevBtn.style.display = 'flex';
            nextBtn.style.display = 'flex';
        }
    }
  
    window.addEventListener('resize', handleResize);
    handleResize();
})();
