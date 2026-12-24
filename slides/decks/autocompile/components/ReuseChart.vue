<script setup>
const groups = [
  {name:'调优 eager', steady:512.6, all:504.0},
  {name:'在线分片 HBM', steady:683.2, all:575.8},
  {name:'复用分片 HBM', steady:686.3, all:670.5},
  {name:'复用分片 DDR', steady:683.1, all:669.0},
]
</script>

<template>
  <figure aria-label="各方案训练吞吐对比，单位为 tokens/s">
    <figcaption>训练吞吐（tokens/s）<b>稳态</b><b>含首步的 12 步</b></figcaption>
    <div v-for="group of groups" :key="group.name" class="group">
      <strong>{{group.name}}</strong>
      <div>
        <div v-for="val in [group.steady,group.all]" :key="val" class="measure" :style="{width:val/7.8+'%'}">
          <span>{{val.toFixed(1)}}</span>
        </div>
      </div>
    </div>
  </figure>
</template>

<style scoped>
figure {margin:1.2cqh 0 0;font-size:1.48cqw}
figcaption{color:#39516a;font-weight:600;margin-bottom:.9cqh}
figcaption b{margin-left:6cqw;}
figcaption b:before{display:inline-block;content:'';width:.78em;height:.78em;margin-right:.35em;background:var(--sea)}
.group{display:grid;grid-template-columns:19% 81%;align-items:center;height:8.1cqh}
.measure{height:2.85cqh;background:var(--sea);position:relative;margin:.34cqh 0}
.measure:nth-child(2),figcaption b+b:before{background:#939eb9}
.measure span{position:absolute;left:calc(100% + .8cqw);font-size:1.45cqw;line-height:2.85cqh;font-variant-numeric:tabular-nums}
</style>
