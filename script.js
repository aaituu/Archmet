// Карусель в герое
function initCarousel() {
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    const prevBtn = document.querySelector('.carousel-prev');
    const nextBtn = document.querySelector('.carousel-next');
    let currentSlide = 0;
    let slideInterval;
    const slideDuration = 10000; // 5 секунд
    
    // Функция для переключения слайда
    function goToSlide(n) {
        // Скрыть текущий слайд
        slides[currentSlide].classList.remove('active');
        indicators[currentSlide].classList.remove('active');
        
        // Рассчитать новый индекс слайда
        currentSlide = (n + slides.length) % slides.length;
        
        // Показать новый слайд
        slides[currentSlide].classList.add('active');
        indicators[currentSlide].classList.add('active');
    }
    
    // Функция для следующего слайда
    function nextSlide() {
        goToSlide(currentSlide + 1);
    }
    
    // Функция для предыдущего слайда
    function prevSlide() {
        goToSlide(currentSlide - 1);
    }
    
    // Запуск автоматической смены слайдов
    function startAutoSlide() {
        slideInterval = setInterval(nextSlide, slideDuration);
    }
    
    // Остановка автоматической смены слайдов
    function stopAutoSlide() {
        clearInterval(slideInterval);
    }
    
    // Инициализация карусели
    if (slides.length > 0 && indicators.length > 0) {
        // Обработчики для кнопок управления
        if (prevBtn) {
            prevBtn.addEventListener('click', function() {
                prevSlide();
                stopAutoSlide();
                startAutoSlide();
            });
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', function() {
                nextSlide();
                stopAutoSlide();
                startAutoSlide();
            });
        }
        
        // Обработчики для индикаторов
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', function() {
                goToSlide(index);
                stopAutoSlide();
                startAutoSlide();
            });
        });
        
        // Пауза при наведении на карусель
        const carousel = document.querySelector('.hero-carousel');
        if (carousel) {
            carousel.addEventListener('mouseenter', stopAutoSlide);
            carousel.addEventListener('mouseleave', startAutoSlide);
            carousel.addEventListener('touchstart', stopAutoSlide);
            carousel.addEventListener('touchend', startAutoSlide);
        }
        
        // Запуск автоматической смены слайдов
        startAutoSlide();
    }
}

