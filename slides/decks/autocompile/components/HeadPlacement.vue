<script setup>
import {ref} from 'vue'
const rows = [
  {tile:'1,024',chunks:8, head:587.7, step:'5.702', rate:'2,873.2', space:[181.875,164.4609375,35.015625]},
  {tile:'2,048',chunks:4, head:464.6, step:'5.650', rate:'2,899.6', space:[363.75,0,0]},
]
const choice = ref(rows[1])
const labels=['输出头','归约槽','层参数','未用']
function breakdown(plan) { return [...plan.space, 384-plan.space.reduce((a,b)=>a+b,0)] }
</script>
<template>
  <div class="ac-compare" @click.stop>
    <table class="pool" aria-label="两种投影大小的换机复验">
      <thead><tr><th>投影行数</th><th>块数 / 步</th><th>输出头 ms</th><th>整步 s</th><th>输入 tokens/s</th></tr></thead>
      <tbody><tr v-for="p of rows" :key="p.tile" :class="{chosen:choice.tile===p.tile}" @click="choice=p">
        <td><button :aria-pressed="choice.tile===p.tile" @click.stop="choice=p">{{p.tile}} 行</button></td>
        <td>{{p.chunks}}</td><td>{{p.head}}</td><td>{{p.step}}</td><td>{{p.rate}}</td>
      </tr></tbody>
    </table>
    <div class="space" aria-live="polite">
      <div class="segments"><span v-for="(n,i) in breakdown(choice)" :key="i" :style="{width:n/384*100+'%'}"></span></div>
      <div class="key"><b>{{choice.tile}} 行的 HBM 用量</b><span v-for="(n,i) in breakdown(choice)" :key="i">{{labels[i]}} {{n.toFixed(2)}} MiB</span></div>
    </div>
  </div>
</template>
<style scoped>
.ac-compare{font-variant-numeric:tabular-nums}
.ac-compare table{text-align:right}
.ac-compare :is(th,td):first-child{text-align:left}
.ac-compare tbody tr{cursor:pointer}
button{font:inherit;text-decoration:underline;text-underline-offset:.28em;background:none;border:none;color:inherit;cursor:pointer}
.space{margin-top:3.8cqh}
.segments,.key{display:flex;justify-content:space-between}
.segments{height:5.3cqh}
.key{margin-top:1.8cqh;font-size:1.45cqw}
.key span:before{content:"";display:inline-block;background:var(--c);width:.85em;height:.85em;margin-right:.42em}
.segments span{background:var(--c)}
span:nth-of-type(1){--c:#6b367f} span:nth-of-type(2){--c:var(--sea)} span:nth-of-type(3){--c:#355b7c} span:nth-of-type(4){--c:#d9dee8}
</style>
