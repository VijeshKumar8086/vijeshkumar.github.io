// Entry point: imports each module and starts it.
import { initTheme } from "./theme.js";
import { initMenu, initReveal } from "./ui.js";
import { initProjects } from "./projects.js";
import initContactForm from "./form.js";

initTheme();
initMenu();
initReveal();
initProjects();
initContactForm();
