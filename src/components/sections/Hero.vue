<script setup lang="ts">
import { projects } from "../../data/works";
import ResponsiveImage from "../ui/ResponsiveImage.vue";
import { withBasePath } from "../../lib/paths";

const heroImages = projects.slice(0, 3);
</script>

<template>
  <section id="top" class="hero-section">
    <div class="hero-copy reveal">
      <h1>何昕陽 Portfolio</h1>
      <p class="hero-subtitle">Visual Design / Brand / Illustration / Advertising</p>
      <p class="hero-text">
        以柔和敘事與清楚視覺結構，整理 2022-2026 的在校品牌、廣告、插畫、排版、攝影與網頁設計作品。
      </p>
      <div class="hero-actions">
        <a class="button primary" href="#works">View Works <span aria-hidden="true">→</span></a>
        <a class="button secondary" href="#contact">Contact <span aria-hidden="true">→</span></a>
      </div>
    </div>
    <div class="hero-collage" aria-label="精選作品預覽">
      <a
        v-for="(project, index) in heroImages"
        :key="project.id"
        class="collage-item"
        :class="`collage-${index + 1}`"
        :href="withBasePath(project.route)"
      >
        <ResponsiveImage :image="project.image" :eager="index === 0" />
      </a>
    </div>
  </section>
</template>
