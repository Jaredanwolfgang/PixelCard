<script setup lang="ts">
import { useNav } from '@slidev/client'

defineProps<{ labels: string[], step: number }>()
const { go, next, prev, currentSlideNo } = useNav()
</script>

<template>
  <nav class="demo-steps" aria-label="演示步骤">
    <button v-for="(label, index) in labels" :key="label" type="button"
      :aria-current="index === step ? 'step' : undefined"
      @keydown.left.stop.prevent="prev()" @keydown.right.stop.prevent="next()"
      @click.stop="go(currentSlideNo, index)">{{ index + 1 }}　{{ label }}</button>
  </nav>
</template>

<style scoped>
.demo-steps { display: flex; gap: 1.45cqw; margin-bottom: 1.7cqh; }
button { font: inherit; font-size: 1.52cqw; color: #575159; padding: .4cqh .35cqw .65cqh; border-bottom: 2px solid #d6cfd7; cursor: pointer; }
button[aria-current] { color: #660874; font-weight: 700; border-color: #660874; }
button:focus-visible { outline: 2px solid #00766f; outline-offset: 2px; }
</style>
