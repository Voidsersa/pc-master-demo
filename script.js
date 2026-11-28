
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const problem = document.getElementById("problem").value.trim();

    if (!name || !phone || !problem) {
        formMessage.textContent = "Заполни все поля формы.";
        return;
    }

    formMessage.textContent =
        "Спасибо, " + name + "! Демонстрационная заявка успешно проверена.";

    contactForm.reset();
});
