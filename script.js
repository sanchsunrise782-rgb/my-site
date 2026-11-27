
// ===================================
// AGRI FUTURE — JAVASCRIPT
// ===================================

// ПЕРЕМИКАННЯ ТЕМИ

const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("agriTheme");

if (savedTheme === "light") {
    document.body.classList.add("light-theme");
}

function updateThemeButton() {
    if (themeToggle) {
        themeToggle.textContent =
            document.body.classList.contains("light-theme") ? "☀" : "☾";
    }
}

updateThemeButton();

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("light-theme");

        const theme = document.body.classList.contains("light-theme")
            ? "light"
            : "dark";

        localStorage.setItem("agriTheme", theme);
        updateThemeButton();
    });
}


// МОБІЛЬНЕ МЕНЮ

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
        navigation.classList.toggle("open");

        menuToggle.textContent =
            navigation.classList.contains("open") ? "✕" : "☰";
    });

    navigation.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navigation.classList.remove("open");
            menuToggle.textContent = "☰";
        });
    });
}


// АКТИВНА СТОРІНКА В МЕНЮ

const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll(".navigation a").forEach(link => {
    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage ||
        (currentPage === "" && linkPage === "index.html")) {
        link.classList.add("active");
    } else {
        link.classList.remove("active");
    }
});


// АНІМАЦІЯ ПОЯВИ ЕЛЕМЕНТІВ

const animatedElements = document.querySelectorAll(
    ".feature-card, .content-block, .interactive-box"
);

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

console.log("AGRI FUTURE успішно завантажено!");
