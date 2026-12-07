<script setup lang="ts">
import { computed } from 'vue'

const base = import.meta.env.BASE_URL
const props = defineProps<{ step: number }>()
const figures = [
  {
    number: 6, tab: '分区数量', title: '分区变多，还能跟上写入吗？',
    axes: '横轴是运行时间（秒），纵轴是吞吐量（MB/s）。图例中的 p 表示每个主题的分区数。',
    guide: '先看 5,000 MB/s 横线，再沿时间向右看。红线是 100 个主题 × 5 个分区，黄线是 1,000 × 3。',
    result: '四种配置都在约 5 GB/s 附近波动。消费者能跟上写入是这组实验的前提。',
  },
  {
    number: 7, tab: '消息大小', title: '消息变大，每秒还能传多少字节？',
    axes: '横轴是秒，纵轴是 MB/s。三条线分别使用 1、4、64 KB 的消息。',
    guide: '在同一时刻比较红、蓝、绿三条线，再看整段走势。绿色有短时尖峰，三条线大部分时间都围绕 5,000 MB/s。',
    result: '所测消息大小下，字节吞吐量接近。消息越大，相同字节数对应的消息条数越少。',
  },
  {
    number: 8, tab: '正常写入', title: '读流量增大，谁要多等？',
    axes: '固定写入 1 GB/s。横轴是延迟百分位，纵轴是毫秒。1∶5 表示读流量为写流量的五倍。',
    guide: '从 P99 向上找到未压缩的绿色 1∶5 曲线，再向左读约 2,100 ms。同一竖线上，压缩后的紫线约为 500 ms。',
    result: '绿色曲线下，约 99% 的写入在 2.1 秒内收到确认。§7.2 正文概括为低于 1 秒，此处采用图上读数。',
    point: { x: 45.2, y: 34.5 },
  },
  {
    number: 9, tab: '积压追读', title: '仓库补读旧订单，新订单会等多久？',
    axes: '消费者追赶积压的同时继续写入。横轴是百分位，纵轴仍是新写入的确认延迟（毫秒）。',
    guide: '从 P99.9 向上读。写入 2 GB/s 时，未压缩的绿线约 28 秒，压缩后的黄线约 1–2 秒。',
    result: '追读期间，一小部分新写入等得很久。这张图测到写入确认；仓库清空积压的用时另需测量。',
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
