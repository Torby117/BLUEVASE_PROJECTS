document.addEventListener("DOMContentLoaded", function () {
    const burgerBtn = document.getElementById("burgerBtn");
    const sidebar = document.getElementById("sidebar");
    const body = document.body;

    function toggleMenu(e) {
        if (e) e.preventDefault();
        if (!sidebar) return;

        const isOpen = sidebar.classList.toggle("active");
        body.classList.toggle("sidebar-open", isOpen);

        if (burgerBtn) {
            burgerBtn.innerHTML = isOpen ? "&#10005;" : "&#9776;";
            burgerBtn.setAttribute("aria-expanded", isOpen);
        }
    }

    if (burgerBtn) {
        burgerBtn.addEventListener("click", toggleMenu);
    }
});
