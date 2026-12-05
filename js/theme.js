// Theme module: dark/light mode saved in LocalStorage.
const STORAGE_KEY = "portfolio-theme";
const ICONS = { light: "🌙", dark: "🌞" };

const getSavedTheme = () => localStorage.getItem(STORAGE_KEY) === "light" ? "light" : "dark";

const applyTheme = (theme, toggleButton) => {
    if (theme === "light") {
        document.documentElement.classList.add("light");
    } else {
        document.documentElement.classList.remove("light");
    }
    toggleButton.textContent = ICONS[theme];
};

export const initTheme = () => {
    const toggleButton = document.getElementById("themeToggle");
    applyTheme(getSavedTheme(), toggleButton);

    toggleButton.addEventListener("click", () => {
        const isLight = document.documentElement.classList.contains("light");
        const nextTheme = isLight ? "dark" : "light";
        localStorage.setItem(STORAGE_KEY, nextTheme);
        applyTheme(nextTheme, toggleButton);
    });
};
