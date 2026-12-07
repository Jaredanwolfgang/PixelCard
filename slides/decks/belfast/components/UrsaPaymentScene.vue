<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ step: number }>()
const scenes = [
  {
    tab: '顾客付款', time: '10:00', warehouse: '维护中，暂时离线', finance: '月底对账',
    caption: '顾客付了款，仓库系统恰好在维护。先把支付记下来，支付服务就能继续处理下一笔。',
  },
  {
    tab: '仓库发货', time: '10:05', warehouse: '读到订单 42，安排发货', finance: '月底对账',
    caption: '仓库恢复后，从上次停下的地方接着读。即使付款时仓库离线，这一单也能接上。',
  },
  {
    tab: '财务对账', time: '月底', warehouse: '订单 42 已发货', finance: '核对整月支付和退款',
    caption: 'Kafka 和 Ursa 都让各系统按自己的进度读取流水。如果业务能多等一会儿才收到写入确认，能省下多少跨区带宽？',
  },
]
const current = computed(() => Math.min(props.step, scenes.length - 1))
const scene = computed(() => scenes[current.value])
</script>

<template>
  <section class="payment-scene" aria-label="订单 42 从支付到对账">
    <UrsaDemoSteps :labels="scenes.map(s => s.tab)" :step="current" />
    <div class="clock"><span>{{ scene.time }}</span><i></i></div>
    <div class="flow">
      <div class="ticket">
        <small>支付服务</small>
        <strong>订单 42</strong>
        <span>支付成功</span>
      </div>
      <div class="pipe" aria-hidden="true"></div>
      <div class="store">
        <small>支付流水</small>
        <strong>订单 42 已支付</strong>
        <span>已记录，可回读</span>
      </div>
      <div class="destinations">
        <div v-for="(role, index) in ['仓库', '财务']" :key="role" class="branch"
          :class="{ live: current === index + 1 }">
          <div class="pipe" aria-hidden="true"></div>
          <div class="reader">
            <small>{{ role }}</small>
            <strong>{{ index === 0 ? scene.warehouse : scene.finance }}</strong>
          </div>
        </div>
      </div>
    </div>
    <p class="scene-caption" aria-live="polite">{{ scene.caption }}</p>
  </section>
</template>

<style scoped>
.clock { display: flex; align-items: center; gap: 1.3cqw; color: #660874; font: 600 1.8cqw/1.3 ui-monospace, monospace; margin: 2.6cqh 0; }
.clock i { height: 1px; background: #dcd3de; flex: 1; }
.flow { display: grid; grid-template-columns: 20% 6% 32% 42%; align-items: center; }
.ticket,.store,.reader { display: flex; flex-direction: column; justify-content: center; }
.ticket,.store { min-height: 19cqh; padding: 1.5cqh 1.6cqw; }
.ticket { border: 1px solid #b9aabc; border-top: .65cqh solid #660874; }
.store { background: #f6eff6; border: 1.5px solid #89548d; animation: appear .35s ease-out; }
small { font-size: 1.55cqw; color: #665869; }
strong { font-size: 2cqw; line-height: 1.35; }
.ticket strong,.store strong { margin: 1.35cqh 0 .8cqh; }
.ticket span,.store span { font-size: 1.58cqw; }
.pipe { position: relative; border-top: 2px solid #87518d; }
.pipe::after { content: ''; position: absolute; top: -5px; right: 0; border: 4px solid transparent; border-right: 0; border-left: 6px solid #87518d; }
.branch .pipe { border-top: 1px dashed #9b919d; }
.branch .pipe::after { border-left-color: #9b919d; }
.destinations { display: grid; gap: 1.7cqh; }
.branch { display: grid; grid-template-columns: 16% 1fr; align-items: center; }
.reader { padding: 1.3cqh 1.3cqw; background: #faf9fa; border-left: 3px solid #c8bfc9; }
.reader strong { font-size: 1.75cqw; }
.live .reader { background: #edf6f3; border-color: #007368; }
.live .pipe { border-top: 2px solid #007368; }
.live .pipe::after { border-left-color: #007368; }
.payment-scene .scene-caption { margin: 4cqh 0 0; border-left: 3px solid #660874; padding-left: 1.2cqw; font-size: 1.95cqw; line-height: 1.4; }

.live .reader { animation: appear .4s ease-out; }
@keyframes appear { from { opacity: .35; } to { opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .store,.live .reader { animation: none; } }
</style>
