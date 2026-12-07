<script setup lang="ts">
import seal from './assets/seal.svg'
import wordmark from './assets/wordmark.svg'

defineProps<{
  frame: 'cover' | 'header' | 'agenda' | 'bottom' | 'rule' | 'side'
}>()
</script>

<template>
  <div class="slidev-layout thu-page" :class="`thu-frame-${frame}`">
    <!-- Coordinates follow the 1280 × 720 PowerPoint master. -->
    <svg class="thu-art" viewBox="0 0 1280 720" aria-hidden="true">
      <g v-if="frame === 'cover'">
        <image :href="wordmark" x="39.7" y="30.8" width="303.4" height="119.4" />
        <rect x="39.7" y="183.8" width="1200.6" height="243.9" />
        <rect class="thu-gray" x="39.7" y="436.3" width="831.4" height="7.6" />
        <rect x="880" y="436.3" width="360.3" height="7.6" />
      </g>
      <g v-else-if="frame === 'agenda'">
        <rect x="59.3" y="63" width="305.2" height="610.7" />
        <rect x="371.9" y="63" width="7.6" height="415.2" />
        <rect class="thu-gray" x="371.9" y="484.1" width="7.6" height="189" />
        <image :href="seal" x="67.5" y="71.2" width="106.6" height="107" />
      </g>
      <g v-else-if="frame === 'bottom'">
        <rect x="47" y="539.8" width="1185.4" height="132.2" />
        <image :href="seal" x="1116.3" y="552.4" width="106.6" height="107" />
      </g>
      <g v-else-if="frame === 'side'">
        <rect x="928" y="63" width="305.2" height="610.7" />
        <image :href="seal" x="1117.4" y="72.1" width="106.6" height="107" />
      </g>
      <g v-else>
        <g v-if="frame === 'header'">
          <rect x="40.9" y="36.5" width="1198.2" height="124.9" />
          <image :href="seal" x="1123.4" y="45.4" width="106.6" height="107" />
        </g>
        <g :transform="frame === 'header' ? 'translate(0 167.2)' : 'translate(0 45.8)'">
          <rect class="thu-gray" x="40.9" width="807.1" height="7.6" />
          <rect x="855.1" width="384" height="7.6" />
        </g>
      </g>
    </svg>
    <div class="thu-content">
      <slot />
    </div>
  </div>
</template>
