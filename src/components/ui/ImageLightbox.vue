<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, watch } from "vue";
import type { WorkImage } from "../../data/works";

const props = defineProps<{ images: WorkImage[]; modelValue: number | null }>();
const emit = defineEmits<{ "update:modelValue": [value: number | null] }>();

const activeImage = computed(() =>
  props.modelValue === null ? null : props.images[props.modelValue]
);
const close = () => emit("update:modelValue", null);
const move = (direction: number) => {
  if (props.modelValue === null || props.images.length < 2) return;
  emit("update:modelValue", (props.modelValue + direction + props.images.length) % props.images.length);
};
const handleKeydown = (event: KeyboardEvent) => {
  if (props.modelValue === null) return;
  if (event.key === "Escape") close();
  if (event.key === "ArrowLeft") move(-1);
  if (event.key === "ArrowRight") move(1);
};

watch(() => props.modelValue, (value) => {
  document.body.classList.toggle("lightbox-open", value !== null);
});
onMounted(() => window.addEventListener("keydown", handleKeydown));
onBeforeUnmount(() => {
  window.removeEventListener("keydown", handleKeydown);
  document.body.classList.remove("lightbox-open");
});
</script>

<template>
  <Teleport to="body">
    <div v-if="activeImage" class="lightbox" role="dialog" aria-modal="true" :aria-label="activeImage.alt" @click.self="close">
      <button class="lightbox-close" type="button" aria-label="關閉圖片" @click="close">×</button>
      <button v-if="images.length > 1" class="lightbox-nav lightbox-prev" type="button" aria-label="上一張圖片" @click="move(-1)">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg>
      </button>
      <figure class="lightbox-content">
        <img
          class="responsive-image"
          :src="activeImage.lightboxSrc"
          :alt="activeImage.alt"
          :width="activeImage.width"
          :height="activeImage.height"
          loading="eager"
          fetchpriority="high"
          decoding="async"
        />
        <figcaption>{{ activeImage.alt }}</figcaption>
      </figure>
      <button v-if="images.length > 1" class="lightbox-nav lightbox-next" type="button" aria-label="下一張圖片" @click="move(1)">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
      </button>
    </div>
  </Teleport>
</template>
