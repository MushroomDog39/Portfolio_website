<script setup lang="ts">
import type { WorkImage } from "../../data/works";

defineProps<{
  image: WorkImage;
  eager?: boolean;
  thumbnail?: boolean;
}>();
</script>

<template>
  <img
    class="responsive-image"
    :src="thumbnail ? image.thumbnailSrc : image.displaySrc"
    :srcset="thumbnail ? undefined : `${image.thumbnailSrc} 640w, ${image.displaySrc} 1280w`"
    :sizes="thumbnail ? undefined : '(max-width: 700px) 100vw, 1280px'"
    :alt="image.alt"
    :width="image.width"
    :height="image.height"
    :loading="eager ? 'eager' : 'lazy'"
    :fetchpriority="eager ? 'high' : 'auto'"
    decoding="async"
  />
</template>
