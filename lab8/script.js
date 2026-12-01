document.addEventListener("DOMContentLoaded", () => {
    const header = document.getElementById("header");
    const burgerBtn = document.getElementById("burgerBtn");
    const mainNav = document.getElementById("mainNav");
    const searchToggleBtn = document.getElementById("searchToggleBtn");
    const searchBar = document.getElementById("searchBar");
    const courseSearchInput = document.getElementById("courseSearchInput");
    const searchClearBtn = document.getElementById("searchClearBtn");
    const courseCards = document.querySelectorAll(".course-card");
    const noCoursesMsg = document.getElementById("noCoursesMsg");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 40) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    burgerBtn.addEventListener("click", () => {
        mainNav.classList.toggle("open");
        const icon = burgerBtn.querySelector("i");
        icon.classList.toggle("fa-bars");
        icon.classList.toggle("fa-xmark");
    });

    document.querySelectorAll(".dropdown-toggle").forEach((toggle) => {
        toggle.addEventListener("click", (event) => {
            if (window.innerWidth <= 991) {
                event.preventDefault();
                toggle.parentElement.classList.toggle("open");
            }
        });
    });

    document.querySelectorAll(".nav a:not(.dropdown-toggle)").forEach((link) => {
        link.addEventListener("click", () => {
            mainNav.classList.remove("open");
            const icon = burgerBtn.querySelector("i");
            icon.classList.add("fa-bars");
            icon.classList.remove("fa-xmark");
        });
    });

    searchToggleBtn.addEventListener("click", () => {
        searchBar.classList.toggle("open");
        if (searchBar.classList.contains("open")) {
            courseSearchInput.focus();
        }
    });

    const filterCourses = (query) => {
        const normalized = query.trim().toLowerCase();
        let visibleCount = 0;

        courseCards.forEach((card) => {
            const title = card.dataset.title.toLowerCase();
            const category = card.dataset.category.toLowerCase();
            const isMatch = title.includes(normalized) || category.includes(normalized);
            card.style.display = isMatch ? "flex" : "none";
            if (isMatch) visibleCount++;
        });

        noCoursesMsg.hidden = visibleCount > 0;
    };

    courseSearchInput.addEventListener("input", (event) => {
        filterCourses(event.target.value);
        if (event.target.value.trim().length > 0) {
            document.getElementById("courses").scrollIntoView({ behavior: "smooth" });
        }
    });

    searchClearBtn.addEventListener("click", () => {
        courseSearchInput.value = "";
        filterCourses("");
        searchBar.classList.remove("open");
    });

    document.querySelectorAll(".like-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const countEl = btn.querySelector(".like-count");
            const iconEl = btn.querySelector("i");
            let count = parseInt(countEl.textContent, 10);

            if (btn.classList.contains("liked")) {
                btn.classList.remove("liked");
                iconEl.classList.replace("fa-solid", "fa-regular");
                countEl.textContent = count - 1;
            } else {
                btn.classList.add("liked");
                iconEl.classList.replace("fa-regular", "fa-solid");
                countEl.textContent = count + 1;
            }
        });
    });

    let totalSeconds = 150 * 86400 + 23 * 3600 + 47 * 60 + 59;
    const daysEl = document.getElementById("timerDays");
    const hoursEl = document.getElementById("timerHours");
    const minsEl = document.getElementById("timerMins");
    const secsEl = document.getElementById("timerSecs");

    setInterval(() => {
        if (totalSeconds <= 0) return;
        totalSeconds--;

        const days = Math.floor(totalSeconds / 86400);
        const hours = Math.floor((totalSeconds % 86400) / 3600);
        const mins = Math.floor((totalSeconds % 3600) / 60);
        const secs = totalSeconds % 60;

        daysEl.textContent = days;
        hoursEl.textContent = String(hours).padStart(2, "0");
        minsEl.textContent = String(mins).padStart(2, "0");
        secsEl.textContent = String(secs).padStart(2, "0");
    }, 1000);

    const registerForm = document.getElementById("registerForm");
    const registerFeedback = document.getElementById("registerFeedback");

    registerForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const name = document.getElementById("regName").value.trim();
        const phone = document.getElementById("regPhone").value.trim();
        const email = document.getElementById("regEmail").value.trim();

        if (!name || !phone || !email || !email.includes("@")) {
            registerFeedback.textContent = "Please fill in all fields with a valid email address.";
            registerFeedback.className = "form-feedback error";
            return;
        }

        registerFeedback.textContent = `Thank you, ${name}! Your free registration is confirmed.`;
        registerFeedback.className = "form-feedback success";
        registerForm.reset();
    });

    const infoModal = document.getElementById("infoModal");
    const modalBadge = document.getElementById("modalBadge");
    const modalTitle = document.getElementById("modalTitle");
    const modalMeta = document.getElementById("modalMeta");
    const modalText = document.getElementById("modalText");
    const closeModalBtn = document.getElementById("closeModalBtn");
    const modalCancelBtn = document.getElementById("modalCancelBtn");
    const modalActionBtn = document.getElementById("modalActionBtn");

    const openModal = ({ badge, title, meta, text }) => {
        modalBadge.textContent = badge;
        modalTitle.textContent = title;
        modalMeta.textContent = meta;
        modalText.textContent = text;
        infoModal.hidden = false;
    };

    const closeModal = () => {
        infoModal.hidden = true;
    };

    document.querySelectorAll(".open-course-modal").forEach((link) => {
        link.addEventListener("click", (event) => {
            event.preventDefault();
            const card = link.closest(".course-card");
            openModal({
                badge: `${card.dataset.category} • ${card.dataset.price}`,
                title: card.dataset.title,
                meta: `Instructor: ${card.dataset.author} | Duration: 8 Weeks`,
                text: "This program includes live mentor sessions, practical capstone assignments, code and design reviews, and an official Edustage certificate."
            });
        });
    });

    document.querySelectorAll(".open-event-modal").forEach((btn) => {
        btn.addEventListener("click", () => {
            openModal({
                badge: "UPCOMING EVENT",
                title: btn.dataset.eventTitle,
                meta: `Location & Time: ${btn.dataset.eventPlace}`,
                text: "An open practical session led by Edustage senior instructors. Free admission with prior online registration."
            });
        });
    });

    const showAllEventsInfo = (event) => {
        event.preventDefault();
        openModal({
            badge: "EVENTS SCHEDULE",
            title: "Edustage Seasonal Events Schedule",
            meta: "June – July 2026 | Hilton Quebec & Online Stream",
            text: "Registration is currently open for two featured workshops on June 15. Additional frontend and UI/UX sessions will be announced soon."
        });
    };

    document.getElementById("viewAllEventsLink").addEventListener("click", showAllEventsInfo);
    document.getElementById("openAllEventsBtn").addEventListener("click", showAllEventsInfo);

    closeModalBtn.addEventListener("click", closeModal);
    modalCancelBtn.addEventListener("click", closeModal);
    modalActionBtn.addEventListener("click", closeModal);
    infoModal.addEventListener("click", (event) => {
        if (event.target === infoModal) closeModal();
    });
});