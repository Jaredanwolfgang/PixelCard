<script setup lang="ts">
defineProps<{ kind: 'overall' | 'compute' | 'burst'; step: number }>()
const steps = {
  overall: ['记录送到下游', '应用拿到结果'],
  compute: ['计算很短', '两段耗时接近', '计算很长'],
  burst: ['看延迟尖峰', '看分片追赶'],
}
const points = {
  overall: [
    ['交付提早了多少？','两组负载下，Scalog 把记录送到下游所用的时间分别是 Belfast 的 3.20 倍和 3.50 倍。'],
    ['再算上应用处理','从产生记录到可以用结果，两组比值变为 1.60 和 1.63。交付后还要计算，有时也要等确认。'],
  ],
  compute: [
    ['每批只算 0.5 ms','风险分数很快就算完了，还得等排序层确认。端到端耗时比为 1.17。'],
    ['每批算 1.5 ms','下游算分的这段时间，正好用来等排序。五组里，这一组的耗时比最高，为 1.63。'],
    ['每批算 4 ms','等顺序的时间已经被盖住了，但应用还在算。总时间主要花在计算上，耗时比回到 1.30。'],
  ],
  burst: [
    ['左图看延迟','虚线处，S1 收到一波请求。关闭 Lag-Fix 的浅橙色曲线出现尖峰，绿色的 Belfast 曲线波动小得多。'],
    ['右图看报告编号','蓝点代表 S1，橙色方块代表 S2。检测到 S2 落后后，排序层催它补发报告，两边的进度再次接近。'],
  ],
}
const base = import.meta.env.BASE_URL
</script>
<template>
  <section class="bf-reading">
    <UrsaDemoSteps :labels="steps[kind]" :step="step" />
    <div class="exhibit">
      <BelfastBars v-if="kind==='overall'" :labels="['2 分片 · 2 万次/秒','4 分片 · 4 万次/秒']"
        :series="[{name:'交付耗时比',values:[3.2,3.5],color:'#008c83'},{name:'端到端耗时比',values:[1.6,1.63],color:'#dc7548'}]"
        :focus-series="step" :max="4" :step="1" description="论文图 7 的两组平均交付耗时比为 3.2 和 3.5，端到端耗时比为 1.60 和 1.63。" />
      <BelfastBars v-else-if="kind==='compute'" :labels="['0.5 ms','1 ms','1.5 ms','2 ms','4 ms']"
        :series="[{name:'端到端耗时比',values:[1.17,1.43,1.63,1.54,1.30],color:'#008c83'}]"
        :focus-groups="[[0],[2],[4]][step]" :max="2" :step="0.5" description="论文图 8 的五组端到端耗时比依次为 1.17、1.43、1.63、1.54 和 1.30。" />
      <div v-else class="burst-plot">
        <img :src="base+'belfast/fig-10.png'" alt="论文图 10，左图为端到端延迟，右图为两分片报告编号" />
        <div class="panel-focus" :class="{right: step === 1}"/>
      </div>
      <div aria-live="polite"><h2>{{ points[kind][step][0] }}</h2><p>{{ points[kind][step][1] }}</p></div>
    </div>
    <p class="bf-credit">{{kind==='overall' ? '论文图 7　每批平均计算 1.5 ms。耗时比为 Scalog 的延迟除以 Belfast 的延迟。' : kind==='compute' ? '论文图 8　固定 4 个分片。横轴为每批计算时间，纵轴为两套系统的平均端到端延迟之比（Scalog / Belfast）。' : '论文图 10　两个分片，每批平均计算 0.8 ms。no-lf 表示关闭了 Lag-Fix 的 Belfast。'}}</p>
  </section>
</template>
<style scoped>
.burst-plot { display: grid; justify-items:center; position: relative; width: fit-content; max-width:100%; margin:auto; }
.belfast .burst-plot img { display:block; width:auto; max-width:100%; }
.panel-focus { position:absolute; left:.8%; width:49%; top:1%; height:85%; border-bottom:3px solid #00766f; pointer-events:none; transition:left .28s; }
.panel-focus.right { left:50.2%; }
@media(prefers-reduced-motion:reduce){ .panel-focus{transition:none} }
</style>
