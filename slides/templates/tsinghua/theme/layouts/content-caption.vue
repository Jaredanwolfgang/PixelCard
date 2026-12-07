<script setup>
import Frame from '../Frame.vue'
</script>

<template>
  <Frame frame="bottom" class="thu-content-caption">
    <slot />
    <div class="thu-caption"><slot name="caption" /></div>
  </Frame>
</template>
