const burger = document.getElementById('burger');
const nav = document.getElementById('nav-links');
const navLinks = document.querySelectorAll('.nav-links li a');

// Переключение меню
burger.addEventListener('click', () => {
    nav.classList.toggle('active');
    
    // Анимация бургера
    burger.classList.toggle('toggle');
});

// Закрытие меню при клике на ссылку (для мобилок)
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
    });
});
const form = document.getElementById("my-form");

async function handleSubmit(event) {
    event.preventDefault(); // Блокируем перезагрузку страницы
    const status = document.getElementById("status");
    const data = new FormData(event.target);
    const btn = document.getElementById("submit-btn");

    btn.disabled = true; // Отключаем кнопку на время отправки
    btn.innerText = "Отправка...";

    fetch(event.target.action, {
        method: form.method,
        body: data,
        headers: {
            'Accept': 'application/json'
        }
    }).then(response => {
        if (response.ok) {
            status.innerHTML = "Сообщение успешно отправлено! Мы свяжемся с вами.";
            status.style.color = "green";
            form.reset(); // Очищаем форму
        } else {
            response.json().then(data => {
                if (Object.hasOwn(data, 'errors')) {
                    status.innerHTML = data["errors"].map(error => error["message"]).join(", ");
                } else {
                    status.innerHTML = "Ой! Возникла проблема при отправке.";
                }
            })
        }
    }).catch(error => {
        status.innerHTML = "Ошибка сети. Попробуйте позже.";
        status.style.color = "red";
    }).finally(() => {
        btn.disabled = false;
        btn.innerText = "Отправить запрос";
    });
}

// Находим все кнопки "Заказать" в каталоге
const orderButtons = document.querySelectorAll('.order-btn');
const contactMessage = document.querySelector('textarea[name="message"]');

orderButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Берем название товара из атрибута кнопки
        const productName = button.getAttribute('data-product');
        
        // Формируем текст сообщения
        contactMessage.value = `Здравствуйте! Хочу заказать: ${productName}. Уточните, пожалуйста, наличие и цену.`;
        
        // Плавно скроллим к форме обратной связи
        document.getElementById('contacts').scrollIntoView({ 
            behavior: 'smooth' 
        });
        
        // Подсвечиваем текстовое поле, чтобы пользователь видел результат
        contactMessage.style.border = "2px solid #FFCC00";
        setTimeout(() => {
            contactMessage.style.border = "1px solid #ccc";
        }, 2000);
    });
});

form.addEventListener("submit", handleSubmit);