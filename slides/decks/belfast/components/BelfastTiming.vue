<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ speculative?: boolean; step: number }>()
const stages = computed(() => props.speculative
  ? ['提前交付', '两边同时做', '确认结果']
  : ['记录写稳', '确定顺序', '计算并输出'])
const captions = computed(() => (props.speculative ? [
  '分片预测这笔支付的全局位置，把记录交给风控程序。',
  '排序层核对顺序的同时，风控程序已经在计算风险分数。',
  '本例中预测正确。顺序已确认，分数也算好了，现在可以发出告警。',
] : [
  '支付记录已写入分片并完成复制。风控程序还没收到这笔支付。',
  '排序层汇总各分片的报告，确定这笔支付在全局日志里的位置。',
  '顺序确定后，记录才交到风控程序手里。现在开始算分，算完才能发出告警。',
])[props.step])
</script>

<template>
  <section class="timing" :aria-label="speculative ? 'Belfast 的推测交付' : 'Scalog 的交付顺序'">
    <UrsaDemoSteps :labels="stages" :step="step" />
    <div class="plot">
      <span class="origin">记录写稳</span><span class="axis">时间往右 →</span>
      <span class="row-name order">排序层</span>
      <span class="row-name app">风控程序</span>
      <div class="track order"><div class="bar ordering" :class="{on: step >= 1}">确定全局顺序</div></div>
      <div class="track app">
        <div v-if="!speculative" class="wait" :class="{shown: step < 2}">等待交付</div>
        <div class="bar computing" :class="{early: speculative, on: speculative ? step >= 1 : step >= 2}">计算风险分数</div>
      </div>
      <div v-if="step === 2" class="result" :class="{early: speculative}">可输出 ↓</div>
    </div>
    <p class="bf-caption" aria-live="polite">{{ captions }}</p>
    <p class="bf-credit">根据论文图 {{ speculative ? 3 : 1 }} 绘制。横轴只表示先后，条带长度为示意。</p>
  </section>
</template>

<style scoped>
.plot { height: 29cqh; position: relative; margin: 2cqh 0; }
.axis,.origin { position: absolute; top: 1cqh; font-size: 1.4cqw; color: #656067; }
.origin { left: 16%; } .axis { right: 0; }
.row-name { position: absolute; left: 0; width: 14%; line-height: 6cqh; font-size: 1.9cqw; }
.order { top: 8cqh; } .app { top: 18cqh; }
.track { position: absolute; left: 16%; width: 82%; height: 6cqh; background: #f5f4f5; border-left: 2px solid #928295; }
.bar,.wait { height: 100%; display: grid; place-items: center; position: absolute; font-size: 1.72cqw; white-space: nowrap; }
.bar { color: transparent; transition: color .25s, background .35s, box-shadow .35s; }
.ordering,.wait { width: 43%; }
.computing { left: 43%; width: 46%; } .computing.early { left: 0; }
.ordering.on { background: #660874; color: white; }
.computing.on { background: #00766f; color: white; }
.on { animation: bf-spread .42s ease-out both; transform-origin: left; }
.wait { color: #766f76; border: 1px dashed #afa2af; } .wait.shown { background: #f5eff5; }
.result { position: absolute; left: 89%; transform: translateX(-50%); top: 13.6cqh; color: #006962; font-size: 1.46cqw; }
.result.early { left: 54%; }
@keyframes bf-spread { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0); } }
@media(prefers-reduced-motion:reduce){ .bar,.on { animation:none;transition:none; } }
</style>
