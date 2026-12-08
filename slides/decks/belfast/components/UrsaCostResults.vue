<script setup lang="ts">
defineProps<{ step: number }>()
const items = [
  { label: '计算', color: '#5174a1' }, { label: '跨区传输', color: '#d29136' },
  { label: '存储', color: '#915691' }, { label: 'S3 请求', color: '#20877d' },
]
const systems = [
  { name: 'Ursa', costs: [1.04, 0, 1.27, 0.40], total: 2.71 },
  { name: 'Kafka 磁盘', costs: [1.04, 6, 28.27, 0], total: 35.31 },
  { name: 'Kafka 分层', costs: [1.04, 6, 4.94, 0], total: 11.98 },
]
</script>

<template>
  <section class="cost-result">
    <UrsaDemoSteps :labels="['比较总额', '核对费用']" :step="step" />
    <div v-if="step === 0">
      <div class="key"><span v-for="item in items" :key="item.label"><i :style="{background:item.color}"></i>{{ item.label }}</span></div>
      <div v-for="system in systems" :key="system.name" class="bar-row">
        <b>{{ system.name }}</b>
        <div class="track" :aria-label="system.name + '，合计 ' + system.total + ' 美元'">
          <span v-for="(cost,i) in system.costs" :key="items[i].label" :style="{width: cost/40*100+'%',background:items[i].color}" :title="items[i].label + ' USD ' + cost.toFixed(2)"></span>
          <strong>{{ system.total.toFixed(2) }}</strong>
        </div>
      </div>
      <div class="scale"><span v-for="n in [0,10,20,30,40]" :key="n">{{ n }} 美元</span></div>
      <p>Ursa 总计 2.71 美元，较磁盘 Kafka（35.31）省 92.3%，较分层 Kafka（11.98）省 77.4%。</p>
    </div>
    <div v-else>
      <table><thead><tr><th>费用（美元）</th><th v-for="s in systems" :key="s.name">{{ s.name }}</th></tr></thead>
      <tbody><tr v-for="(item,i) in items" :key="item.label"><td>{{ item.label }}</td><td v-for="s in systems" :key="s.name">{{ s.costs[i].toFixed(2) }}</td></tr>
      <tr><th>合计</th><th v-for="s in systems" :key="s.name">{{ s.total.toFixed(2) }}</th></tr></tbody></table>
      <p>三者计算费均为 1.04 美元；Ursa 用 0.40 美元 S3 请求费，省去了跨区传输（6 美元）与重复存储。</p>
    </div>
  </section>
</template>

<style scoped>
.key { display: flex; gap: 2cqw; padding: 1cqh 0 1.6cqh; font-size: 1.55cqw; }
.key i { display: inline-block; width: 1cqw; height: 1cqw; margin-right: .5cqw; }
.bar-row { display: grid; grid-template-columns: 16% 1fr; align-items: center; min-height: 8cqh; font-size: 1.7cqw; }
.track { display: flex; align-items: center; height: 6cqh; background: repeating-linear-gradient(90deg,#e3dfe4 0 1px,transparent 1px 25%); }
.track span { height: 3.9cqh; }
.track strong { padding-left: .6cqw; }
.scale { display:flex; justify-content:space-between; margin: .5cqh 0 1.5cqh 16%; color:#635c65; font-size:1.25cqw; }
.cost-result table { font-size:1.58cqw; line-height:1.2; }
.cost-result p { font-size:1.78cqw; line-height:1.4; border-left:3px solid #660874; padding-left:1cqw; margin:2.4cqh 0 0; }
</style>
