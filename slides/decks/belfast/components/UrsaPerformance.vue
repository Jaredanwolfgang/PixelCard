<script setup lang="ts">
import { computed } from 'vue'

const base = import.meta.env.BASE_URL
const props = defineProps<{ step: number }>()
const figures = [
  {
    number: 6, tab: '分区数量', title: '分区增多，吞吐是否下降？',
    axes: '对比 500（100×5）至 3,000（1,000×3）个分区，横轴为时间（秒），纵轴为吞吐（MB/s）。',
    guide: '四种分区规模均稳定在约 5,000 MB/s（5 GB/s）附近，曲线未出现持续分化。',
    result: '前提：消费者实时跟上写入；仅说明该规模区间内吞吐平稳。',
  },
  {
    number: 7, tab: '消息大小', title: '消息变大，字节吞吐如何变化？',
    axes: '对比 1 KB、4 KB、64 KB 三种消息大小，纵轴为字节吞吐量（MB/s）。',
    guide: '64 KB 偶有短时尖峰，三者持续吞吐整体均维持在约 5,000 MB/s。',
    result: '相同字节吞吐下，小消息对应更高的每秒条数压力。',
  },
  {
    number: 8, tab: '正常写入', title: '读流量放大，写入确认等多久？',
    axes: '固定写入 1 GB/s，1∶5 表示读流量为写流量的 5 倍；纵轴为发布确认延迟（ms）。',
    guide: '1∶5 场景下 P99：未压缩（绿线）约 2,100 ms，开启压缩（紫线）降至约 500 ms。',
    result: '压缩显著收窄尾延迟（注：§7.2 正文概括为 <1 s，此处取图 8 实际读数）。',
    point: { x: 45.2, y: 34.5 },
  },
  {
    number: 9, tab: '积压追读', title: '仓库补读旧订单，新写入受多大影响？',
    axes: '消费者追赶历史积压的同时持续写入；纵轴仍为新写入的确认延迟（ms）。',
    guide: '2 GB/s 写入时 P99.9：未压缩（绿线）陡升至约 28 s，开启压缩（黄线）约 1–2 s。',
    result: '追读会明显拉高未压缩长尾延迟；本图仅测写入确认，不含追平积压耗时。',
    point: { x: 62.1, y: 15.7 },
  },
]
const current = computed(() => Math.min(props.step, figures.length - 1))
const fig = computed(() => figures[current.value])
</script>

<template>
  <section class="perf">
    <UrsaDemoSteps :labels="figures.map(f => f.tab)" :step="current" />
    <div class="body" aria-live="polite">
      <div class="plot">
        <div class="figure-wrap">
          <img :src="base + 'belfast/ursa-fig-' + fig.number + '.png'" :alt="'Ursa 图 ' + fig.number + '。' + fig.axes + fig.guide" />
          <i v-if="fig.point" aria-hidden="true" :style="{ left: fig.point.x+'%', top: fig.point.y+'%' }"></i>
        </div>
      </div>
      <div class="reading">
        <h2>图 {{ fig.number }}　{{ fig.title }}</h2>
        <p>{{ fig.axes }}</p>
        <p class="guide">{{ fig.guide }}</p>
        <p class="result">{{ fig.result }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.body { display: grid; grid-template-columns: 52% 1fr; align-items: center; gap: 2.2cqw; }
.plot { display: flex; justify-content: center; }
.figure-wrap { position: relative; width: fit-content; }
.figure-wrap img { display: block; max-width: 100%; height: 43.6cqh; width: auto; object-fit: contain; }
.figure-wrap i { position: absolute; width: 2.3cqw; height: 2.3cqw; transform: translate(-50%,-50%); border-radius: 50%; border: 2px solid #660874; }
.reading h2 { color: #660874; font-size: 1.98cqw; line-height: 1.3; margin: 0 0 1.8cqh; }
.reading p { font-size: 1.61cqw; line-height: 1.4; margin: 0 0 1.55cqh; }
.reading .guide { border-left: 3px solid #660874; padding-left: .8cqw; }
.reading .result { color: #00665e; margin: 0; }
</style>
