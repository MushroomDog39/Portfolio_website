<script setup lang="ts">
import { contactEmail } from "../../data/works";
</script>

<template>
  <footer class="site-footer">
    <a :href="`mailto:${contactEmail}`">{{ contactEmail }}</a>
    <a href="#top">Back to top</a>
    <span>© 2026 何昕陽 Portfolio</span>
  </footer>
</template>
