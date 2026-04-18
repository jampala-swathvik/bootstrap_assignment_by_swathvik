// Keep the validation logic small and separate from the HTML.
(() => {
    "use strict";

    const forms = document.querySelectorAll(".needs-validation");

    forms.forEach((form) => {
        form.addEventListener("submit", (event) => {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            } else {
                // This project is frontend-only, so submission stays on the page.
                event.preventDefault();
            }

            form.classList.add("was-validated");
        });
    });
})();