// Эффект навигации при скролле
window.addEventListener("scroll", function () {
    const header = document.querySelector(".header");
    const scrollPosition = window.scrollY;
    const heroHeight = document.querySelector('.hero').offsetHeight;

    if (scrollPosition > 100) {
        header.classList.add("scrolled");
        header.classList.add("show");
    } else {
        header.classList.remove("scrolled");
        header.classList.remove("show");
    }

    // Обновление активного пункта меню при скролле
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-list > li > a");

    let current = "";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;

        if (scrollPosition >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
});

// Инициализация состояния навигации при загрузке
document.addEventListener("DOMContentLoaded", function () {
    // Инициализация карусели
    initCarousel();
    
    // Проверяем начальную позицию скролла
    const header = document.querySelector(".header");
    if (window.scrollY > 100) {
        header.classList.add("scrolled");
        header.classList.add("show");
    }

    // Остальной код мобильного меню остается...
    const menuToggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".nav");
    const headerContacts = document.querySelector(".header-contacts");

    menuToggle.addEventListener("click", function () {
        nav.style.display = nav.style.display === "block" ? "none" : "block";
        // headerContacts не используется в вашем коде, можно убрать
        
        if (nav.style.display === "block") {
            nav.style.position = "absolute";
            nav.style.top = "100%";
            nav.style.left = "0";
            nav.style.width = "100%";
            nav.style.backgroundColor = "white";
            nav.style.padding = "20px";
            nav.style.boxShadow = "0 5px 10px rgba(0,0,0,0.1)";

            document.querySelector(".nav-list").style.flexDirection = "column";
            document.querySelectorAll(".nav-list li").forEach((li) => {
                li.style.margin = "10px 0";
                li.style.width = "100%";
            });

            // Показ мега-меню в мобильной версии
            document.querySelectorAll(".megamenu").forEach((menu) => {
                menu.style.position = "relative";
                menu.style.boxShadow = "none";
                menu.style.padding = "15px";
                menu.style.marginTop = "10px";
                menu.style.display = "none";
                menu.style.opacity = "1";
                menu.style.visibility = "visible";
                menu.style.transform = "none";
            });
        } else {
            nav.style = "";
            document.querySelector(".nav-list").style = "";
            document.querySelectorAll(".nav-list li").forEach((li) => {
                li.style = "";
            });

            // Сброс стилей мега-меню
            document.querySelectorAll(".megamenu").forEach((menu) => {
                menu.style = "";
            });
        }
    });

    // Закрытие мега-меню на мобильных устройствах при клике на ссылку
    document.querySelectorAll(".has-megamenu > a").forEach((link) => {
        link.addEventListener("click", function (e) {
            // На мобильных устройствах
            if (window.innerWidth <= 768) {
                e.preventDefault();
                const megamenu = this.nextElementSibling;

                if (megamenu.style.display === "block") {
                    megamenu.style.display = "none";
                    this.querySelector("i").style.transform = "rotate(0deg)";
                } else {
                    // Закрываем все другие мега-меню
                    document.querySelectorAll(".megamenu").forEach((m) => {
                        m.style.display = "none";
                    });
                    // Сбрасываем все стрелки
                    document.querySelectorAll(".has-megamenu > a i").forEach((icon) => {
                        icon.style.transform = "rotate(0deg)";
                    });

                    megamenu.style.display = "block";
                    this.querySelector("i").style.transform = "rotate(180deg)";
                }
            } else {
                // На десктопе - отменяем действие по умолчанию для ссылок с мега-меню
                e.preventDefault();
                e.stopPropagation();
            }
        });
    });

    // Закрытие меню при клике на ссылку (для мобильной версии)
    document.querySelectorAll(".nav a").forEach((link) => {
        link.addEventListener("click", function (e) {
            // Если это обычная ссылка (не из мега-меню)
            if (!this.closest(".megamenu")) {
                if (window.innerWidth <= 768) {
                    // Если это ссылка на раздел (якорь), а не пункт с мега-меню
                    if (!this.parentElement.classList.contains("has-megamenu")) {
                        nav.style.display = "none";

                        // Сброс стилей
                        nav.style = "";
                        document.querySelector(".nav-list").style = "";
                        document.querySelectorAll(".nav-list li").forEach((li) => {
                            li.style = "";
                        });

                        // Сброс стилей мега-меню
                        document.querySelectorAll(".megamenu").forEach((menu) => {
                            menu.style = "";
                        });
                    }
                }
            }
        });
    });
});

// Предотвращение закрытия мега-меню при наведении на десктопе
document.querySelectorAll(".has-megamenu").forEach((item) => {
    item.addEventListener("mouseenter", function () {
        if (window.innerWidth > 768) {
            const megamenu = this.querySelector(".megamenu");
            megamenu.style.opacity = "1";
            megamenu.style.visibility = "visible";
            megamenu.style.transform = "translateY(0)";
        }
    });

    item.addEventListener("mouseleave", function () {
        if (window.innerWidth > 768) {
            const megamenu = this.querySelector(".megamenu");
            setTimeout(() => {
                if (
                    !megamenu.matches(":hover") &&
                    !this.querySelector("a").matches(":hover")
                ) {
                    megamenu.style.opacity = "0";
                    megamenu.style.visibility = "hidden";
                    megamenu.style.transform = "translateY(10px)";
                }
            }, 100);
        }
    });
});

// Закрытие мега-меню при уходе с него
document.querySelectorAll(".megamenu").forEach((menu) => {
    menu.addEventListener("mouseleave", function () {
        if (window.innerWidth > 768) {
            this.style.opacity = "0";
            this.style.visibility = "hidden";
            this.style.transform = "translateY(10px)";
        }
    });
});

// Плавная прокрутка только для обычных ссылок (без мега-меню)
document.querySelectorAll(".nav-list > li > a").forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
        const href = this.getAttribute("href");

        // Если это ссылка на раздел (начинается с #) и НЕ пункт с мега-меню
        if (
            href &&
            href.startsWith("#") &&
            !this.parentElement.classList.contains("has-megamenu")
        ) {
            e.preventDefault();

            const targetElement = document.querySelector(href);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: "smooth",
                });

                // Обновление активной ссылки
                document.querySelectorAll(".nav-list > li > a").forEach((link) => {
                    link.classList.remove("active");
                });
                this.classList.add("active");
            }
        }
        // Если это пункт с мега-меню - отменяем действие по умолчанию
        else if (this.parentElement.classList.contains("has-megamenu")) {
            e.preventDefault();
        }
    });
});

