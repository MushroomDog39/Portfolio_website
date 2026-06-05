<script setup lang="ts">
import { computed, ref, type CSSProperties } from "vue";
import type { Project } from "../../data/works";
import { projects, contactEmail } from "../../data/works";
import ImageLightbox from "../ui/ImageLightbox.vue";
import ResponsiveImage from "../ui/ResponsiveImage.vue";
import { withBasePath } from "../../lib/paths";

const props = defineProps<{
  project: Project;
}>();

const relatedProjects = projects.filter((item) => item.id !== props.project.id);
const lightboxImages = computed(() => props.project.galleryGroups.flatMap((group) => group.images));
const lightboxIndex = ref<number | null>(null);

const openImage = (src: string) => {
  lightboxIndex.value = lightboxImages.value.findIndex((image) => image.src === src);
};

const groupStyle = (columns: number): CSSProperties => ({
  "--gallery-columns": columns
});
</script>

<template>
  <main class="project-page" :class="`theme-${project.theme}`">
    <section class="project-hero">
      <div class="project-copy reveal">
        <a class="back-link" :href="withBasePath('/#works')">← Back to Works</a>
        <p class="section-kicker">{{ project.category }} · {{ project.year }}</p>
        <h1>{{ project.title }} <span v-if="project.englishTitle">{{ project.englishTitle }}</span></h1>
        <p>{{ project.concept }}</p>
        <div class="project-actions" v-if="project.externalCta">
          <a class="button primary" :href="project.externalCta.href" target="_blank" rel="noreferrer">
            {{ project.externalCta.label }} <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
      <figure class="project-hero-image">
        <ResponsiveImage :image="project.image" eager />
      </figure>
    </section>

    <section class="project-meta section">
      <div v-for="item in project.meta" :key="item">
        <span>Focus</span>
        <strong>{{ item }}</strong>
      </div>
      <div>
        <span>Role</span>
        <strong>{{ project.role }}</strong>
      </div>
      <div>
        <span>Tools</span>
        <strong>{{ project.tools.join(" / ") }}</strong>
      </div>
    </section>

    <section class="section project-gallery" aria-label="作品圖片展示">
      <section v-for="group in project.galleryGroups" :key="group.title" class="gallery-group">
        <h2>{{ group.title }}</h2>
        <div class="gallery-group-grid" :style="groupStyle(group.columns)">
          <button
            v-for="image in group.images"
            :key="image.src"
            class="gallery-item scroll-reveal"
            type="button"
            :aria-label="`放大${image.alt}`"
            @click="openImage(image.src)"
          >
            <ResponsiveImage :image="image" />
          </button>
        </div>
      </section>
    </section>
    <ImageLightbox v-model="lightboxIndex" :images="lightboxImages" />

    <section class="section related-section">
      <div>
        <p class="section-kicker">Related Works</p>
        <h2>繼續看其他重點作品</h2>
      </div>
      <div class="related-links">
        <a v-for="item in relatedProjects" :key="item.id" :href="withBasePath(item.route)">
          {{ item.title }} <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>

    <section class="section contact-cta">
      <h2>想看更多細節或討論合作？</h2>
      <a class="email-link" :href="`mailto:${contactEmail}`">{{ contactEmail }} <span aria-hidden="true">→</span></a>
    </section>
  </main>
</template>
