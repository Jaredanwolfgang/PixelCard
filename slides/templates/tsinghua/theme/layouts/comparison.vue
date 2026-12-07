<script setup>
import Frame from '../Frame.vue'
</script>

<template>
  <Frame frame="header" class="thu-comparison">
    <slot />
    <div class="thu-columns">
      <div><slot name="left" /></div>
      <div><slot name="right" /></div>
    </div>
  </Frame>
</template>
