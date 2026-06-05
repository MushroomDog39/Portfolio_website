<script setup lang="ts">
import { computed } from "vue";
import Header from "./components/layout/Header.vue";
import Footer from "./components/layout/Footer.vue";
import Hero from "./components/sections/Hero.vue";
import FeaturedProjects from "./components/sections/FeaturedProjects.vue";
import WorksIndex from "./components/sections/WorksIndex.vue";
import About from "./components/sections/About.vue";
import Contact from "./components/sections/Contact.vue";
import ProjectPage from "./components/project/ProjectPage.vue";
import { findProjectByPath } from "./data/works";
import { stripBasePath } from "./lib/paths";

const currentPath = computed(() => stripBasePath(window.location.pathname).replace(/\/$/, "") || "/");
const currentProject = computed(() => findProjectByPath(currentPath.value));
</script>

<template>
  <div class="ambient-background" aria-hidden="true">
    <span class="ambient-orb ambient-orb-sage"></span>
    <span class="ambient-orb ambient-orb-lilac"></span>
    <span class="ambient-orb ambient-orb-blush"></span>
  </div>
  <Header />
  <ProjectPage v-if="currentProject" :project="currentProject" />
  <main v-else>
    <Hero />
    <FeaturedProjects />
    <WorksIndex />
    <About />
    <Contact />
  </main>
  <Footer />
</template>
