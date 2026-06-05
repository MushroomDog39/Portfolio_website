<script setup lang="ts">
import { withBasePath } from "../../lib/paths";
</script>

<template>
  <header class="site-header">
    <a class="brand" :href="withBasePath('/')" aria-label="回到首頁">HOME</a>
    <nav aria-label="主要導覽">
      <a :href="withBasePath('/#featured')">Projects</a>
      <a :href="withBasePath('/#works')">Works</a>
      <a :href="withBasePath('/#about')">About</a>
      <a :href="withBasePath('/#contact')">Contact</a>
    </nav>
  </header>
</template>
