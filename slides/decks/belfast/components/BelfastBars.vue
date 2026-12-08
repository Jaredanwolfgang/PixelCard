<script setup lang="ts">
import { computed } from 'vue'

type Series = { name: string, values: number[], color: string }
const props = defineProps<{ labels: string[], series: Series[], max: number, step: number, description: string, focusSeries?: number, focusGroups?: number[] }>()
const origin = 56, top = 30, right = 694, bottom = 293
const groupWidth = computed(() => (right - origin) / props.labels.length)
const barWidth = computed(() => groupWidth.value * 0.65 / props.series.length)
const ticks = computed(() => Array.from({ length: Math.round(props.max / props.step) + 1 }, (_, i) => Number((i * props.step).toFixed(2))))
const center = (i: number) => origin + (i + 0.5) * groupWidth.value
const y = (value: number) => bottom - value / props.max * (bottom - top)
const barX = (i: number, j: number) => center(i) + (j - props.series.length / 2) * barWidth.value
</script>

<template>
  <svg class="belfast-bars" viewBox="0 0 710 376" role="img" :aria-label="description">
    <title>{{ description }}</title>
    <g v-for="tick in ticks" :key="tick">
      <line :x1="origin" :x2="right" :y1="y(tick)" :y2="y(tick)" stroke="#d6d4d6" />
      <text :x="origin - 10" :y="y(tick) + 5" text-anchor="end">{{ tick }}</text>
    </g>
    <g v-for="(label, i) in labels" :key="label">
      <text :x="center(i)" y="319" text-anchor="middle">{{ label }}</text>
      <g v-for="(s, j) in series" :key="s.name" class="measure" :class="{ quiet: (focusSeries != null && focusSeries !== j) || (focusGroups && !focusGroups.includes(i)) }">
        <rect :x="barX(i, j)" :width="barWidth" :y="y(s.values[i])" :height="bottom-y(s.values[i])" :fill="s.color" />
        <text :x="barX(i, j) + barWidth / 2" :y="y(s.values[i])-6" text-anchor="middle">{{ s.values[i].toFixed(2) }}×</text>
      </g>
    </g>
    <g v-for="(s, j) in series" :key="s.name" :transform="`translate(${355 - series.length * 96 + j * 192} 350)`">
      <rect width="14" height="14" y="-11" :fill="s.color" /><text x="22" y="1">{{ s.name }}</text>
    </g>
  </svg>
</template>

<style scoped>
.belfast-bars { display: block; width: 100%; }
.measure { transition: opacity .25s ease; }
.measure.quiet { opacity: .33; }
@media(prefers-reduced-motion:reduce){.measure{transition:none}}
text { font-size: 17px; fill: #3d3d3d; }
</style>
