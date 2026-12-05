// Projects module: load data with fetch, then filter, search and render.
const DATA_URL = "data/projects.json";

const state = { projects: [], category: "All", search: "" };

let grid, statusBox;

// ----- Loading data (async/await + error handling) -----
const loadProjects = async () => {
    const response = await fetch(DATA_URL);

    if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
    }
    return response.json();
};

// ----- Filtering (higher-order functions) -----
const filterProjects = (projects, { category = "All", search = "" } = {}) =>
    projects.filter(({ title, description, tags, category: projectCategory }) => {
        const matchesCategory = category === "All" || projectCategory === category;
        const text = `${title} ${description} ${tags.join(" ")}`.toLowerCase();
        return matchesCategory && text.includes(search);
    });

// ----- Rendering -----
const createCard = ({ title, category, description, tags, image, link }) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const img = document.createElement("img");
    img.src = image;
    img.alt = `${title} preview`;
    img.width = 400;
    img.height = 140;

    const categoryLabel = document.createElement("span");
    categoryLabel.className = "project-category";
    categoryLabel.textContent = category;

    const heading = document.createElement("h3");
    heading.textContent = title;

    const text = document.createElement("p");
    text.textContent = description;

    const tagBox = document.createElement("div");
    tags.forEach(tag => {
        const tagElement = document.createElement("span");
        tagElement.className = "tag";
        tagElement.textContent = tag;
        tagBox.appendChild(tagElement);
    });

    const anchor = document.createElement("a");
    anchor.className = "project-link";
    anchor.href = link;
    anchor.textContent = "View project";
    if (link.startsWith("http")) {
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
    }

    card.append(img, categoryLabel, heading, text, tagBox, anchor);
    return card;
};

const renderProjects = () => {
    const visible = filterProjects(state.projects, state);
    grid.innerHTML = "";

    if (visible.length === 0) {
        statusBox.textContent = "No projects found.";
        return;
    }
    statusBox.textContent = "";
    visible.forEach(project => grid.appendChild(createCard(project)));
};

// ----- Status messages (loading / error) -----
const showLoading = () => {
    grid.innerHTML = "";
    statusBox.textContent = "Loading projects...";
};

const showError = (error) => {
    console.error("Could not load projects:", error);
    grid.innerHTML = "";
    statusBox.textContent = "Sorry, the projects could not be loaded. ";

    const retryButton = document.createElement("button");
    retryButton.className = "btn secondary";
    retryButton.textContent = "Try again";
    retryButton.addEventListener("click", loadAndRender);
    statusBox.appendChild(retryButton);
};

async function loadAndRender() {
    showLoading();
    try {
        state.projects = await loadProjects();
        renderProjects();
    } catch (error) {
        showError(error);
    }
}

// ----- Setup -----
export const initProjects = () => {
    grid = document.getElementById("projectGrid");
    statusBox = document.getElementById("projectStatus");
    const filters = document.getElementById("projectFilters");
    const searchInput = document.getElementById("searchInput");

    // Event delegation: one listener handles all filter buttons.
    filters.addEventListener("click", (e) => {
        if (!e.target.classList.contains("filter")) {
            return;
        }
        document.querySelectorAll(".filter").forEach(button => button.classList.remove("active"));
        e.target.classList.add("active");

        state.category = e.target.textContent;
        renderProjects();
    });

    searchInput.addEventListener("input", () => {
        state.search = searchInput.value.trim().toLowerCase();
        renderProjects();
    });

    loadAndRender();
};
