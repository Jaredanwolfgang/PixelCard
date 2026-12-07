<script setup lang="ts">
import { computed, useId } from 'vue'

const props = defineProps<{ step: number }>()
const id = useId().replace(/[^a-z0-9-]/gi, '')
const steps = ['找到分区', '追加日志', '复制副本', '回复成功', '仓库续读', '搬入湖仓']
const current = computed(() => Math.min(props.step, steps.length - 1))
const captions = [
  '支付主题可以拆成多条顺序流水，每条叫一个分区。订单 42 按键选中分区 0，由 Kafka 服务器 Broker 2 接收。',
  '分区 0 的主副本把订单 42 追加到日志末尾。这条记录在分区内的位置叫 offset，本例是 100。',
  '为应对单个可用区故障，A、C 两区各拉取一份日志。B 区每写入 1 MB，光这两条复制链路就要传约 2 MB。',
  '假设三个副本均在同步集合内，且 acks=all。等同步副本都追上，Broker 2 才向支付服务回复写入成功。',
  '仓库处理完订单 42，下次读 101。替财务搬数据的连接器有自己的读取进度，仍可从 100 读到同一笔订单。',
  '连接器（Connector）从 100 读回订单，分批写文件并提交湖仓表。财务现在可以用 SQL 查到订单 42。',
]
const rows = [
  { az: 'A', y: 52, app: '支付服务', role: '跟随副本', target: 'Databricks' },
  { az: 'B', y: 112, app: '应用 2', role: '主副本', target: 'Snowflake' },
  { az: 'C', y: 172, app: '应用 3', role: '跟随副本', target: 'S3 上的湖仓表' },
]
// Arrows follow the event bytes, except for the explicit producer acknowledgement.
const paths = [
  { d: 'M199 48 L341 103', at: 0 },
  { d: 'M423 96 V70', at: 2 },
  { d: 'M423 128 V154', at: 2 },
  { d: 'M342 119 L197 59', at: 3 },
  { d: 'M341 112 H201', at: 4 },
  { d: 'M507 117 L619 169', at: 5 },
  { d: 'M725 172 H765', at: 5 },
]
const costs = ['跨区传输', '磁盘副本', '计算资源预留', '连接器开销', '重复存储']
</script>

<template>
  <section class="pipeline" aria-label="Kafka 跨可用区写入与入湖流程">
    <UrsaDemoSteps :labels="steps" :step="current" />
    <svg viewBox="0 0 930 200" role="img" :aria-label="captions[current]">
      <defs>
        <marker v-for="color in ['muted','active','reply']" :id="id+color" :key="color"
          viewBox="0 0 8 8" refX="7" refY="4" markerWidth="4.5" markerHeight="4.5" orient="auto">
          <path d="M0 0 L8 4 L0 8 Z" :class="color" />
        </marker>
      </defs>
      <rect x="323" y="23" width="199" height="171" rx="6" fill="#faf7fb" stroke="#ac98b0"/>
      <g class="head">
        <text x="145" y="16">{{ current === 4 ? '客户端' : '写消息的应用' }}</text><text x="423" y="16">Kafka 集群 · 分区 0</text>
        <text x="672" y="16">连接器</text><text x="843" y="16">下游存储或平台</text>
      </g>
      <path d="M3 82 H925 M3 142 H925" fill="none" stroke="#c6bfc6" stroke-dasharray="4 5"/>
      <g v-for="(row,i) in rows" :key="row.az">
        <text x="40" :y="row.y+5" class="zone">可用区 {{ row.az }}</text>
        <rect x="90" :y="row.y-14" width="108" height="28" rx="14" :class="['node',{ selected:i === 0 && (current === 0 || current === 3), reader:i === 1 && current === 4 }]"/>
        <text x="144" :y="row.y+5">{{ i === 1 && current === 4 ? '仓库发货程序' : row.app }}</text>
        <rect x="343" :y="row.y-15" width="160" height="30" rx="3" :class="['node',{ selected:i===1 || current===2 }]"/>
        <text x="423" :y="row.y+5">Broker {{ i+1 }} · {{ row.role }}</text>
        <rect x="620" :y="row.y-14" width="104" height="28" rx="14" :class="['node',{ selected:i===2 && current===5 }]"/>
        <text x="672" :y="row.y+5">{{ i === 2 && current === 4 ? '财务连接器' : 'Connector' }}</text>
        <rect x="767" :y="row.y-14" width="151" height="28" rx="3" :class="['node',{ selected:i===2 && current===5 }]"/>
        <text x="842" :y="row.y+5">{{ row.target }}</text>
        <path v-if="i<2" :d="'M725 '+row.y+' H764'" class="wire" :marker-end="'url(#'+id+'muted)'"/>
      </g>
      <g v-for="edge in paths" :key="edge.d">
        <path v-if="(edge.at !== 3 && edge.at !== 4) || current === edge.at" :d="edge.d" class="wire" :marker-end="'url(#'+id+'muted)'"/>
        <path v-if="edge.at === current" :d="edge.d" pathLength="1" :class="['trace',{ack:current===3 || current===4}]"
          :marker-end="'url(#'+id+(current===3 || current===4?'reply':'active')+')'"/>
      </g>
      <g v-if="current === 1">
        <rect x="211" y="106" width="116" height="27" rx="3" fill="#660874"/>
        <text x="269" y="125" fill="white" class="log-position">offset 100</text>
      </g>
      <UrsaKafkaLog v-if="current === 4" />
    </svg>
    <div class="explanation" aria-live="polite">{{ captions[current] }}</div>
    <div class="costs"><strong>图 1 的五项成本</strong><span v-for="cost in costs" :key="cost">{{ cost }}</span></div>
  </section>
</template>

<style scoped>
.pipeline svg { display: block; width: 100%; height: auto; margin: 1.1cqh 0 1.7cqh; }
.pipeline svg text { font-size: 14px; text-anchor: middle; fill: #403642; }
.pipeline .head text { font-weight: 700; fill: #503452; }
.pipeline .zone { fill: #726675; font-size: 13px; }
.node { stroke: #ac9ead; fill: white; }
.reader { fill: #eaf6f2; stroke: #007367; stroke-width: 2; }
.selected { fill: #f3e5f3; stroke: #660874; stroke-width: 2; }
.muted { fill: #b6adb7; } .active { fill: #660874; } .reply { fill: #007367; }
.wire,.trace { fill: none; stroke-linecap: round; }
.wire { stroke: #b6adb7; stroke-width: 1.45; }
.trace { stroke: #660874; stroke-width: 3; stroke-dasharray: 1; animation: write-flow .6s ease-out both; }
.ack { stroke: #007367; }
.pipeline .log-position { fill: #fff; font-size: 14px; }
.explanation { border-left: 3px solid #660874; padding-left: 1cqw; font-size: 1.7cqw; min-height: 2.65em; line-height: 1.32; }
.costs { display: flex; align-items: baseline; flex-wrap: wrap; gap: 1.3cqw; color: #615462; font-size: 1.38cqw; }
.costs strong { color: #660874; }
@keyframes write-flow { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@media (prefers-reduced-motion: reduce) { .trace { animation: none; } }
</style>
