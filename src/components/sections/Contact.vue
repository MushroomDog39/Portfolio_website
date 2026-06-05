<script setup lang="ts">
import { contactEmail } from "../../data/works";
</script>

<template>
  <section id="contact" class="section contact-section">
    <div>
      <p class="section-kicker">Contact</p>
      <p>若對作品或合作有興趣，歡迎透過 Email 聯繫。</p>
    </div>
    <a class="email-link" :href="`mailto:${contactEmail}`">{{ contactEmail }} <span aria-hidden="true">→</span></a>
  </section>
</template>
