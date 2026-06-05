<script setup lang="ts">
import { computed, ref } from "vue";

type Theme = "light" | "dark";

const storageKey = "portfolio-theme";
const currentTheme = ref<Theme>(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
const isDark = computed(() => currentTheme.value === "dark");
const label = computed(() => (isDark.value ? "切換至淺色模式" : "切換至深色模式"));

const setTheme = (theme: Theme) => {
  currentTheme.value = theme;
  document.documentElement.dataset.theme = theme;

  try {
    localStorage.setItem(storageKey, theme);
  } catch {
    // The theme still works when storage is unavailable.
  }
};

const toggleTheme = () => setTheme(isDark.value ? "light" : "dark");
</script>

<template>
  <button
    class="theme-toggle"
    type="button"
    :aria-label="label"
    :aria-pressed="isDark"
    :title="label"
    @click="toggleTheme"
  >
    <span class="theme-toggle-thumb" aria-hidden="true">
      <svg class="theme-toggle-symbol" viewBox="0 0 24 24">
        <defs>
          <mask id="theme-toggle-moon-mask" maskUnits="userSpaceOnUse" x="-24" y="-24" width="72" height="72">
            <circle cx="12" cy="12" r="10.5" fill="white" />
            <circle class="theme-toggle-mask-cutout" cx="-10" cy="12" r="10.5" fill="black" />
          </mask>
        </defs>
        <circle class="theme-toggle-disc" cx="12" cy="12" r="10.5" mask="url(#theme-toggle-moon-mask)" />
      </svg>
    </span>
  </button>
</template>
