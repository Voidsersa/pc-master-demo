
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");
const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");

const WORKER_URL = "https://small-forest-d4e1.kvartiragerman.workers.dev/";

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

// Реальная отправка заявки в Telegram
if (contactForm && formMessage) {
    contactForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const problem = document.getElementById("problem").value.trim();

        if (!name || !phone || !problem) {
            formMessage.textContent = "Пожалуйста, заполни все поля.";
            return;
        }

        const submitButton = contactForm.querySelector('[type="submit"]');

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = "Отправка...";
        }

        formMessage.textContent = "Отправляем заявку...";

        try {
            const response = await fetch(WORKER_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: name,
                    phone: phone,
                    problem: problem
                })
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.error || "Не удалось отправить заявку.");
            }

            formMessage.textContent =
                "Спасибо, " + name + "! Заявка успешно отправлена. Мы скоро свяжемся с тобой.";

            contactForm.reset();

        } catch (error) {
            console.error("Ошибка отправки заявки:", error);

            formMessage.textContent =
                "Не удалось отправить заявку. Попробуй ещё раз немного позже.";

        } finally {
            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = "Отправить заявку";
            }
        }
    });
}
