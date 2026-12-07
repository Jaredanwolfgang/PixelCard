<script setup lang="ts">
import { computed, useId } from 'vue'

const props = defineProps<{ step: number }>()
const stages = ['写入订单', '按序消费', '提交湖仓表', '回放旧订单']
const stage = computed(() => Math.min(props.step, stages.length - 1))
const marker = useId().replace(/[^a-z0-9-]/gi, '')

type Node = [name: string, x: number, y: number, active: number[]]
type Edge = [path: string, active: number[]]
type Model = { title: string, color: string, nodes: Node[], edges: Edge[], captions: string[] }

const models: Model[] = [
  {
    title: 'Kafka 日志和单独的湖仓表', color: '#660874',
    nodes: [
      ['订单 42', 64, 21, [0]], ['分区主节点', 215, 21, [0, 1]], ['跨区副本', 366, 21, [0]],
      ['仓库读订单', 64, 90, [1, 3]], ['分区日志', 215, 90, [0, 1, 2, 3]], ['入湖连接器', 366, 90, [2]],
      ['财务查表', 215, 160, [2, 3]], ['列式文件', 366, 160, [2, 3]],
    ],
    edges: [
      ['M124 21 H152', [0]], ['M275 21 H303', [0]], ['M215 38 V70', [0]],
      ['M155 90 H127', [1, 3]], ['M275 90 H303', [2]], ['M366 107 V140', [2]],
      ['M306 160 H278', [2, 3]],
    ],
    captions: [
      '负责该分区的主节点决定写入顺序。另一可用区保存日志副本，以便故障时接替。',
      '复制达到提交条件后，仓库按分区内的位置 100 读到这笔支付。',
      '连接器读取日志，生成 Parquet 并提交表快照。SQL 现在能查到订单。',
      '在日志保留期内，Kafka 从分区日志回放。SQL 读取湖仓中的另一份文件。',
    ],
  },
  {
    title: 'Ursa 管理日志和湖仓表', color: '#006a62',
    nodes: [
      ['订单 42', 64, 21, [0]], ['同区接收节点', 215, 21, [0, 1]], ['预写日志', 366, 21, [0, 2]],
      ['仓库读订单', 64, 90, [1, 3]], ['Oxia 位置索引', 215, 90, [1, 3]], ['后台整理', 366, 90, [2]],
      ['财务查表', 215, 160, [2, 3]], ['托管表共享文件', 366, 160, [2, 3]],
    ],
    edges: [
      ['M124 21 H152', [0]], ['M275 21 H303', [0]], ['M215 38 V70', [1]],
      ['M185 38 V55 H64 V70', [1]], ['M366 38 V70', [2]], ['M366 107 V140', [2]],
      ['M306 160 H278', [2, 3]], ['M337 143 V124 H64 V110', [3]],
    ],
    captions: [
      '同区的服务器先把一批订单写进预写日志，由对象存储持久保存。',
      '多个接收节点通过 Oxia 排定顺序，登记“位置 100 对应这段预写日志”。提交后即可确认。',
      '后台把订单整理成列式文件、更新位置索引。新表版本提交后，财务就能查询。',
      'Ursa 托管表（SBT）整理后共用一份 Parquet。若投递到外部表（SDT），还会为目标表另写一份。',
    ],
  },
]
</script>

<template>
  <section class="models" aria-label="同一订单的两条数据路径">
    <UrsaDemoSteps :labels="stages" :step="stage" />
    <div class="columns">
      <div v-for="(model, i) in models" :key="model.title" class="model" :style="{ '--accent': model.color }">
        <div class="model-title">{{ model.title }}</div>
        <svg viewBox="0 0 430 181" role="img" :aria-label="model.title + '。' + model.captions[stage]">
          <defs>
            <marker v-for="tone in ['base','active']" :id="marker + i + tone" :key="tone"
              viewBox="0 0 8 8" refX="7" refY="4" markerWidth="4" markerHeight="4" orient="auto">
              <path d="M0 0 L8 4 L0 8 Z" :fill="tone === 'active' ? model.color : '#afa5af'" />
            </marker>
          </defs>
          <g v-for="[path, active] in model.edges" :key="path" v-show="active[0] <= stage" fill="none">
            <path :d="path" stroke-width="2" stroke="#bdb5bc" :marker-end="'url(#' + marker + i + 'base)'"/>
            <path v-if="active.includes(stage)" :key="stage" class="flow" :d="path" pathLength="1"
              :stroke="model.color" stroke-width="3" :marker-end="'url(#' + marker + i + 'active)'"/>
          </g>
          <g v-for="[name, x, y, active] in model.nodes" :key="name" v-show="active[0] <= stage" :class="{ active: active.includes(stage) }">
            <rect :x="x-59" :y="y-16" width="118" height="32" rx="3"/>
            <text :x="x" :y="y+5" text-anchor="middle">{{ name }}</text>
          </g>
        </svg>
        <div class="caption" aria-live="polite">{{ model.captions[stage] }}</div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.columns { display: grid; grid-template-columns: 1fr 1fr; gap: 2.4cqw; }
.model { min-width: 0; }
.model-title { font-size: 1.9cqw; font-weight: 600; color: var(--accent); margin: .25cqh 0 1.3cqh; }
svg { width: 100%; display: block; }
rect { fill: #fff; stroke: #c7bfc6; }
text { font-size: 15px; fill: #5a5159; }
.active rect { fill: var(--accent); stroke: var(--accent); }
.active text { fill: #fff; }
.flow { stroke-dasharray: 1; animation: trace .65s ease-out both; }
@keyframes trace { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
.caption { font-size: 1.63cqw; line-height: 1.4; margin-top: 1.25cqh; padding: .7cqh 0 0; border-top: 1px solid #cfc8cf; }
@media (prefers-reduced-motion: reduce) { .flow { animation: none; } }
</style>