// Плавная прокрутка для других ссылок на странице (не из навигации)
document
    .querySelectorAll('a[href^="#"]:not(.nav-list > li > a)')
    .forEach((anchor) => {
        anchor.addEventListener("click", function (e) {
            const href = this.getAttribute("href");

            if (href === "#") return;

            e.preventDefault();

            const targetElement = document.querySelector(href);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: "smooth",
                });
            }
        });
    });

// Анимация появления элементов при скролле
const animateOnScroll = function () {
    const elements = document.querySelectorAll(
        ".service-card, .about-content, .solution-content"
    );

    elements.forEach((element) => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.2;

        if (elementPosition < screenPosition) {
            element.style.opacity = "1";
            element.style.transform = "translateY(0)";
        }
    });
};

// Установка начальных стилей для анимации
document
    .querySelectorAll(".service-card, .about-content, .solution-content")
    .forEach((element) => {
        element.style.opacity = "0";
        element.style.transform = "translateY(30px)";
        element.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    });

window.addEventListener("scroll", animateOnScroll);
// Вызов при загрузке страницы
animateOnScroll();

// Обработка формы заявки
const requestForm = document.getElementById("requestForm");
const requestModal = document.getElementById("requestModal");
const modalClose = document.querySelector(".modal-close");
const modalOk = document.querySelector(".modal-ok");

if (requestForm) {
    requestForm.addEventListener("submit", function (e) {
        e.preventDefault();

        // Сбор данных формы
        const formData = {
            name: document.getElementById("name").value,
            phone: document.getElementById("phone").value,
            email: document.getElementById("email").value,
            message: document.getElementById("message").value,
        };

        // В реальном приложении здесь был бы AJAX-запрос к серверу
        console.log("Отправка формы:", formData);

        // Показ модального окна
        if (requestModal) {
            requestModal.style.display = "flex";
        }

        // Очистка формы
        requestForm.reset();
    });
}

// Закрытие модального окна
if (modalClose) {
    modalClose.addEventListener("click", function () {
        if (requestModal) {
            requestModal.style.display = "none";
        }
    });
}

if (modalOk) {
    modalOk.addEventListener("click", function () {
        if (requestModal) {
            requestModal.style.display = "none";
        }
    });
}

// Закрытие модального окна при клике вне его
window.addEventListener("click", function (e) {
    if (requestModal && e.target === requestModal) {
        requestModal.style.display = "none";
    }
});

// Обработка кнопок в карусели героя
document.querySelectorAll('.hero-buttons .btn-primary, .hero-buttons .btn-secondary').forEach(btn => {
    btn.addEventListener('click', function() {
        // Прокрутка к контактам для кнопок "Заказать консультацию", "Оставить заявку", "Рассчитать стоимость"
        if (this.textContent.includes('консультацию') || 
            this.textContent.includes('заявку') || 
            this.textContent.includes('стоимость')) {
            if (document.getElementById('contacts')) {
                window.scrollTo({
                    top: document.getElementById('contacts').offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        }
        // Прокрутка к проектам для кнопок "Наши проекты"
        else if (this.textContent.includes('проекты')) {
            if (document.getElementById('projects')) {
                window.scrollTo({
                    top: document.getElementById('projects').offsetTop - 80,
                    behavior: 'smooth'
                });
            } else if (document.getElementById('solutions')) {
                // Если секции проектов нет, прокручиваем к решениям
                window.scrollTo({
                    top: document.getElementById('solutions').offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        }
        // Прокрутка к технологиям для кнопок "Наши технологии"
        else if (this.textContent.includes('технологии')) {
            if (document.getElementById('services')) {
                window.scrollTo({
                    top: document.getElementById('services').offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        }
        // Прокрутка к отзывам для кнопок "Кейсы и отзывы"
        else if (this.textContent.includes('отзывы') || this.textContent.includes('кейсы')) {
            if (document.getElementById('about')) {
                window.scrollTo({
                    top: document.getElementById('about').offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        }
    });
});