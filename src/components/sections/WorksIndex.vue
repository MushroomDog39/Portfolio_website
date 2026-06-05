<script setup lang="ts">
import { computed, ref } from "vue";
import { categories, workIndex, type WorkCategory, type WorkImage } from "../../data/works";
import ImageLightbox from "../ui/ImageLightbox.vue";
import ResponsiveImage from "../ui/ResponsiveImage.vue";
import { withBasePath } from "../../lib/paths";

const activeCategory = ref<"All" | WorkCategory>("All");
const lightboxImages = ref<WorkImage[]>([]);
const lightboxIndex = ref<number | null>(null);

const filteredWorks = computed(() =>
  activeCategory.value === "All"
    ? workIndex
    : workIndex.filter((work) => work.category === activeCategory.value)
);

const openSeriesImage = (images: WorkImage[], index: number) => {
  lightboxImages.value = images;
  lightboxIndex.value = index;
};
</script>

<template>
  <section id="works" class="section works-section">
    <div class="section-heading">
      <p class="section-kicker">Works Index</p>
      <h2>作品展示</h2>
    </div>
    <div class="filter-tabs" role="tablist" aria-label="作品分類">
      <button
        type="button"
        :class="{ active: activeCategory === 'All' }"
        @click="activeCategory = 'All'"
      >
        All
      </button>
      <button
        v-for="category in categories"
        :key="category"
        type="button"
        :class="{ active: activeCategory === category }"
        @click="activeCategory = category"
      >
        {{ category }}
      </button>
    </div>
    <div class="works-grid" aria-live="polite">
      <component
        :is="work.route ? 'a' : 'article'"
        v-for="work in filteredWorks"
        :key="work.id"
        class="work-card scroll-reveal"
        :href="work.route ? withBasePath(work.route) : undefined"
      >
        <div v-if="work.series" class="work-series" :aria-label="`${work.title}系列圖片`">
          <button
            v-for="(image, index) in work.series"
            :key="image.src"
            type="button"
            :aria-label="`放大${image.alt}`"
            @click="openSeriesImage(work.series!, index)"
          >
            <ResponsiveImage :image="image" thumbnail />
          </button>
        </div>
        <figure v-else>
          <ResponsiveImage :image="work.image" />
        </figure>
        <div>
          <span>{{ work.category }} · {{ work.year }}</span>
          <h3>{{ work.title }}</h3>
        </div>
      </component>
    </div>
    <ImageLightbox v-model="lightboxIndex" :images="lightboxImages" />
  </section>
</template>
