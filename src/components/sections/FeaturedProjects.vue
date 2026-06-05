<script setup lang="ts">
import { projects } from "../../data/works";
import ResponsiveImage from "../ui/ResponsiveImage.vue";
import { withBasePath } from "../../lib/paths";
</script>

<template>
  <section id="featured" class="section featured-section">
    <div class="section-heading">
      <p class="section-kicker">Featured Projects</p>
    </div>
    <div class="featured-grid">
      <a
        v-for="(project, index) in projects"
        :key="project.id"
        class="featured-card scroll-reveal"
        :class="{ large: index === 0 }"
        :href="withBasePath(project.route)"
      >
        <figure>
          <ResponsiveImage :image="project.image" :eager="index === 0" />
        </figure>
        <div class="card-copy">
          <span>{{ project.category }} · {{ project.year }}</span>
          <h3>{{ project.title }} <small v-if="project.englishTitle">{{ project.englishTitle }}</small></h3>
          <p>{{ project.concept }}</p>
          <strong>View Project <span aria-hidden="true">→</span></strong>
        </div>
      </a>
    </div>
  </section>
</template>
