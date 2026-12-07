<script setup lang="ts">
import { computed, useId } from 'vue'

const props = defineProps<{ step: number }>()
const steps = ['同区接收', '存入 WAL', '分配 offset', '回复成功', '整理文件', '提交湖仓表']
const current = computed(() => Math.min(props.step, steps.length - 1))
const prefix = useId().replace(/[^a-z0-9-]/gi, '')
const captions = [
  '支付服务仍用 Kafka 协议把订单 42 写入分区 0。同区的 Ursa broker 接收请求，把这笔支付和其他消息攒成一批。',
  'Broker 攒批写入对象存储的预写日志（WAL），省去 broker 之间跨区复制正文的流量。批里先到的订单要多等一会儿。',
  'Oxia 是各 broker 共用的元数据服务。WAL 写稳后，broker 通过 Oxia 事务给整批消息分配连续 offset，并登记文件地址。订单 42 得到位置 100。',
  'Oxia 提交后，Broker 1 回复写入成功。如果它随后宕机，接替的 broker 可查 Oxia 找到位置 100，再从 WAL 读出订单 42。',
  '后台压实服务从 WAL 读出订单，按分区整理成列式 Parquet 文件。即使文件已写好，财务查旧的表快照仍看不到它。',
  '压实服务把 Parquet 登记到湖仓表。新快照提交后，财务才能用 SQL 查到订单；流索引更新后，位置 100 也指向同一份文件。',
]
const zones = ['A', 'B', 'C']
const headers = [
  { x: 145, title: '写消息的应用' }, { x: 423, title: 'Ursa broker' },
  { x: 672, title: '元数据与整理服务' }, { x: 843, title: '对象存储与湖仓' },
]
const services = [
  { x: 672, y: 104, label: 'Oxia', at: [2] },
  { x: 672, y: 172, label: '后台压实服务', at: [4, 5] },
  { x: 843, y: 52, label: '预写日志 WAL', at: [1, 4] },
  { x: 843, y: 112, label: 'Parquet 文件', at: [4, 5] },
  { x: 843, y: 172, label: '湖仓表快照', at: [5] },
]
const edges = [
  { path: 'M200 48 H340', step: 0 },
  { path: 'M505 48 H775', step: 1 },
  { path: 'M505 59 L602 103', step: 2 },
  { path: 'M342 59 H200', step: 3 },
  { path: 'M776 59 H750 V155 L738 166', step: 4 },
  { path: 'M739 171 L776 120', step: 4 },
  { path: 'M739 178 H775', step: 5 },
]
</script>

<template>
  <section class="order-path" aria-label="Ursa 写入分区 0 并提交湖仓表">
    <UrsaDemoSteps :labels="steps" :step="current" />
    <svg viewBox="0 0 930 200" role="img" :aria-label="captions[current]">
      <defs>
        <marker v-for="tone in ['idle','active','reply']" :id="prefix+tone" :key="tone"
          viewBox="0 0 8 8" refX="7" refY="4" markerWidth="4.5" markerHeight="4.5" orient="auto">
          <path d="M0 0 L8 4 L0 8 Z" :class="tone" />
        </marker>
      </defs>
      <g class="head">
        <text v-for="col in headers" :key="col.title" :x="col.x" y="16">{{ col.title }}</text>
      </g>
      <path d="M3 82 H535 M3 142 H535" class="zone-boundary"/>
      <g v-for="(zone, i) in zones" :key="zone" :transform="'translate(0,'+(52+i*60)+')'">
        <text x="40" y="5" class="zone">可用区 {{ zone }}</text>
        <g :class="{ lit: i === 0 && (current === 0 || current === 3) }">
          <rect x="90" y="-14" width="108" height="28" rx="14"/>
          <text x="144" y="5">{{ i === 0 ? '支付服务' : '应用 ' + (i+1) }}</text>
        </g>
        <g :class="{ lit: i === 0 && current <= 3 }">
          <rect x="343" y="-15" width="160" height="30" rx="3"/>
          <text x="423" y="5">Broker {{ i+1 }} · 同区接入</text>
        </g>
      </g>
      <g v-for="edge in edges" :key="edge.path">
        <path v-if="edge.step !== 3 || current === 3" :d="edge.path" class="wire" :marker-end="'url(#'+prefix+'idle)'"/>
        <path v-if="current === edge.step" :d="edge.path" class="trace" :class="{ ack: current===3 }" pathLength="1"
          :marker-end="'url(#'+prefix+(current===3?'reply':'active')+')'"/>
      </g>
      <g v-for="node in services" :key="node.label" :class="{lit:node.at.includes(current)}">
        <rect :x="node.x-65" :y="node.y-14" width="130" height="28" rx="3"/>
        <text :x="node.x" :y="node.y+5">{{ node.label }}</text>
      </g>
      <g v-if="current === 3" class="recovery">
        <path d="M505 111 L604 105" class="recovery-link" :marker-end="'url(#'+prefix+'reply)'"/>
        <text x="423" y="139">若 Broker 1 宕机，由此接手</text>
        <text x="671" y="136">100 → WAL 地址</text>
      </g>
      <text v-if="current === 2" x="672" y="140" class="annotation">订单 42 · offset 100</text>
      <text v-if="current === 5" x="755" y="198" class="annotation">将文件登记到表</text>
    </svg>
    <div class="state" aria-live="polite">
      <span><b>分区 0 的 offset</b>　{{ current < 2 ? '待分配' : '100' }}</span>
      <span><b>支付服务</b>　{{ current < 3 ? '等待确认' : '收到确认' }}</span>
      <span><b>财务查表</b>　{{ current < 5 ? '尚不可见' : '新快照可见' }}</span>
    </div>
    <div class="caption" aria-live="polite">{{ captions[current] }}</div>
  </section>
</template>

<style scoped>
svg { width: 100%; display: block; margin: .3cqh 0 1.6cqh; }
svg text { text-anchor: middle; fill: #403642; font-size: 14px; }
.head text { font-weight: 700; fill: #503452; }
.zone-boundary { fill: none; stroke: #c6bfc6; stroke-dasharray: 4 5; }
.zone { fill: #726675; font-size: 13px; }
.recovery text { fill: #00665e; font-size: 13px; }
.recovery-link { fill: none; stroke: #007367; stroke-dasharray: 4 3; }
.annotation { fill: #660874; font-weight: 700; }
rect { fill: white; stroke: #b4a7b6; }
.lit rect { fill: #f4e9f4; stroke: #660874; stroke-width: 2; }
.idle { fill: #b6adb7; } .active { fill: #660874; } .reply { fill: #007367; }
.wire,.trace { fill: none; stroke-linejoin: round; }
.wire { stroke: #b6adb7; stroke-width: 1.5; }
.trace { stroke: #660874; stroke-width: 3; stroke-dasharray: 1; animation: trace-write .6s ease-out both; }
.ack { stroke: #007367; }
.state { display: flex; gap: 3cqw; font-size: 1.58cqw; padding: .7cqh 0; border-top: 1px solid #d9d2db; }
.state b { color: #660874; }
.caption { margin-top: 1.5cqh; border-left: 3px solid #660874; padding-left: 1cqw; font-size: 1.7cqw; line-height: 1.38; }
@keyframes trace-write { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@media (prefers-reduced-motion: reduce) { .trace { animation: none; } }
</style>
