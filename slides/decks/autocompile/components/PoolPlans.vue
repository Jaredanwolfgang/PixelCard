<script setup>
import { ref } from 'vue'
const plans = [
  {id:'K', rows:'2,048', depth:4, first:'输出层', slots:0, layers:0, tps:'685.0', mfu:'0.659%', space:[363.75,0,0]},
  {id:'C', rows:'2,048', depth:4, first:'归约槽', slots:4, layers:1, tps:'707.2', mfu:'0.680%', space:[0,328.921875,41.12890625]},
  {id:'L', rows:'2,048', depth:2, first:'输出层', slots:0, layers:0, tps:'678.5', mfu:'0.653%', space:[363.75,0,0]},
  {id:'T', rows:'512', depth:2, first:'输出层', slots:2, layers:3, tps:'708.9', mfu:'0.682%', space:[90.9375,164.4609375,123.38671875]},
]
const selected = ref(plans[1])
const partNames = ['输出层','归约槽','层参数']
</script>

<template>
  <div class="examples" @click.stop>
    <table class="pool">
      <thead><tr><th>方案</th><th>投影行数</th><th>归约槽</th><th>先分配给</th><th>HBM 内槽数 / 层数</th><th>tokens/s</th><th>参考 MFU</th></tr></thead>
      <tbody>
        <tr v-for="p of plans" :key="p.id" :class="{chosen:p.id===selected.id}" @click="selected=p">
          <td><button :aria-label="'查看方案 '+p.id" :aria-pressed="p.id===selected.id" @click="selected=p; $event.currentTarget.blur()">{{p.id}}</button></td>
          <td>{{p.rows}}</td><td>{{p.depth}}</td><td>{{p.first}}</td><td>{{p.slots}} / {{p.layers}}</td><td>{{p.tps}}</td><td>{{p.mfu}}</td>
        </tr>
      </tbody>
    </table>
    <div class="allocation" aria-live="polite">
      <b>{{selected.id}} · HBM</b>
      <div class="bar"><span v-for="(s,i) of selected.space" :key="i" :style="{width:(s/384*100)+'%'}"></span></div>
      <div class="legend"><span v-for="(s,i) of selected.space" :key="i">{{partNames[i]}} {{s.toFixed(2)}}</span><span>剩余 {{(384-selected.space.reduce((a,b)=>a+b,0)).toFixed(2)}} MiB</span></div>
    </div>
    <p class="result">T 靠分块达到 708.9 tokens/s，C 靠调整分配次序达到 707.2。两者只差 1.7 tokens/s。</p>
  </div>
</template>

<style scoped>
.examples .pool{margin-top:.65cqh;font-size:1.52cqw;text-align:right}
.examples .pool :is(td,th){padding:.35em .76em;}
.pool :is(td,th):first-child{text-align:left}
.pool tbody tr {cursor:pointer}
.pool tbody tr:hover{box-shadow:inset 4px 0 var(--sea)}
button{background:transparent;color:inherit;font:inherit;font-weight:bold;text-align:left;width:100%;cursor:pointer}
.allocation{display:flex;align-items:center;gap:1.4cqw;margin:2.3cqh 0;font-size:1.35cqw;font-variant-numeric:tabular-nums}
.bar{display:flex;background:#e8eaf0;width:29.5cqw;height:3.7cqh;}
.legend{display:flex;flex:1;justify-content:space-between}
.legend span:before{content:'';display:inline-block;width:.78em;height:.78em;margin-right:.31em;background:#e8eaf0}
.bar span:nth-child(1),.legend span:nth-child(1):before{background:#6b367f}
.bar span:nth-child(2),.legend span:nth-child(2):before{background:var(--sea)}
.bar span:nth-child(3),.legend span:nth-child(3):before{background:#355b7c}
</style>
