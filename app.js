(() => {
    const focusButton = document.getElementById("focusModeBtn");
    const themeButton = document.getElementById("themeBtn");
    const darkKey = "planejador_semanal_dark";

    if (localStorage.getItem(darkKey) === "1") {
        document.body.classList.add("dark");
    }

    focusButton?.addEventListener("click", () => {
        document.body.classList.toggle("focus-mode");
    });

    themeButton?.addEventListener("click", () => {
        document.body.classList.toggle("dark");
        localStorage.setItem(
            darkKey,
            document.body.classList.contains("dark") ? "1" : "0"
        );
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            document.body.classList.remove("focus-mode");
        }

        if (event.shiftKey && event.key.toLowerCase() === "f") {
            event.preventDefault();
            document.body.classList.toggle("focus-mode");
        }
    });
})();
