<script setup lang="ts">
const props = defineProps<{ step: number }>()
const owners = ['S1', 'S2', 'S2', 'S3', 'S3']
const labels = ['排第一轮', '排到第二轮', '找出 S2 的位置']
const captions = [
  '三个分片的配额是 1、2、2。每轮按分片编号排，第一轮刚好用完五个位置。',
  '第二轮从第 6 格开始。S1 先占一格，接下来两格就留给 S2。',
  '第一轮占了 5 格，第二轮的 S1 又占 1 格。S2 的第一条记录排在第 7 格。',
]
</script>
<template>
  <section class="quota" aria-label="按配额为两个轮次分配位置">
    <UrsaDemoSteps :labels="labels" :step="props.step"/>
    <div class="board">
      <div v-for="round in [0, 1]" :key="round" class="quota-row">
        <span class="round">{{ round ? '第二轮' : '第一轮' }}</span>
        <div v-for="(owner, i) in owners" :key="i" class="slot" :class="{ reserved: !round || step >= 1, target: round && i===1 && step===2 }">
          <small>位置 {{ round*5+i+1 }}</small>
          <b>{{ !round || step >= 1 ? owner : '—' }}</b>
        </div>
      </div>
    </div>
    <p class="bf-caption" aria-live="polite">{{ captions[step] }}</p>
    <p class="bf-credit">同一配额窗口内，某个分片的记录少了就补空记录，多了就留给下一次报告。</p>
  </section>
</template>
<style scoped>
.board { margin: 2.6cqh 0; display:grid;gap:1.4cqh; }
.quota-row { display:grid;grid-template-columns: .85fr repeat(5,1fr);align-items:center;gap:.8cqw; }
.round { color:#5a4c5e; }
.slot { padding:1.2cqh 0;text-align:center;border:1px dashed #c8bdc9;color:#8c838d;transition:background .3s,color .3s; }
.slot small,.slot b { display:block;line-height:1.24; }
.slot small { font-size:1.35cqw; } .slot b { font:600 2.35cqw/1.3 system-ui,sans-serif; }
.reserved { background:#f1ebf2;border:1px solid #c4b5c8;color:#48304c; }
.target { background:#00766f;border-color:#00766f;color:white; }
@media(prefers-reduced-motion:reduce){.slot{transition:none}}
</style>
