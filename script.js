const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");
const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");

// Мобильное меню
if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", function () {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Открыть меню" : "Закрыть меню");
        siteNav.classList.toggle("is-open", !isOpen);
    });

    siteNav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Открыть меню");
            siteNav.classList.remove("is-open");
        });
    });
}

// Демонстрационная проверка формы — данные никуда не отправляются.
if (contactForm && formMessage) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const problem = document.getElementById("problem").value.trim();

        if (!name || !phone || !problem) {
            formMessage.textContent = "Пожалуйста, заполни все поля.";
            return;
        }

        formMessage.textContent =
            "Спасибо, " + name + "! Форма проверена. Реальная отправка пока не подключена.";

        contactForm.reset();
    });
}
