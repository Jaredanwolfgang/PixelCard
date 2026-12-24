<script setup>
const pools = [
  { cap:352, head:0, slots:164.46, layers:158.40, count:4, forward:174, backward:'1,557', tps:713.7 },
  { cap:384, head:363.75, slots:0, layers:0, count:0, forward:133, backward:'1,712', tps:678.5 },
]
</script>

<template>
  <section class="memory" aria-label="两个容量下的实际分配与阶段计时">
    <header><b>每进程 HBM</b><span>分区占用（MiB）</span><span>输出层</span><span>反向传播</span><span>tokens/s</span></header>
    <div v-for="p in pools" :key="p.cap" class="trial">
      <b>{{p.cap}} MiB</b>
      <div>
        <div class="track" :style="{ width: p.cap/384*100+'%' }">
          <i v-if="p.head" class="head" :style="{ width:p.head/p.cap*100+'%' }">输出层 363.75</i>
          <i v-if="p.slots" class="slots" :style="{ width:p.slots/p.cap*100+'%' }">2 槽 164.46</i>
          <i v-if="p.layers" class="layers" :style="{ width:p.layers/p.cap*100+'%' }">4 层 158.40</i>
        </div>
        <small>{{p.head ? '剩余 20.25 MiB，归约槽和层参数都转入 DDR' : '输出层工作区放不下，转入本地 DDR'}}</small>
      </div>
      <span>{{p.forward}} ms</span><span>{{p.backward}} ms</span><strong>{{p.tps}}</strong>
    </div>
  </section>
</template>

<style scoped>
.memory {margin-top:2.2cqh;}
header,.trial {display:grid;grid-template-columns:14% 46% 12% 15% 13%;align-items:center;text-align:right;font-variant-numeric:tabular-nums}
header{color:#586b7d;font-size:1.5cqw;border-bottom:2px solid #c0ccd6;padding-bottom:1.6cqh}
header :nth-child(-n+2),.trial > :nth-child(-n+2){text-align:left}
.trial{height:16.4cqh;font-size:1.78cqw;border-bottom:1px solid #d9e1e7}
.trial b{color:var(--thu-purple)}
.trial strong{font-size:2.5cqw}
.track{display:flex;background:#e4e9ec;height:6.9cqh;line-height:6.9cqh;}
.track i{color:white;text-align:center;font-size:1.54cqw;font-style:normal;font-weight:600}
.head{background:#6b367f}.slots{background:var(--sea)}.layers{background:#355b7c}
small{display:block;color:var(--slate);font-size:1.4cqw;margin-top:1.2cqh}
</style>
