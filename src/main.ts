import { createApp } from "vue";
import App from "./App.vue";
import "./styles/global.css";

const storedTheme = (() => {
  try {
    return localStorage.getItem("portfolio-theme");
  } catch {
    return null;
  }
})();

document.documentElement.dataset.theme = storedTheme === "dark" ? "dark" : "light";

createApp(App).mount("#app");
