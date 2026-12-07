<script setup>
import Frame from '../Frame.vue'
</script>

<template>
  <Frame frame="rule" class="thu-picture-caption">
    <slot />
    <div class="thu-picture"><slot name="picture" /></div>
  </Frame>
</template>
