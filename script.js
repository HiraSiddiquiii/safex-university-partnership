/* =========================================================
   SafeX University Partnership Landing Page
   JavaScript Functionality
========================================================= */


/* =========================================================
   Mobile Navigation
========================================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
    });
}


/* Close mobile menu after clicking a link */

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
    });
});


/* =========================================================
   FAQ Accordion
========================================================= */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {

    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");

    question.addEventListener("click", () => {

        const isActive = item.classList.contains("active");


        /* Close all FAQ items */

        faqItems.forEach((otherItem) => {

            otherItem.classList.remove("active");

            const otherAnswer =
                otherItem.querySelector(".faq-answer");

            otherAnswer.style.maxHeight = null;

        });


        /* Open selected FAQ */

        if (!isActive) {

            item.classList.add("active");

            answer.style.maxHeight =
                answer.scrollHeight + "px";

        }

    });

});


/* =========================================================
   Scroll Reveal Animation
========================================================= */

const revealElements = document.querySelectorAll(
    ".program-card, " +
    ".benefit-column, " +
    ".process-step, " +
    ".testimonial-card, " +
    ".faq-item, " +
    ".contact-info, " +
    ".contact-form-wrapper"
);


if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("reveal");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );


    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });

} else {

    /* Fallback for older browsers */

    revealElements.forEach((element) => {
        element.classList.add("reveal");
    });

}


/* =========================================================
   Contact Form - Formspree AJAX Submission
========================================================= */

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm) {

    const submitButton =
        contactForm.querySelector(".form-submit");


    contactForm.addEventListener("submit", async (event) => {

        event.preventDefault();


        /* Get form values */

        const university =
            document.getElementById("university").value.trim();

        const name =
            document.getElementById("name").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const message =
            document.getElementById("message").value.trim();


        /* =====================================================
           Required Field Validation
        ===================================================== */

        if (!university || !name || !email || !message) {

            formMessage.textContent =
                "Please complete all required fields.";

            formMessage.style.color = "#dc2626";

            return;
        }


        /* =====================================================
           Email Validation
        ===================================================== */

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            formMessage.textContent =
                "Please enter a valid email address.";

            formMessage.style.color = "#dc2626";

            return;
        }


        /* =====================================================
           Loading State
        ===================================================== */

        submitButton.disabled = true;

        submitButton.textContent = "Submitting...";

        formMessage.textContent =
            "Submitting your partnership request...";

        formMessage.style.color = "#2563eb";


        try {

            /* Send form to Formspree */

            const response = await fetch(
                contactForm.action,
                {
                    method: "POST",

                    body: new FormData(contactForm),

                    headers: {
                        Accept: "application/json"
                    }
                }
            );


            /* =================================================
               Successful Submission
            ================================================= */

            if (response.ok) {

                formMessage.textContent =
                    "✓ Partnership request submitted successfully! We'll be in touch soon.";

                formMessage.style.color = "#16a34a";

                contactForm.reset();


            /* =================================================
               Formspree Error
            ================================================= */

            } else {

                let errorMessage =
                    "Something went wrong. Please try again.";

                try {

                    const data = await response.json();

                    if (data.errors && data.errors.length > 0) {

                        errorMessage =
                            data.errors
                                .map((error) => error.message)
                                .join(", ");

                    }

                } catch (error) {

                    /* Use default error message */

                }

                formMessage.textContent = errorMessage;

                formMessage.style.color = "#dc2626";

            }


        } catch (error) {

            /* =================================================
               Network Error
            ================================================= */

            formMessage.textContent =
                "Unable to submit right now. Please check your connection and try again.";

            formMessage.style.color = "#dc2626";

        } finally {

            /* Restore button */

            submitButton.disabled = false;

            submitButton.textContent =
                "Submit Partnership Request";

        }

    });

}


/* =========================================================
   Current Year
========================================================= */

const footerYear = document.querySelector(".footer-bottom p");

if (footerYear) {

    const currentYear =
        new Date().getFullYear();

    footerYear.textContent =
        `© ${currentYear} SafeX. All rights reserved.`;

}


/* =========================================================
   Navbar Shadow on Scroll
========================================================= */

const navbar =
    document.querySelector(".navbar");

if (navbar) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 20) {

            navbar.style.boxShadow =
                "0 8px 25px rgba(15, 23, 42, 0.06)";

        } else {

            navbar.style.boxShadow = "none";

        }

    });

}